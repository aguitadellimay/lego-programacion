(function (root) {
  'use strict';

  /**
   * Servicio centralizado de Autenticación Anónima persistente para ARENA BITY.
   * Garantiza una identidad auth.uid() única por navegador antes de operar
   * con salas, RPCs o canales Realtime filtrados por RLS.
   */
  let _pendingAuthPromise = null;
  let _cachedUserId = null;
  let _cachedSession = null;
  let _authSubscription = null;
  let _subscribedClient = null;
  const _listeners = new Set();

  function getSupabaseWrapper() {
    return root.ArenaBitySupabase;
  }

  function notifyListeners(eventName, payload) {
    _listeners.forEach((cb) => {
      try {
        cb(eventName, payload);
      } catch (_) {}
    });
  }

  function mapAuthError(err) {
    const rawMsg = (err && (err.message || err.error_description)) || 'Error de autenticación anónima.';
    const lower = String(rawMsg).toLowerCase();

    if (lower.includes('anonymous sign-ins are disabled') || lower.includes('anonymous provider')) {
      return {
        ok: false,
        error_code: 'ANONYMOUS_AUTH_DISABLED',
        message: 'La opción "Anonymous Sign-Ins" está deshabilitada en el proyecto Supabase.'
      };
    }

    if (lower.includes('failed to fetch') || lower.includes('network') || lower.includes('timeout')) {
      return {
        ok: false,
        error_code: 'NETWORK_ERROR',
        message: 'No se pudo conectar con Supabase para iniciar la sesión anónima. Revisá tu conexión.'
      };
    }

    return {
      ok: false,
      error_code: 'AUTH_ERROR',
      message: rawMsg
    };
  }

  function attachAuthListener(client) {
    if (!client || !client.auth || typeof client.auth.onAuthStateChange !== 'function') {
      return;
    }
    if (_subscribedClient === client && _authSubscription) {
      return;
    }
    if (_authSubscription && typeof _authSubscription.unsubscribe === 'function') {
      try {
        _authSubscription.unsubscribe();
      } catch (_) {}
    }

    _subscribedClient = client;
    const subRes = client.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        _cachedUserId = null;
        _cachedSession = null;
        notifyListeners('SIGNED_OUT', { session: null });
      } else if (session && session.user && session.user.id) {
        _cachedUserId = session.user.id;
        _cachedSession = session;
        notifyListeners(event, { session, userId: session.user.id });
      }
    });

    _authSubscription = (subRes && subRes.data && subRes.data.subscription)
      || (subRes && subRes.subscription)
      || null;
  }

  function isSessionNearExpiry(session) {
    if (!session || !session.expires_at) return false;
    const expiresMs = Number(session.expires_at) * 1000;
    return Number.isFinite(expiresMs) && expiresMs < Date.now() + 15000;
  }

  async function resolveSessionInternal(forceRenew) {
    const sbWrap = getSupabaseWrapper();
    if (!sbWrap) {
      return {
        ok: false,
        error_code: 'SUPABASE_MODULE_MISSING',
        message: 'Falta inicializar el cliente de Supabase.'
      };
    }

    const clientRes = sbWrap.getClient();
    if (!clientRes.ok) {
      return clientRes;
    }

    const client = clientRes.client;
    attachAuthListener(client);

    try {
      if (!forceRenew) {
        const sessionResp = await client.auth.getSession();
        if (sessionResp && sessionResp.error) {
          return mapAuthError(sessionResp.error);
        }

        let session = sessionResp && sessionResp.data ? sessionResp.data.session : null;
        if (session && session.user && session.user.id) {
          if (isSessionNearExpiry(session) && typeof client.auth.refreshSession === 'function') {
            try {
              const refreshResp = await client.auth.refreshSession();
              if (refreshResp && !refreshResp.error && refreshResp.data && refreshResp.data.session) {
                session = refreshResp.data.session;
              } else {
                session = null;
              }
            } catch (_) {
              session = null;
            }
          }

          if (session && session.user && session.user.id) {
            _cachedUserId = session.user.id;
            _cachedSession = session;
            return {
              ok: true,
              userId: session.user.id,
              session,
              reused: true
            };
          }
        }
      }

      if (typeof client.auth.signInAnonymously !== 'function') {
        return {
          ok: false,
          error_code: 'AUTH_METHOD_MISSING',
          message: 'El SDK cargado no soporta signInAnonymously(). Verificá que sea @supabase/supabase-js v2.'
        };
      }

      const signInResp = await client.auth.signInAnonymously();
      if (signInResp && signInResp.error) {
        return mapAuthError(signInResp.error);
      }

      const newSession = signInResp && signInResp.data ? signInResp.data.session : null;
      const newUser = (newSession && newSession.user) || (signInResp && signInResp.data && signInResp.data.user);
      if (!newUser || !newUser.id) {
        return {
          ok: false,
          error_code: 'NO_USER_ID',
          message: 'Supabase no devolvió un identificador auth.uid() válido para la sesión anónima.'
        };
      }

      _cachedUserId = newUser.id;
      _cachedSession = newSession || { user: newUser };
      notifyListeners('SESSION_READY', { userId: newUser.id, session: _cachedSession });

      return {
        ok: true,
        userId: newUser.id,
        session: _cachedSession,
        reused: false
      };
    } catch (err) {
      return mapAuthError(err);
    }
  }

  /**
   * Garantiza una sesión anónima activa usando bloqueo de concurrencia (singleton lock)
   * para evitar múltiples signInAnonymously simultáneos.
   */
  async function ensureAnonymousSession(options) {
    const forceRenew = Boolean(options && options.forceRenew);
    if (_pendingAuthPromise && !forceRenew) {
      return _pendingAuthPromise;
    }

    const promise = resolveSessionInternal(forceRenew).finally(() => {
      if (_pendingAuthPromise === promise) {
        _pendingAuthPromise = null;
      }
    });
    _pendingAuthPromise = promise;
    return promise;
  }

  function getCurrentUserId() {
    return _cachedUserId;
  }

  function getCurrentSession() {
    return _cachedSession;
  }

  function onAuthChange(listener) {
    if (typeof listener !== 'function') return function () {};
    _listeners.add(listener);
    return function () {
      _listeners.delete(listener);
    };
  }

  function resetState() {
    _pendingAuthPromise = null;
    _cachedUserId = null;
    _cachedSession = null;
    if (_authSubscription && typeof _authSubscription.unsubscribe === 'function') {
      try {
        _authSubscription.unsubscribe();
      } catch (_) {}
    }
    _authSubscription = null;
    _subscribedClient = null;
  }

  const api = {
    ensureAnonymousSession,
    getCurrentUserId,
    getCurrentSession,
    onAuthChange,
    resetState
  };

  root.ArenaBityAuth = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
