(function (root) {
  'use strict';

  /**
   * Cliente singleton de Supabase para ARENA BITY.
   * Utiliza el SDK oficial @supabase/supabase-js v2 cargado por CDN (o inyectado en pruebas).
   */
  let _client = null;
  let _clientSignature = '';
  let _customCreateClient = null;

  function getConfigModule() {
    return root.ArenaBityConfig;
  }

  function resolveCreateClientFn() {
    if (typeof _customCreateClient === 'function') {
      return _customCreateClient;
    }
    if (root.supabase && typeof root.supabase.createClient === 'function') {
      return root.supabase.createClient.bind(root.supabase);
    }
    return null;
  }

  function getClient() {
    const cfgMod = getConfigModule();
    if (!cfgMod) {
      return {
        ok: false,
        error_code: 'CONFIG_MODULE_MISSING',
        message: 'No se cargó el módulo de configuración de Arena Bity.'
      };
    }

    const cfg = cfgMod.getConfig();
    if (!cfg.configured) {
      return {
        ok: false,
        error_code: cfg.errorReason || 'MISSING_CONFIG',
        message: cfg.errorMessage || 'Falta configurar Supabase (URL y Anon Key públicas).'
      };
    }

    const signature = `${cfg.url}::${cfg.anonKey.slice(0, 24)}`;
    if (_client && _clientSignature === signature) {
      return { ok: true, client: _client };
    }

    const createClientFn = resolveCreateClientFn();
    if (!createClientFn) {
      return {
        ok: false,
        error_code: 'SDK_NOT_LOADED',
        message: 'No se pudo cargar el SDK oficial de Supabase (@supabase/supabase-js).'
      };
    }

    try {
      _client = createClientFn(cfg.url, cfg.anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false,
          storageKey: cfgMod.STORAGE_KEYS.AUTH_STORAGE
        },
        realtime: {
          params: {
            eventsPerSecond: 10
          }
        }
      });
      _clientSignature = signature;
      return { ok: true, client: _client };
    } catch (err) {
      _client = null;
      _clientSignature = '';
      return {
        ok: false,
        error_code: 'CLIENT_INIT_FAILED',
        message: err && err.message ? err.message : 'Error inicializando el cliente de Supabase.'
      };
    }
  }

  function resetClient() {
    _client = null;
    _clientSignature = '';
    if (root.ArenaBityAuth && typeof root.ArenaBityAuth.resetState === 'function') {
      root.ArenaBityAuth.resetState();
    }
  }

  function setCreateClientForTests(fn) {
    _customCreateClient = typeof fn === 'function' ? fn : null;
    resetClient();
  }

  const api = {
    getClient,
    resetClient,
    setCreateClientForTests
  };

  root.ArenaBitySupabase = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
