(function (root) {
  'use strict';

  /**
   * Servicio de tiempo real y Presence para ARENA BITY.
   * Regla RLS crítica: solo suscribirse DESPUÉS de que el RPC haya registrado
   * (room_id, auth.uid()) en arena_room_memberships.
   */
  let _channel = null;
  let _activeRoomId = null;
  let _activeRoomCode = null;
  let _presencePayload = null;
  let _callbacks = {};
  let _resyncTimer = null;
  let _reconnectTimer = null;
  let _reconnectAttempts = 0;
  let _intentionalClose = false;
  let _connectionStatus = 'disconnected';
  let _onlinePeers = new Map();
  let _onlineListenerBound = false;

  const MAX_RECONNECT_DELAY_MS = 12000;
  const RESYNC_DEBOUNCE_MS = 140;

  function getSupabaseModule() {
    return root.ArenaBitySupabase;
  }

  function getAuthModule() {
    return root.ArenaBityAuth;
  }

  function setStatus(status, detail) {
    _connectionStatus = status;
    if (typeof _callbacks.onStatusChange === 'function') {
      try {
        _callbacks.onStatusChange(status, detail || null);
      } catch (_) {}
    }
  }

  function clearTimers() {
    if (_resyncTimer) {
      clearTimeout(_resyncTimer);
      _resyncTimer = null;
    }
    if (_reconnectTimer) {
      clearTimeout(_reconnectTimer);
      _reconnectTimer = null;
    }
  }

  function scheduleResync(reason) {
    if (_intentionalClose || !_activeRoomId) return;
    if (_resyncTimer) {
      clearTimeout(_resyncTimer);
    }
    _resyncTimer = setTimeout(() => {
      _resyncTimer = null;
      if (!_intentionalClose && typeof _callbacks.onSyncRequested === 'function') {
        try {
          _callbacks.onSyncRequested(reason || 'realtime_change');
        } catch (_) {}
      }
    }, RESYNC_DEBOUNCE_MS);
  }

  function rebuildPresenceMap(channel) {
    const nextMap = new Map();
    if (channel && typeof channel.presenceState === 'function') {
      const state = channel.presenceState() || {};
      Object.keys(state).forEach((key) => {
        const metas = Array.isArray(state[key]) ? state[key] : [];
        if (metas.length > 0) {
          nextMap.set(key, metas[metas.length - 1]);
        }
      });
    }
    _onlinePeers = nextMap;
    if (typeof _callbacks.onPresenceSync === 'function') {
      try {
        _callbacks.onPresenceSync(Array.from(nextMap.entries()).map(([key, meta]) => ({ key, ...meta })));
      } catch (_) {}
    }
  }

  function cleanupCurrentChannel(markIntentional) {
    clearTimers();
    if (markIntentional) {
      _intentionalClose = true;
    }
    const ch = _channel;
    _channel = null;
    if (ch) {
      const sbMod = getSupabaseModule();
      const clientRes = sbMod && sbMod.getClient();
      try {
        if (typeof ch.untrack === 'function') {
          ch.untrack();
        }
      } catch (_) {}
      try {
        if (clientRes && clientRes.ok && typeof clientRes.client.removeChannel === 'function') {
          clientRes.client.removeChannel(ch);
        } else if (typeof ch.unsubscribe === 'function') {
          ch.unsubscribe();
        }
      } catch (_) {}
    }
  }

  function scheduleReconnect(reason) {
    if (_intentionalClose || !_activeRoomId) return;
    if (_reconnectTimer) return;
    const delay = Math.min(MAX_RECONNECT_DELAY_MS, 1000 * Math.pow(2, Math.min(_reconnectAttempts, 4)));
    _reconnectAttempts += 1;
    setStatus('reconnecting', { reason, attempt: _reconnectAttempts, delayMs: delay });

    _reconnectTimer = setTimeout(() => {
      _reconnectTimer = null;
      if (_intentionalClose || !_activeRoomId) return;
      openChannelInternal();
    }, delay);
  }

  function handleWindowOnline() {
    if (_intentionalClose || !_activeRoomId) return;
    if (_connectionStatus !== 'connected') {
      _reconnectAttempts = 0;
      openChannelInternal();
    } else {
      scheduleResync('network_online');
    }
  }

  function ensureOnlineListener() {
    if (_onlineListenerBound || typeof root.addEventListener !== 'function') return;
    root.addEventListener('online', handleWindowOnline);
    _onlineListenerBound = true;
  }

  function openChannelInternal() {
    if (_intentionalClose || !_activeRoomId) return;

    const authMod = getAuthModule();
    const sbMod = getSupabaseModule();
    const clientRes = sbMod && sbMod.getClient();
    const userId = authMod && authMod.getCurrentUserId ? authMod.getCurrentUserId() : null;

    if (!clientRes || !clientRes.ok || !userId) {
      setStatus('error', { message: 'Sesión o cliente Supabase no listo para Realtime.' });
      return;
    }

    cleanupCurrentChannel(false);

    const presenceKey = (_presencePayload && _presencePayload.presenceKey)
      || (_presencePayload && _presencePayload.participantId)
      || `user:${userId}`;

    const channelName = `arena-room-${_activeRoomId}`;
    const channel = clientRes.client.channel(channelName, {
      config: {
        presence: {
          key: presenceKey
        }
      }
    });

    channel.on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'arena_rooms',
        filter: `id=eq.${_activeRoomId}`
      },
      (payload) => {
        if (typeof _callbacks.onRoomChange === 'function') {
          try {
            _callbacks.onRoomChange(payload);
          } catch (_) {}
        }
        scheduleResync('arena_rooms_change');
      }
    );

    channel.on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'arena_room_events',
        filter: `room_id=eq.${_activeRoomId}`
      },
      (payload) => {
        if (typeof _callbacks.onRoomEvent === 'function') {
          try {
            _callbacks.onRoomEvent(payload && payload.new ? payload.new : payload);
          } catch (_) {}
        }
        scheduleResync('arena_room_event');
      }
    );

    channel.on('presence', { event: 'sync' }, () => {
      rebuildPresenceMap(channel);
    });

    channel.on('presence', { event: 'join' }, () => {
      rebuildPresenceMap(channel);
    });

    channel.on('presence', { event: 'leave' }, () => {
      rebuildPresenceMap(channel);
    });

    _channel = channel;
    setStatus('connecting', { roomId: _activeRoomId, roomCode: _activeRoomCode });

    channel.subscribe((status, err) => {
      if (_channel !== channel) return;
      if (status === 'SUBSCRIBED') {
        _reconnectAttempts = 0;
        setStatus('connected', { roomId: _activeRoomId, roomCode: _activeRoomCode });
        try {
          if (typeof channel.track === 'function') {
            channel.track({
              userId,
              role: (_presencePayload && _presencePayload.role) || 'student',
              participantId: (_presencePayload && _presencePayload.participantId) || null,
              displayName: (_presencePayload && _presencePayload.displayName) || 'Participante',
              onlineAt: new Date().toISOString()
            });
          }
        } catch (_) {}
        scheduleResync('subscribed');
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        setStatus('reconnecting', { status, error: err ? (err.message || String(err)) : null });
        scheduleReconnect(status);
      } else if (status === 'CLOSED') {
        if (!_intentionalClose) {
          scheduleReconnect('CLOSED');
        } else {
          setStatus('disconnected', null);
        }
      }
    });
  }

  /**
   * Suscribe a la sala activa. Debe llamarse DESPUÉS de registrar membresía vía RPC.
   */
  function subscribeToRoom(options) {
    const opts = options || {};
    if (!opts.roomId) {
      return { ok: false, error_code: 'MISSING_ROOM_ID', message: 'Falta roomId para suscribirse a Realtime.' };
    }

    ensureOnlineListener();
    _intentionalClose = false;
    _activeRoomId = opts.roomId;
    _activeRoomCode = opts.roomCode || null;
    _presencePayload = opts.presence || {};
    _callbacks = {
      onRoomChange: opts.onRoomChange,
      onRoomEvent: opts.onRoomEvent,
      onPresenceSync: opts.onPresenceSync,
      onSyncRequested: opts.onSyncRequested,
      onStatusChange: opts.onStatusChange
    };
    _reconnectAttempts = 0;
    _onlinePeers = new Map();

    openChannelInternal();
    return { ok: true, channelName: `arena-room-${_activeRoomId}` };
  }

  function unsubscribe() {
    cleanupCurrentChannel(true);
    _activeRoomId = null;
    _activeRoomCode = null;
    _presencePayload = null;
    _callbacks = {};
    _reconnectAttempts = 0;
    _onlinePeers = new Map();
    setStatus('disconnected', null);
  }

  function getStatus() {
    return _connectionStatus;
  }

  function getOnlinePeers() {
    return Array.from(_onlinePeers.entries()).map(([key, meta]) => ({ key, ...meta }));
  }

  function isParticipantOnline(participantId) {
    if (!participantId) return false;
    if (_onlinePeers.has(participantId)) return true;
    for (const meta of _onlinePeers.values()) {
      if (meta && meta.participantId === participantId) return true;
    }
    return false;
  }

  const api = {
    subscribeToRoom,
    unsubscribe,
    getStatus,
    getOnlinePeers,
    isParticipantOnline,
    scheduleResync
  };

  root.ArenaBityRealtime = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
