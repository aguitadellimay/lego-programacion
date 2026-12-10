(function (root) {
  'use strict';

  /**
   * Servicio de salas y RPCs para ARENA BITY.
   * Todas las operaciones pasan por las funciones RPC PostgreSQL con SECURITY DEFINER
   * y requieren sesión anónima previa (auth.uid()) para registrar membresía RLS.
   */
  const MAX_TEACHER_TOKENS = 50;

  function getConfigModule() {
    return root.ArenaBityConfig;
  }

  function getAuthModule() {
    return root.ArenaBityAuth;
  }

  function getSupabaseModule() {
    return root.ArenaBitySupabase;
  }

  function normalizeRoomCode(code) {
    return String(code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  function translateRpcError(err) {
    const code = (err && (err.code || err.error_code)) || 'RPC_ERROR';
    const rawMsg = (err && (err.message || err.details || err.hint)) || 'Error al comunicarse con el servidor de Arena Bity.';
    const lower = String(rawMsg).toLowerCase();

    if (lower.includes('failed to fetch') || lower.includes('network')) {
      return {
        ok: false,
        error_code: 'NETWORK_ERROR',
        message: 'Sin conexión con Supabase. Verificá tu acceso a internet e intentá nuevamente.'
      };
    }

    if (code === 'PGRST301' || lower.includes('jwt') || lower.includes('unauthorized')) {
      return {
        ok: false,
        error_code: 'AUTH_EXPIRED',
        message: 'La sesión anónima expiró o no es válida. Reintentando renovar sesión...'
      };
    }

    return {
      ok: false,
      error_code: code,
      message: rawMsg
    };
  }

  async function callRpc(rpcName, params) {
    const authMod = getAuthModule();
    const sbMod = getSupabaseModule();

    if (!authMod || !sbMod) {
      return {
        ok: false,
        error_code: 'SERVICES_MISSING',
        message: 'Los servicios de autenticación o Supabase no están disponibles.'
      };
    }

    const authRes = await authMod.ensureAnonymousSession();
    if (!authRes.ok) {
      return authRes;
    }

    const clientRes = sbMod.getClient();
    if (!clientRes.ok) {
      return clientRes;
    }

    try {
      const { data, error } = await clientRes.client.rpc(rpcName, params || {});
      if (error) {
        const mapped = translateRpcError(error);
        if (mapped.error_code === 'AUTH_EXPIRED') {
          const retryAuth = await authMod.ensureAnonymousSession({ forceRenew: true });
          if (retryAuth.ok) {
            const retryRes = await clientRes.client.rpc(rpcName, params || {});
            if (!retryRes.error) {
              return retryRes.data || { ok: false, error_code: 'EMPTY_RESPONSE', message: 'Respuesta vacía del servidor.' };
            }
          }
        }
        return mapped;
      }

      if (!data || typeof data !== 'object') {
        return {
          ok: false,
          error_code: 'INVALID_RESPONSE',
          message: 'El servidor devolvió una respuesta inesperada.'
        };
      }

      return data;
    } catch (err) {
      return translateRpcError(err);
    }
  }

  // =====================================================================
  // Persistencia local SOLO para recuperación tras recarga (F5) e historial
  // =====================================================================
  function getStorageKeys() {
    const cfg = getConfigModule();
    return cfg ? cfg.STORAGE_KEYS : {
      ACTIVE_SESSION: 'arena_bity_active_session_v1',
      TEACHER_TOKENS: 'arena_bity_teacher_tokens_v1'
    };
  }

  function saveActiveSession(sessionData) {
    if (!sessionData || !sessionData.roomCode) return;
    const keys = getStorageKeys();
    const payload = JSON.stringify({
      ...sessionData,
      roomCode: normalizeRoomCode(sessionData.roomCode),
      updatedAt: Date.now()
    });
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(keys.ACTIVE_SESSION, payload);
      }
    } catch (_) {}
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(keys.ACTIVE_SESSION, payload);
      }
    } catch (_) {}
  }

  function getSavedActiveSession() {
    const keys = getStorageKeys();
    const parse = (storage) => {
      try {
        if (!storage) return null;
        const raw = storage.getItem(keys.ACTIVE_SESSION);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.roomCode) return null;
        // Expirar sesiones recuperables mayores a 12 horas
        if (parsed.updatedAt && Date.now() - Number(parsed.updatedAt) > 12 * 60 * 60 * 1000) {
          return null;
        }
        return parsed;
      } catch (_) {
        return null;
      }
    };

    const fromSession = typeof sessionStorage !== 'undefined' ? parse(sessionStorage) : null;
    if (fromSession) return fromSession;
    return typeof localStorage !== 'undefined' ? parse(localStorage) : null;
  }

  function clearSavedActiveSession() {
    const keys = getStorageKeys();
    try {
      if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(keys.ACTIVE_SESSION);
    } catch (_) {}
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(keys.ACTIVE_SESSION);
    } catch (_) {}
  }

  function saveTeacherToken(hostToken) {
    if (!hostToken || typeof localStorage === 'undefined') return;
    const keys = getStorageKeys();
    try {
      const raw = localStorage.getItem(keys.TEACHER_TOKENS);
      const list = raw ? JSON.parse(raw) : [];
      const arr = Array.isArray(list) ? list.filter((t) => typeof t === 'string' && t !== hostToken) : [];
      arr.unshift(hostToken);
      localStorage.setItem(keys.TEACHER_TOKENS, JSON.stringify(arr.slice(0, MAX_TEACHER_TOKENS)));
    } catch (_) {}
  }

  function getTeacherTokens() {
    if (typeof localStorage === 'undefined') return [];
    const keys = getStorageKeys();
    try {
      const raw = localStorage.getItem(keys.TEACHER_TOKENS);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list.filter((t) => typeof t === 'string' && t.length > 0).slice(0, MAX_TEACHER_TOKENS) : [];
    } catch (_) {
      return [];
    }
  }

  // =====================================================================
  // Wrappers de los 12 RPCs oficiales definidos en 04_arena_bity_security_fix.sql
  // =====================================================================
  async function createRoom(options) {
    const opts = options || {};
    const res = await callRpc('arena_create_room', {
      p_title: String(opts.title || 'Arena Bity').trim(),
      p_host_name: String(opts.hostName || 'Docente').trim(),
      p_game_type: opts.gameType || 'robot_perdido',
      p_mode: opts.mode || 'individual',
      p_difficulty: opts.difficulty || 'mixto',
      p_max_participants: Number.isFinite(Number(opts.maxParticipants)) ? Number(opts.maxParticipants) : 35,
      p_time_limit_seconds: Number.isFinite(Number(opts.timeLimitSeconds)) ? Number(opts.timeLimitSeconds) : 900,
      p_scoring_enabled: opts.scoringEnabled !== false,
      p_leaderboard_enabled: opts.leaderboardEnabled !== false,
      p_team_assignment_mode: opts.teamAssignmentMode || 'auto',
      p_team_count: Number.isFinite(Number(opts.teamCount)) ? Number(opts.teamCount) : 4,
      p_collaborative_target: Number.isFinite(Number(opts.collaborativeTarget)) ? Number(opts.collaborativeTarget) : 10
    });

    if (res && res.ok && res.room && res.host_token) {
      saveTeacherToken(res.host_token);
      saveActiveSession({
        role: 'teacher',
        roomId: res.room.id,
        roomCode: res.room.room_code,
        hostToken: res.host_token,
        hostName: res.room.host_name
      });
    }
    return res;
  }

  async function teacherControl(roomCode, hostToken, action) {
    return callRpc('arena_teacher_control', {
      p_room_code: normalizeRoomCode(roomCode),
      p_host_token: hostToken,
      p_action: action
    });
  }

  async function assignTeam(roomCode, hostToken, participantId, teamId) {
    return callRpc('arena_assign_team', {
      p_room_code: normalizeRoomCode(roomCode),
      p_host_token: hostToken,
      p_participant_id: participantId,
      p_team_id: teamId
    });
  }

  async function autoBalanceTeams(roomCode, hostToken) {
    return callRpc('arena_auto_balance_teams', {
      p_room_code: normalizeRoomCode(roomCode),
      p_host_token: hostToken
    });
  }

  async function joinRoom(roomCode, displayName, existingToken) {
    const cleanCode = normalizeRoomCode(roomCode);
    const cleanName = String(displayName || '').trim();

    if (!cleanCode || cleanCode.length < 4) {
      return {
        ok: false,
        error_code: 'INVALID_ROOM_CODE',
        message: 'Ingresá un código de sala válido (ej. AB12CD).'
      };
    }

    if (!existingToken && cleanName.length < 2) {
      return {
        ok: false,
        error_code: 'INVALID_NAME',
        message: 'Ingresá tu nombre o apodo (al menos 2 caracteres).'
      };
    }

    const res = await callRpc('arena_join_room', {
      p_room_code: cleanCode,
      p_display_name: cleanName,
      p_existing_token: existingToken || null
    });

    if (res && res.ok && res.room && res.session_token && res.participant) {
      saveActiveSession({
        role: 'student',
        roomId: res.room.id,
        roomCode: res.room.room_code,
        sessionToken: res.session_token,
        participantId: res.participant.id,
        displayName: res.participant.display_name
      });
    }

    return res;
  }

  async function heartbeat(roomCode, sessionToken, isConnected) {
    return callRpc('arena_heartbeat', {
      p_room_code: normalizeRoomCode(roomCode),
      p_session_token: sessionToken,
      p_is_connected: isConnected !== false
    });
  }

  async function getRoomState(roomCode, tokens) {
    const t = tokens || {};
    return callRpc('arena_get_room_state', {
      p_room_code: normalizeRoomCode(roomCode),
      p_session_token: t.sessionToken || null,
      p_host_token: t.hostToken || null
    });
  }

  async function getRoomChallenges(roomCode, tokens) {
    const t = tokens || {};
    return callRpc('arena_get_room_challenges', {
      p_room_code: normalizeRoomCode(roomCode),
      p_session_token: t.sessionToken || null,
      p_host_token: t.hostToken || null
    });
  }

  async function submitAttempt(roomCode, sessionToken, challengeId, payload, elapsedSeconds) {
    return callRpc('arena_submit_attempt', {
      p_room_code: normalizeRoomCode(roomCode),
      p_session_token: sessionToken,
      p_challenge_id: challengeId,
      p_payload: payload || {},
      p_elapsed_seconds: Math.max(0, Math.floor(Number(elapsedSeconds) || 0))
    });
  }

  async function getTeacherReport(roomCode, hostToken) {
    return callRpc('arena_get_teacher_report', {
      p_room_code: normalizeRoomCode(roomCode),
      p_host_token: hostToken
    });
  }

  async function getParticipantDetail(roomCode, hostToken, participantId) {
    return callRpc('arena_get_participant_detail', {
      p_room_code: normalizeRoomCode(roomCode),
      p_host_token: hostToken,
      p_participant_id: participantId
    });
  }

  async function listTeacherHistory(hostTokens) {
    const tokens = Array.isArray(hostTokens) ? hostTokens.slice(0, MAX_TEACHER_TOKENS) : getTeacherTokens();
    if (!tokens.length) {
      return { ok: true, history: [] };
    }
    return callRpc('arena_list_teacher_history', {
      p_host_tokens: tokens
    });
  }

  const api = {
    normalizeRoomCode,
    callRpc,
    saveActiveSession,
    getSavedActiveSession,
    clearSavedActiveSession,
    saveTeacherToken,
    getTeacherTokens,
    createRoom,
    teacherControl,
    assignTeam,
    autoBalanceTeams,
    joinRoom,
    heartbeat,
    getRoomState,
    getRoomChallenges,
    submitAttempt,
    getTeacherReport,
    getParticipantDetail,
    listTeacherHistory
  };

  root.ArenaBityRooms = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
