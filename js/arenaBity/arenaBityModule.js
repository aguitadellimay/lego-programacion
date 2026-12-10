(function (root) {
  'use strict';

  /**
   * Módulo principal de UI y flujo multijugador para ARENA BITY.
   * Integra autenticación anónima persistente, RPCs en PostgreSQL y Supabase Realtime.
   */
  const HEARTBEAT_INTERVAL_MS = 20000;
  const TIMER_TICK_MS = 1000;

  let _initialized = false;
  let _view = 'landing'; // 'landing' | 'teacher_create' | 'teacher_history' | 'teacher_dashboard' | 'student_room'
  let _showConfigDrawer = false;
  let _authState = { status: 'idle', userId: null, message: '' };
  let _realtimeStatus = 'disconnected';
  let _role = null; // 'teacher' | 'student'
  let _roomCode = null;
  let _hostToken = null;
  let _sessionToken = null;
  let _participantId = null;
  let _displayName = null;

  let _roomState = null; // Último resultado de arena_get_room_state
  let _challenges = [];
  let _selectedChallengeId = null;
  let _teacherReport = null;
  let _teacherHistory = [];
  let _participantDetail = null;
  let _eventFeed = [];
  let _presencePeers = [];
  let _busyAction = false;
  let _bannerNotice = null; // { type: 'info'|'success'|'warning'|'error', text }

  let _countdownAnchor = { remaining: 0, anchoredAtMs: Date.now() };
  let _heartbeatTimer = null;
  let _countdownTimer = null;
  let _syncInFlight = false;
  let _workspaceCtrl = null;
  let _authUnsub = null;

  function cfgMod() { return root.ArenaBityConfig; }
  function authMod() { return root.ArenaBityAuth; }
  function roomsMod() { return root.ArenaBityRooms; }
  function rtMod() { return root.ArenaBityRealtime; }
  function wsMod() { return root.ArenaBityWorkspace; }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getMount() {
    if (typeof document === 'undefined') return null;
    return document.getElementById('arena-bity-mount');
  }

  function setNotice(text, type) {
    _bannerNotice = text ? { text, type: type || 'info' } : null;
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getLiveRemainingSeconds() {
    if (!_roomState || !_roomState.room) return 0;
    const status = _roomState.room.status;
    if (status !== 'active') {
      return Math.max(0, Math.floor(Number(_roomState.remaining_seconds) || 0));
    }
    const elapsedSinceAnchor = Math.floor((Date.now() - _countdownAnchor.anchoredAtMs) / 1000);
    return Math.max(0, _countdownAnchor.remaining - elapsedSinceAnchor);
  }

  function stopIntervals() {
    if (_heartbeatTimer) {
      clearInterval(_heartbeatTimer);
      _heartbeatTimer = null;
    }
    if (_countdownTimer) {
      clearInterval(_countdownTimer);
      _countdownTimer = null;
    }
  }

  function startIntervals() {
    stopIntervals();

    _countdownTimer = setInterval(() => {
      if (typeof document === 'undefined') return;
      const el = document.getElementById('ab-live-countdown');
      if (el && _roomState && _roomState.room) {
        el.textContent = formatSeconds(getLiveRemainingSeconds());
      }
    }, TIMER_TICK_MS);

    if (_role === 'student' && _roomCode && _sessionToken) {
      _heartbeatTimer = setInterval(() => {
        if (!_roomCode || !_sessionToken || _role !== 'student') return;
        const rMod = roomsMod();
        if (rMod) {
          rMod.heartbeat(_roomCode, _sessionToken, true);
        }
      }, HEARTBEAT_INTERVAL_MS);
    }
  }

  function getOrCreateWorkspaceController() {
    if (_workspaceCtrl) return _workspaceCtrl;
    const w = wsMod();
    if (!w) return null;
    _workspaceCtrl = w.createWorkspaceController({
      getContainer: () => (typeof document !== 'undefined' ? document.getElementById('ab-challenge-workspace-host') : null),
      onToast: (msg, type) => {
        setNotice(msg, type);
        render();
      },
      onSubmit: async (challengeId, payload, elapsedSeconds) => {
        const rMod = roomsMod();
        if (!rMod || !_roomCode || !_sessionToken) {
          return { ok: false, message: 'Sesión de estudiante no inicializada.' };
        }
        const res = await rMod.submitAttempt(_roomCode, _sessionToken, challengeId, payload, elapsedSeconds);
        if (res && res.ok) {
          await syncRoomStateAndChallenges('after_submit');
        }
        return res;
      }
    });
    return _workspaceCtrl;
  }

  function pushEventFeed(ev) {
    if (!ev) return;
    const labelMap = {
      room_created: 'Sala creada',
      participant_joined: 'Nuevo participante conectado',
      room_started: 'El docente inició la partida',
      room_paused: 'Partida pausada',
      room_resumed: 'Partida reanudada',
      room_finished: 'Partida finalizada',
      attempt_correct: 'Desafío resuelto',
      collaborative_goal_reached: '¡Meta colaborativa alcanzada!',
      teams_assigned: 'Equipos actualizados',
      teams_auto_balanced: 'Equipos balanceados automáticamente'
    };
    const item = {
      id: ev.id || `${Date.now()}-${Math.random()}`,
      type: ev.event_type || 'evento',
      text: labelMap[ev.event_type] || ev.event_type || 'Actualización en sala',
      detail: (ev.payload && (ev.payload.display_name || ev.payload.challenge_id)) || '',
      at: ev.created_at || new Date().toISOString()
    };
    _eventFeed.unshift(item);
    _eventFeed = _eventFeed.slice(0, 15);
  }

  async function ensureAuthReady(silent) {
    const cMod = cfgMod();
    const aMod = authMod();
    if (!cMod || !aMod) return { ok: false, message: 'Módulos de Arena Bity incompletos.' };

    if (!cMod.isConfigured()) {
      _authState = { status: 'unconfigured', userId: null, message: 'Supabase aún no configurado.' };
      if (!silent) render();
      return { ok: false, error_code: 'MISSING_CONFIG', message: 'Configurá Supabase para conectarte.' };
    }

    _authState = { status: 'connecting', userId: _authState.userId, message: 'Iniciando sesión anónima...' };
    if (!silent) render();

    const res = await aMod.ensureAnonymousSession();
    if (res.ok) {
      _authState = { status: 'ready', userId: res.userId, message: 'Sesión anónima activa' };
    } else {
      _authState = { status: 'error', userId: null, message: res.message || 'Error de autenticación' };
    }
    if (!silent) render();
    return res;
  }

  function subscribeRealtimeForCurrentRoom() {
    const rt = rtMod();
    if (!rt || !_roomState || !_roomState.room || !_roomState.room.id) return;

    const aMod = authMod();
    const uid = aMod && aMod.getCurrentUserId ? aMod.getCurrentUserId() : null;
    const presenceKey = _role === 'student' && _participantId
      ? _participantId
      : `teacher:${uid || 'host'}`;

    rt.subscribeToRoom({
      roomId: _roomState.room.id,
      roomCode: _roomState.room.room_code,
      presence: {
        presenceKey,
        role: _role,
        participantId: _participantId,
        displayName: _displayName || (_roomState.room.host_name || 'Docente')
      },
      onStatusChange: (status) => {
        _realtimeStatus = status;
        if (typeof document !== 'undefined') {
          const pill = document.getElementById('ab-rt-status-pill');
          if (pill) {
            pill.className = `ab-rt-pill is-${status}`;
            pill.textContent = formatRealtimeLabel(status);
          }
        }
      },
      onRoomEvent: (ev) => {
        pushEventFeed(ev);
      },
      onPresenceSync: (peers) => {
        _presencePeers = peers || [];
        if (_view === 'teacher_dashboard' || _view === 'student_room') {
          render();
        }
      },
      onSyncRequested: () => {
        syncRoomStateAndChallenges('realtime');
      }
    });
  }

  function formatRealtimeLabel(status) {
    if (status === 'connected') return '🟢 Tiempo real activo';
    if (status === 'connecting') return '🔵 Conectando Realtime...';
    if (status === 'reconnecting') return '🟡 Reconectando...';
    if (status === 'error') return '🔴 Error de canal';
    return '⚪ Desconectado';
  }

  async function syncRoomStateAndChallenges(source) {
    if (_syncInFlight || !_roomCode) return;
    const rMod = roomsMod();
    if (!rMod) return;

    _syncInFlight = true;
    try {
      const tokens = _role === 'teacher'
        ? { hostToken: _hostToken }
        : { sessionToken: _sessionToken };

      const stateRes = await rMod.getRoomState(_roomCode, tokens);
      if (!stateRes || !stateRes.ok) {
        if (source !== 'realtime') {
          setNotice((stateRes && stateRes.message) || 'No se pudo obtener el estado de la sala.', 'error');
        }
        return;
      }

      const prevChallengeId = _selectedChallengeId;
      _roomState = stateRes;
      _countdownAnchor = {
        remaining: Math.max(0, Math.floor(Number(stateRes.remaining_seconds) || 0)),
        anchoredAtMs: Date.now()
      };

      const status = stateRes.room && stateRes.room.status;
      if (status && status !== 'waiting') {
        const chRes = await rMod.getRoomChallenges(_roomCode, tokens);
        if (chRes && chRes.ok && Array.isArray(chRes.challenges)) {
          _challenges = chRes.challenges;
          if (!_selectedChallengeId || !_challenges.some((c) => c.id === _selectedChallengeId)) {
            const firstUnsolved = _challenges.find((c) => !c.solved) || _challenges[0];
            _selectedChallengeId = firstUnsolved ? firstUnsolved.id : null;
          }
        }
      } else if (_role === 'teacher') {
        const chRes = await rMod.getRoomChallenges(_roomCode, tokens);
        if (chRes && chRes.ok && Array.isArray(chRes.challenges)) {
          _challenges = chRes.challenges;
        }
      }

      if (_role === 'teacher' && status === 'finished') {
        const repRes = await rMod.getTeacherReport(_roomCode, _hostToken);
        if (repRes && repRes.ok) {
          _teacherReport = repRes;
        }
      }

      const activeChallenge = _challenges.find((c) => c.id === _selectedChallengeId) || null;
      const wsCtrl = getOrCreateWorkspaceController();
      if (wsCtrl && activeChallenge && prevChallengeId !== activeChallenge.id) {
        wsCtrl.resetForChallenge(activeChallenge);
      }

      render();
    } finally {
      _syncInFlight = false;
    }
  }

  async function enterLiveRoom(role, stateRes, initialData) {
    _role = role;
    _roomState = stateRes;
    _roomCode = stateRes.room.room_code;
    _countdownAnchor = {
      remaining: Math.max(0, Math.floor(Number(stateRes.remaining_seconds) || 0)),
      anchoredAtMs: Date.now()
    };
    _eventFeed = [];
    _participantDetail = null;
    _teacherReport = null;

    if (role === 'teacher') {
      _hostToken = initialData.hostToken;
      _sessionToken = null;
      _participantId = null;
      _displayName = stateRes.room.host_name;
      _view = 'teacher_dashboard';
    } else {
      _hostToken = null;
      _sessionToken = initialData.sessionToken;
      _participantId = initialData.participantId;
      _displayName = initialData.displayName;
      _view = 'student_room';
    }

    startIntervals();
    await syncRoomStateAndChallenges('initial');
    // Regla RLS: solo después de registrar membresía vía RPC (createRoom / joinRoom / getRoomState)
    subscribeRealtimeForCurrentRoom();
    render();
  }

  async function leaveCurrentRoom(clearPersisted) {
    const rt = rtMod();
    if (rt) rt.unsubscribe();
    stopIntervals();

    if (_workspaceCtrl) {
      _workspaceCtrl.stopAnimation();
    }

    if (clearPersisted && _role === 'student' && _roomCode && _sessionToken) {
      const rMod = roomsMod();
      if (rMod) {
        try {
          await rMod.heartbeat(_roomCode, _sessionToken, false);
        } catch (_) {}
      }
    }

    if (clearPersisted) {
      const rMod = roomsMod();
      if (rMod) rMod.clearSavedActiveSession();
    }

    _role = null;
    _roomCode = null;
    _hostToken = null;
    _sessionToken = null;
    _participantId = null;
    _displayName = null;
    _roomState = null;
    _challenges = [];
    _selectedChallengeId = null;
    _teacherReport = null;
    _participantDetail = null;
    _eventFeed = [];
    _presencePeers = [];
    _realtimeStatus = 'disconnected';
  }

  async function tryRestoreSavedSession() {
    const cMod = cfgMod();
    const rMod = roomsMod();
    if (!cMod || !rMod || !cMod.isConfigured()) return false;

    const saved = rMod.getSavedActiveSession();
    if (!saved || !saved.roomCode) return false;

    const authRes = await ensureAuthReady(true);
    if (!authRes.ok) return false;

    if (saved.role === 'teacher' && saved.hostToken) {
      const stateRes = await rMod.getRoomState(saved.roomCode, { hostToken: saved.hostToken });
      if (stateRes && stateRes.ok && stateRes.is_host) {
        await enterLiveRoom('teacher', stateRes, { hostToken: saved.hostToken });
        return true;
      }
      rMod.clearSavedActiveSession();
      return false;
    }

    if (saved.role === 'student' && saved.sessionToken) {
      const joinRes = await rMod.joinRoom(saved.roomCode, saved.displayName || 'Estudiante', saved.sessionToken);
      if (joinRes && joinRes.ok && joinRes.room) {
        const stateRes = await rMod.getRoomState(saved.roomCode, { sessionToken: joinRes.session_token });
        if (stateRes && stateRes.ok) {
          await enterLiveRoom('student', stateRes, {
            sessionToken: joinRes.session_token,
            participantId: joinRes.participant.id,
            displayName: joinRes.participant.display_name
          });
          return true;
        }
      }
      rMod.clearSavedActiveSession();
    }
    return false;
  }

  // =====================================================================
  // Acciones UI
  // =====================================================================
  async function handleSaveConfig(url, anonKey) {
    const cMod = cfgMod();
    if (!cMod) return;
    const res = cMod.setRuntimePublicConfig(url, anonKey);
    if (!res.ok) {
      setNotice(res.message, 'error');
      render();
      return;
    }
    setNotice('Configuración pública guardada. Verificando sesión anónima...', 'info');
    render();
    const authRes = await ensureAuthReady(false);
    if (authRes.ok) {
      _showConfigDrawer = false;
      setNotice(`Conectado a Supabase con identidad anónima (${authRes.userId.slice(0, 8)}…).`, 'success');
    } else {
      setNotice(authRes.message, 'error');
    }
    render();
  }

  async function handleCreateRoomSubmit(formEl) {
    if (_busyAction) return;
    const rMod = roomsMod();
    if (!rMod) return;

    const fd = new FormData(formEl);
    _busyAction = true;
    setNotice(null);
    render();

    try {
      const res = await rMod.createRoom({
        title: fd.get('title'),
        hostName: fd.get('hostName'),
        gameType: fd.get('gameType'),
        mode: fd.get('mode'),
        difficulty: fd.get('difficulty'),
        maxParticipants: Number(fd.get('maxParticipants') || 35),
        timeLimitSeconds: Number(fd.get('timeLimitMinutes') || 15) * 60,
        scoringEnabled: formEl.querySelector('[name="scoringEnabled"]').checked,
        leaderboardEnabled: formEl.querySelector('[name="leaderboardEnabled"]').checked,
        teamAssignmentMode: fd.get('teamAssignmentMode') || 'auto',
        teamCount: Number(fd.get('teamCount') || 4),
        collaborativeTarget: Number(fd.get('collaborativeTarget') || 10)
      });

      if (!res || !res.ok) {
        setNotice((res && res.message) || 'No se pudo crear la sala.', 'error');
        render();
        return;
      }

      const stateRes = await rMod.getRoomState(res.room.room_code, { hostToken: res.host_token });
      if (!stateRes || !stateRes.ok) {
        setNotice((stateRes && stateRes.message) || 'Sala creada, pero falló la lectura inicial del estado.', 'error');
        render();
        return;
      }

      await enterLiveRoom('teacher', stateRes, { hostToken: res.host_token });
      setNotice(`Sala ${res.room.room_code} creada. Compartí este código con tus estudiantes.`, 'success');
      render();
    } finally {
      _busyAction = false;
    }
  }

  async function handleJoinRoomSubmit(roomCode, displayName) {
    if (_busyAction) return;
    const rMod = roomsMod();
    if (!rMod) return;

    _busyAction = true;
    setNotice(null);
    render();

    try {
      const joinRes = await rMod.joinRoom(roomCode, displayName, null);
      if (!joinRes || !joinRes.ok) {
        setNotice((joinRes && joinRes.message) || 'No se pudo ingresar a la sala.', 'error');
        render();
        return;
      }

      const stateRes = await rMod.getRoomState(joinRes.room.room_code, { sessionToken: joinRes.session_token });
      if (!stateRes || !stateRes.ok) {
        setNotice((stateRes && stateRes.message) || 'No se pudo cargar el estado de la sala.', 'error');
        render();
        return;
      }

      await enterLiveRoom('student', stateRes, {
        sessionToken: joinRes.session_token,
        participantId: joinRes.participant.id,
        displayName: joinRes.participant.display_name
      });
    } finally {
      _busyAction = false;
    }
  }

  async function handleTeacherAction(action) {
    if (_busyAction || !_roomCode || !_hostToken) return;
    const rMod = roomsMod();
    if (!rMod) return;
    _busyAction = true;
    render();
    try {
      const res = await rMod.teacherControl(_roomCode, _hostToken, action);
      if (!res || !res.ok) {
        setNotice((res && res.message) || 'No se pudo cambiar el estado de la sala.', 'error');
      } else {
        await syncRoomStateAndChallenges('teacher_control');
      }
    } finally {
      _busyAction = false;
      render();
    }
  }

  async function handleOpenTeacherHistory() {
    const rMod = roomsMod();
    if (!rMod) return;
    _view = 'teacher_history';
    _busyAction = true;
    render();
    try {
      const res = await rMod.listTeacherHistory();
      if (res && res.ok) {
        _teacherHistory = Array.isArray(res.history) ? res.history : [];
      } else {
        setNotice((res && res.message) || 'No se pudo consultar el historial docente.', 'error');
      }
    } finally {
      _busyAction = false;
      render();
    }
  }

  async function handleReopenHistoryRoom(roomCode, hostToken) {
    const rMod = roomsMod();
    if (!rMod) return;
    _busyAction = true;
    render();
    try {
      const stateRes = await rMod.getRoomState(roomCode, { hostToken });
      if (!stateRes || !stateRes.ok) {
        setNotice((stateRes && stateRes.message) || 'No se pudo abrir la sala.', 'error');
        return;
      }
      rMod.saveActiveSession({
        role: 'teacher',
        roomId: stateRes.room.id,
        roomCode: stateRes.room.room_code,
        hostToken,
        hostName: stateRes.room.host_name
      });
      await enterLiveRoom('teacher', stateRes, { hostToken });
    } finally {
      _busyAction = false;
      render();
    }
  }

  // =====================================================================
  // Renderizado de vistas
  // =====================================================================
  function renderTopBar(title, showLeaveRoom) {
    const cMod = cfgMod();
    const configured = cMod ? cMod.isConfigured() : false;
    const authLabel = !configured
      ? '⚙️ Supabase sin configurar'
      : (_authState.status === 'ready'
        ? `🔐 Sesión anónima: ${_authState.userId.slice(0, 8)}…`
        : (_authState.status === 'connecting' ? '⏳ Conectando Auth...' : '⚠️ Auth pendiente'));

    return `
      <header class="ab-topbar">
        <div class="ab-topbar-left">
          <button type="button" class="ab-btn ghost" id="ab-btn-home">← Volver al inicio</button>
          <div class="ab-brand">
            <span class="ab-brand-badge">ARENA BITY</span>
            <span class="ab-brand-sub">${escapeHtml(title || 'Aprendé jugando, resolviendo desafíos')}</span>
          </div>
        </div>
        <div class="ab-topbar-right">
          <span class="ab-auth-pill ${configured && _authState.status === 'ready' ? 'is-ok' : ''}">${escapeHtml(authLabel)}</span>
          ${showLeaveRoom
            ? `<button type="button" class="ab-btn danger-outline" id="ab-btn-leave-room">Salir de la sala</button>`
            : `<button type="button" class="ab-btn ghost" id="ab-btn-toggle-config">⚙️ Configurar Supabase</button>`}
        </div>
      </header>
    `;
  }

  function renderNoticeBanner() {
    if (!_bannerNotice) return '';
    return `
      <div class="ab-notice is-${escapeHtml(_bannerNotice.type)}" role="status">
        <span>${escapeHtml(_bannerNotice.text)}</span>
        <button type="button" class="ab-notice-close" id="ab-btn-close-notice" aria-label="Cerrar aviso">✕</button>
      </div>
    `;
  }

  function renderSupabaseConfigPanel() {
    const cMod = cfgMod();
    const cfg = cMod ? cMod.getConfig() : { url: '', anonKey: '', configured: false };
    if (!_showConfigDrawer && cfg.configured) return '';

    return `
      <section class="ab-config-card">
        <div class="ab-config-head">
          <div>
            <h3>🔌 Conexión con Supabase (Claves Públicas)</h3>
            <p>Ingresá la <strong>Project URL</strong> y la <strong>Anon Public Key</strong> de tu proyecto Supabase (con Anonymous Sign-Ins habilitado y los scripts SQL 01–05 ejecutados).</p>
          </div>
          ${cfg.configured ? `<button type="button" class="ab-btn ghost small" id="ab-btn-hide-config">Ocultar</button>` : ''}
        </div>
        <form id="ab-config-form" class="ab-config-form">
          <div class="ab-field">
            <label for="ab-cfg-url">Supabase Project URL</label>
            <input id="ab-cfg-url" name="url" type="url" required placeholder="https://tu-proyecto.supabase.co" value="${escapeHtml(cfg.url)}">
          </div>
          <div class="ab-field">
            <label for="ab-cfg-key">Anon Public Key (NUNCA uses service_role)</label>
            <input id="ab-cfg-key" name="anonKey" type="text" required placeholder="eyJhbGciOi..." value="${escapeHtml(cfg.anonKey)}">
          </div>
          <div class="ab-config-actions">
            <button type="submit" class="ab-btn primary">Guardar y verificar sesión anónima</button>
            ${cfg.source === 'localStorage' ? `<button type="button" class="ab-btn ghost" id="ab-btn-clear-config">Borrar clave guardada</button>` : ''}
          </div>
        </form>
      </section>
    `;
  }

  function renderLandingView() {
    const cMod = cfgMod();
    const configured = cMod ? cMod.isConfigured() : false;
    const savedTokensCount = roomsMod() ? roomsMod().getTeacherTokens().length : 0;
    const games = Object.values((cMod && cMod.GAME_META) || {});

    return `
      ${renderTopBar('Competencias y desafíos colaborativos en tiempo real', false)}
      ${renderNoticeBanner()}
      ${renderSupabaseConfigPanel()}

      <section class="ab-hero">
        <div class="ab-hero-text">
          <span class="ab-eyebrow">Nivel Secundario · Pensamiento Computacional</span>
          <h1>ARENA BITY</h1>
          <p>Aprendé jugando y resolviendo desafíos algorítmicos en tiempo real con validación en servidor, equipos dinámicos y métricas docentes.</p>
        </div>
        <div class="ab-hero-games">
          ${games.map((g) => `
            <div class="ab-mini-game-card">
              <span class="ab-mini-icon">${g.icon}</span>
              <div>
                <strong>${escapeHtml(g.label)}</strong>
                <p>${escapeHtml(g.shortDesc)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="ab-role-grid">
        <article class="ab-role-card is-student">
          <div class="ab-role-badge">Para Estudiantes</div>
          <h2>Ingresar a una sala</h2>
          <p>No necesitás crear cuenta. Ingresá el código que compartió tu docente y elegí tu nombre o apodo.</p>
          <form id="ab-student-join-form" class="ab-stack-form">
            <div class="ab-field">
              <label for="ab-join-code">Código de sala</label>
              <input id="ab-join-code" name="roomCode" type="text" maxlength="10" required placeholder="Ej: A7K9P2" class="ab-code-input" ${!configured ? 'disabled' : ''}>
            </div>
            <div class="ab-field">
              <label for="ab-join-name">Tu nombre o apodo</label>
              <input id="ab-join-name" name="displayName" type="text" maxlength="28" required placeholder="Ej: Sofía G." ${!configured ? 'disabled' : ''}>
            </div>
            <button type="submit" class="ab-btn primary full" ${!configured || _busyAction ? 'disabled' : ''}>
              ${_busyAction ? 'Conectando...' : '🚀 Unirme a la sala'}
            </button>
          </form>
        </article>

        <article class="ab-role-card is-teacher">
          <div class="ab-role-badge teacher">Para Docentes</div>
          <h2>Gestionar una partida</h2>
          <p>Creá salas por juego, modalidad (individual, equipos o meta colaborativa) y dificultad, controlá el ritmo y seguí el progreso en vivo.</p>
          <div class="ab-teacher-actions">
            <button type="button" class="ab-btn primary full" id="ab-btn-go-create" ${!configured ? 'disabled' : ''}>
              🎛️ Crear nueva sala en vivo
            </button>
            <button type="button" class="ab-btn secondary full" id="ab-btn-go-history" ${!configured ? 'disabled' : ''}>
              📊 Historial de salas (${savedTokensCount})
            </button>
          </div>
          ${!configured ? `<p class="ab-muted-note">Configurá primero tu Project URL y Anon Key de Supabase arriba para habilitar las salas multijugador.</p>` : ''}
        </article>
      </section>
    `;
  }

  function renderTeacherCreateView() {
    const cMod = cfgMod();
    const games = Object.values((cMod && cMod.GAME_META) || {});
    const modes = Object.values((cMod && cMod.MODE_META) || {});
    const diffs = Object.values((cMod && cMod.DIFFICULTY_META) || {});

    return `
      ${renderTopBar('Configurar nueva sala multijugador', false)}
      ${renderNoticeBanner()}

      <section class="ab-panel-card ab-create-card">
        <div class="ab-panel-header">
          <h2>🎛️ Crear Sala en ARENA BITY</h2>
          <button type="button" class="ab-btn ghost" id="ab-btn-back-landing">← Volver</button>
        </div>

        <form id="ab-create-room-form" class="ab-create-form">
          <div class="ab-form-row">
            <div class="ab-field">
              <label for="ab-cr-title">Título de la clase / sala</label>
              <input id="ab-cr-title" name="title" type="text" maxlength="60" required value="Desafío Bity - Informática">
            </div>
            <div class="ab-field">
              <label for="ab-cr-host">Tu nombre (Docente)</label>
              <input id="ab-cr-host" name="hostName" type="text" maxlength="40" required value="Prof. Informática">
            </div>
          </div>

          <div class="ab-form-row three">
            <div class="ab-field">
              <label for="ab-cr-game">Juego</label>
              <select id="ab-cr-game" name="gameType">
                ${games.map((g) => `<option value="${escapeHtml(g.id)}">${g.icon} ${escapeHtml(g.label)}</option>`).join('')}
              </select>
            </div>
            <div class="ab-field">
              <label for="ab-cr-mode">Modalidad</label>
              <select id="ab-cr-mode" name="mode">
                ${modes.map((m) => `<option value="${escapeHtml(m.id)}">${m.icon} ${escapeHtml(m.label)}</option>`).join('')}
              </select>
            </div>
            <div class="ab-field">
              <label for="ab-cr-diff">Nivel de dificultad</label>
              <select id="ab-cr-diff" name="difficulty">
                ${diffs.map((d) => `<option value="${escapeHtml(d.id)}" ${d.id === 'mixto' ? 'selected' : ''}>${escapeHtml(d.label)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="ab-form-row three">
            <div class="ab-field">
              <label for="ab-cr-time">Duración (minutos)</label>
              <select id="ab-cr-time" name="timeLimitMinutes">
                <option value="5">5 minutos</option>
                <option value="10">10 minutos</option>
                <option value="15" selected>15 minutos</option>
                <option value="20">20 minutos</option>
                <option value="30">30 minutos</option>
              </select>
            </div>
            <div class="ab-field">
              <label for="ab-cr-max">Cupo máximo</label>
              <input id="ab-cr-max" name="maxParticipants" type="number" min="2" max="60" value="35">
            </div>
            <div class="ab-field" id="ab-cr-collab-wrap" style="display:none;">
              <label for="ab-cr-collab">Meta colaborativa (resueltos)</label>
              <input id="ab-cr-collab" name="collaborativeTarget" type="number" min="2" max="100" value="10">
            </div>
          </div>

          <div class="ab-form-row" id="ab-cr-teams-wrap" style="display:none;">
            <div class="ab-field">
              <label for="ab-cr-team-mode">Asignación de equipos</label>
              <select id="ab-cr-team-mode" name="teamAssignmentMode">
                <option value="auto" selected>Automática balanceada</option>
                <option value="manual">Manual por el docente</option>
              </select>
            </div>
            <div class="ab-field">
              <label for="ab-cr-team-count">Cantidad de equipos (2 a 8)</label>
              <input id="ab-cr-team-count" name="teamCount" type="number" min="2" max="8" value="4">
            </div>
          </div>

          <div class="ab-checkboxes">
            <label class="ab-check">
              <input type="checkbox" name="scoringEnabled" checked>
              <span>Calcular puntuación y bonificaciones</span>
            </label>
            <label class="ab-check">
              <input type="checkbox" name="leaderboardEnabled" checked>
              <span>Mostrar ranking en vivo a los estudiantes</span>
            </label>
          </div>

          <div class="ab-create-footer">
            <button type="submit" class="ab-btn primary" ${_busyAction ? 'disabled' : ''}>
              ${_busyAction ? 'Creando sala...' : '✨ Crear sala y abrir panel docente'}
            </button>
          </div>
        </form>
      </section>
    `;
  }

  function renderTeacherHistoryView() {
    return `
      ${renderTopBar('Historial de salas del docente', false)}
      ${renderNoticeBanner()}

      <section class="ab-panel-card">
        <div class="ab-panel-header">
          <h2>📊 Mis salas recientes</h2>
          <button type="button" class="ab-btn ghost" id="ab-btn-back-landing">← Volver</button>
        </div>

        ${!_teacherHistory.length ? `
          <div class="ab-empty-box">No hay salas registradas en este navegador todavía.</div>
        ` : `
          <div class="ab-history-list">
            ${_teacherHistory.map((item) => `
              <div class="ab-history-row">
                <div>
                  <div class="ab-history-title">
                    <span class="ab-code-chip">${escapeHtml(item.room_code)}</span>
                    <strong>${escapeHtml(item.title)}</strong>
                    <span class="ab-status-badge is-${escapeHtml(item.status)}">${escapeHtml(item.status)}</span>
                  </div>
                  <div class="ab-history-meta">
                    Juego: ${escapeHtml(item.game_type)} · Modalidad: ${escapeHtml(item.mode)} · Participantes: ${item.participants_count || 0} · Resueltos: ${item.total_solved || 0}
                  </div>
                </div>
                <button type="button" class="ab-btn secondary small" data-reopen-code="${escapeHtml(item.room_code)}" data-reopen-token="${escapeHtml(item.host_token)}">
                  Abrir panel
                </button>
              </div>
            `).join('')}
          </div>
        `}
      </section>
    `;
  }

  function renderTeacherDashboardView() {
    const st = _roomState;
    if (!st || !st.room) {
      return `${renderTopBar('Cargando sala...', true)}<div class="ab-empty-box">Cargando estado de la sala...</div>`;
    }

    const room = st.room;
    const participants = Array.isArray(st.participants) ? st.participants : [];
    const teams = Array.isArray(st.teams) ? st.teams : [];
    const rt = rtMod();
    const isTeamsMode = room.mode === 'teams';
    const isCollabMode = room.mode === 'collaborative';

    const statusLabels = {
      waiting: 'En espera',
      active: 'En curso',
      paused: 'Pausada',
      finished: 'Finalizada'
    };

    const teamMap = new Map(teams.map((t) => [t.id, t]));

    let controlsHtml = '';
    if (room.status === 'waiting') {
      controlsHtml = `<button type="button" class="ab-btn primary" data-tc-action="start" ${_busyAction ? 'disabled' : ''}>▶ Iniciar partida</button>`;
    } else if (room.status === 'active') {
      controlsHtml = `
        <button type="button" class="ab-btn secondary" data-tc-action="pause" ${_busyAction ? 'disabled' : ''}>⏸ Pausar</button>
        <button type="button" class="ab-btn danger" data-tc-action="finish" ${_busyAction ? 'disabled' : ''}>⏹ Finalizar partida</button>
      `;
    } else if (room.status === 'paused') {
      controlsHtml = `
        <button type="button" class="ab-btn primary" data-tc-action="resume" ${_busyAction ? 'disabled' : ''}>▶ Reanudar</button>
        <button type="button" class="ab-btn danger" data-tc-action="finish" ${_busyAction ? 'disabled' : ''}>⏹ Finalizar partida</button>
      `;
    } else {
      controlsHtml = `<button type="button" class="ab-btn secondary" id="ab-btn-refresh-report">🔄 Actualizar reporte</button>`;
    }

    const collabPct = isCollabMode && st.collaborative_target > 0
      ? Math.min(100, Math.round((Number(st.collaborative_solved || 0) / Number(st.collaborative_target)) * 100))
      : 0;

    return `
      ${renderTopBar(`Panel Docente · ${room.title}`, true)}
      ${renderNoticeBanner()}

      <section class="ab-room-banner">
        <div class="ab-room-banner-main">
          <div class="ab-code-spotlight">
            <span class="ab-code-caption">CÓDIGO DE SALA</span>
            <strong class="ab-code-big">${escapeHtml(room.room_code)}</strong>
            <button type="button" class="ab-btn ghost small" id="ab-btn-copy-code">📋 Copiar</button>
          </div>
          <div class="ab-room-specs">
            <h2>${escapeHtml(room.title)}</h2>
            <div class="ab-badges-row">
              <span class="ab-status-badge is-${escapeHtml(room.status)}">${escapeHtml(statusLabels[room.status] || room.status)}</span>
              <span class="ab-tag">${escapeHtml(room.game_type)}</span>
              <span class="ab-tag">${escapeHtml(room.mode)}</span>
              <span class="ab-tag">${escapeHtml(room.difficulty)}</span>
              <span id="ab-rt-status-pill" class="ab-rt-pill is-${escapeHtml(_realtimeStatus)}">${escapeHtml(formatRealtimeLabel(_realtimeStatus))}</span>
            </div>
          </div>
        </div>
        <div class="ab-room-banner-controls">
          <div class="ab-timer-box">
            <span>Tiempo</span>
            <strong id="ab-live-countdown">${formatSeconds(getLiveRemainingSeconds())}</strong>
          </div>
          <div class="ab-ctrl-btns">${controlsHtml}</div>
        </div>
      </section>

      ${isCollabMode ? `
        <section class="ab-collab-bar-card">
          <div class="ab-collab-head">
            <strong>🤝 Meta Colaborativa de la Clase</strong>
            <span>${st.collaborative_solved || 0} / ${st.collaborative_target || 10} desafíos resueltos</span>
          </div>
          <div class="ab-progress-track">
            <div class="ab-progress-fill" style="width:${collabPct}%"></div>
          </div>
        </section>
      ` : ''}

      <div class="ab-dashboard-grid">
        <section class="ab-panel-card">
          <div class="ab-panel-header">
            <h3>👥 Participantes (${participants.length}/${room.max_participants || 35})</h3>
            ${isTeamsMode ? `<button type="button" class="ab-btn secondary small" id="ab-btn-autobalance">⚖️ Balancear equipos</button>` : ''}
          </div>

          ${isTeamsMode && teams.length ? `
            <div class="ab-teams-strip">
              ${teams.map((t) => `
                <div class="ab-team-chip" style="border-color:${escapeHtml(t.color || '#38bdf8')}">
                  <strong>${escapeHtml(t.name)}</strong>
                  <span>${t.members_count || 0} integr. · ${t.score || 0} pts</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${!participants.length ? `
            <div class="ab-empty-box">Todavía no ingresaron estudiantes. Compartí el código <strong>${escapeHtml(room.room_code)}</strong>.</div>
          ` : `
            <div class="ab-table-wrap">
              <table class="ab-table">
                <thead>
                  <tr>
                    <th>Estudiante</th>
                    ${isTeamsMode ? '<th>Equipo</th>' : ''}
                    <th>Resueltos</th>
                    <th>Puntaje</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${participants.map((p) => {
                    const online = p.is_connected || (rt && rt.isParticipantOnline(p.id));
                    const teamObj = p.team_id ? teamMap.get(p.team_id) : null;
                    return `
                      <tr>
                        <td>
                          <span class="ab-dot ${online ? 'online' : 'offline'}" title="${online ? 'En línea' : 'Desconectado'}"></span>
                          <strong>${escapeHtml(p.display_name)}</strong>
                        </td>
                        ${isTeamsMode ? `
                          <td>
                            <select class="ab-inline-select" data-assign-participant="${escapeHtml(p.id)}">
                              <option value="">Sin equipo</option>
                              ${teams.map((t) => `<option value="${escapeHtml(t.id)}" ${p.team_id === t.id ? 'selected' : ''}>${escapeHtml(t.name)}</option>`).join('')}
                            </select>
                            ${teamObj ? `<span class="ab-team-dot" style="background:${escapeHtml(teamObj.color || '#38bdf8')}"></span>` : ''}
                          </td>
                        ` : ''}
                        <td>${p.challenges_completed || 0}</td>
                        <td><strong>${p.score || 0}</strong></td>
                        <td>
                          <button type="button" class="ab-btn ghost small" data-inspect-participant="${escapeHtml(p.id)}">Detalle</button>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
        </section>

        <div class="ab-dashboard-side">
          ${_participantDetail && _participantDetail.ok ? `
            <section class="ab-panel-card ab-detail-card">
              <div class="ab-panel-header">
                <h3>🔍 Detalle: ${escapeHtml(_participantDetail.participant.display_name)}</h3>
                <button type="button" class="ab-btn ghost small" id="ab-btn-close-detail">Cerrar</button>
              </div>
              <p class="ab-muted-note">Puntaje total: <strong>${_participantDetail.participant.score || 0}</strong> · Resueltos: <strong>${_participantDetail.participant.challenges_completed || 0}</strong></p>
              <div class="ab-submissions-list">
                ${(_participantDetail.submissions || []).length ? _participantDetail.submissions.map((s) => `
                  <div class="ab-sub-item ${s.is_correct ? 'ok' : 'fail'}">
                    <span>${s.is_correct ? '✅' : '❌'} <strong>${escapeHtml(s.challenge_id)}</strong> (intento #${s.attempt_number})</span>
                    <span>${s.points_awarded || 0} pts</span>
                  </div>
                `).join('') : '<div class="ab-empty-box">Sin envíos registrados aún.</div>'}
              </div>
            </section>
          ` : ''}

          ${_teacherReport && _teacherReport.ok && _teacherReport.summary ? `
            <section class="ab-panel-card">
              <h3>🏁 Reporte Final de la Sala</h3>
              <div class="ab-kpis-grid">
                <div class="ab-kpi"><span>Participantes</span><strong>${_teacherReport.summary.total_participants}</strong></div>
                <div class="ab-kpi"><span>Completaron todo</span><strong>${_teacherReport.summary.completed_all_count}</strong></div>
                <div class="ab-kpi"><span>Aciertos totales</span><strong>${_teacherReport.summary.total_correct_attempts}</strong></div>
                <div class="ab-kpi"><span>Errores totales</span><strong>${_teacherReport.summary.total_wrong_attempts}</strong></div>
              </div>
            </section>
          ` : ''}

          <section class="ab-panel-card">
            <h3>📡 Actividad en tiempo real (${_presencePeers.length} presencia)</h3>
            ${!_eventFeed.length ? `
              <div class="ab-empty-box">Esperando eventos en tiempo real de la sala...</div>
            ` : `
              <ul class="ab-event-feed">
                ${_eventFeed.map((e) => `
                  <li>
                    <strong>${escapeHtml(e.text)}</strong>
                    ${e.detail ? `<span class="ab-event-detail">· ${escapeHtml(e.detail)}</span>` : ''}
                  </li>
                `).join('')}
              </ul>
            `}
          </section>
        </div>
      </div>
    `;
  }

  function renderStudentView() {
    const st = _roomState;
    if (!st || !st.room) {
      return `${renderTopBar('Conectando a sala...', true)}<div class="ab-empty-box">Sincronizando datos de la sala...</div>`;
    }

    const room = st.room;
    const participants = Array.isArray(st.participants) ? st.participants : [];
    const teams = Array.isArray(st.teams) ? st.teams : [];
    const me = participants.find((p) => p.id === _participantId) || null;
    const myTeam = me && me.team_id ? teams.find((t) => t.id === me.team_id) : null;
    const solvedCount = _challenges.filter((c) => c.solved).length;

    const collabPct = room.mode === 'collaborative' && st.collaborative_target > 0
      ? Math.min(100, Math.round((Number(st.collaborative_solved || 0) / Number(st.collaborative_target)) * 100))
      : 0;

    let bodyHtml = '';
    if (room.status === 'waiting') {
      bodyHtml = `
        <section class="ab-waiting-card">
          <div class="ab-waiting-pulse">⏳</div>
          <h2>¡Ya estás dentro de la sala!</h2>
          <p>Esperando a que el docente inicie <strong>${escapeHtml(room.title)}</strong>. La pantalla comenzará automáticamente apenas comience la partida.</p>
          <div class="ab-waiting-meta">
            <span>Juego: <strong>${escapeHtml(room.game_type)}</strong></span>
            <span>Dificultad: <strong>${escapeHtml(room.difficulty)}</strong></span>
            <span>Conectados: <strong>${participants.length}</strong></span>
            ${myTeam ? `<span>Tu equipo: <strong>${escapeHtml(myTeam.name)}</strong></span>` : ''}
          </div>
        </section>
      `;
    } else if (room.status === 'finished') {
      bodyHtml = `
        <section class="ab-finished-card">
          <h2>🏁 Partida Finalizada</h2>
          <p>¡Excelente trabajo! El docente finalizó la sala <strong>${escapeHtml(room.title)}</strong>.</p>
          <div class="ab-kpis-grid">
            <div class="ab-kpi"><span>Tus desafíos resueltos</span><strong>${me ? (me.challenges_completed ?? solvedCount) : solvedCount} / ${_challenges.length}</strong></div>
            <div class="ab-kpi"><span>Tu puntaje final</span><strong>${me && me.score != null ? me.score : 0} pts</strong></div>
            <div class="ab-kpi"><span>Meta colaborativa</span><strong>${st.collaborative_solved || 0} / ${st.collaborative_target || '-'}</strong></div>
          </div>
          ${room.leaderboard_enabled ? renderScoreboardCard(participants, teams, room.mode, true) : `<p class="ab-muted-note">El docente configuró esta sala sin tabla de posiciones pública.</p>`}
        </section>
      `;
    } else {
      const pauseOverlay = room.status === 'paused'
        ? `<div class="ab-pause-banner">⏸ <strong>Partida pausada por el docente.</strong> Tu progreso permanece guardado; aguardá a que se reanude para enviar respuestas.</div>`
        : '';

      bodyHtml = `
        ${pauseOverlay}
        ${room.mode === 'collaborative' ? `
          <section class="ab-collab-bar-card">
            <div class="ab-collab-head">
              <strong>🤝 Progreso Colaborativo</strong>
              <span>${st.collaborative_solved || 0} / ${st.collaborative_target || 10} resueltos</span>
            </div>
            <div class="ab-progress-track"><div class="ab-progress-fill" style="width:${collabPct}%"></div></div>
          </section>
        ` : ''}

        <div class="ab-student-layout">
          <aside class="ab-challenge-rail">
            <div class="ab-rail-head">
              <strong>Desafíos (${solvedCount}/${_challenges.length})</strong>
            </div>
            <div class="ab-challenge-list">
              ${_challenges.map((ch, idx) => `
                <button type="button" class="ab-ch-nav-btn ${ch.id === _selectedChallengeId ? 'is-active' : ''} ${ch.solved ? 'is-solved' : ''}" data-select-challenge="${escapeHtml(ch.id)}">
                  <span class="ab-ch-num">${ch.solved ? '✓' : (idx + 1)}</span>
                  <span class="ab-ch-label">${escapeHtml(ch.title)}</span>
                  <span class="ab-ch-pts">${ch.solved ? `+${ch.best_points || 0}` : `${ch.base_points || 100}`}</span>
                </button>
              `).join('')}
            </div>

            ${room.leaderboard_enabled
              ? renderScoreboardCard(participants, teams, room.mode, false)
              : `<div class="ab-panel-card small"><p class="ab-muted-note">🔒 El ranking público está oculto por el docente en esta sala.</p></div>`}
          </aside>

          <main class="ab-workspace-area ${room.status === 'paused' ? 'is-paused' : ''}">
            <div id="ab-challenge-workspace-host"></div>
          </main>
        </div>
      `;
    }

    return `
      ${renderTopBar(room.title, true)}
      ${renderNoticeBanner()}

      <section class="ab-student-statusbar">
        <div class="ab-st-identity">
          <span class="ab-code-chip">${escapeHtml(room.room_code)}</span>
          <strong>👤 ${escapeHtml(_displayName || (me && me.display_name) || 'Estudiante')}</strong>
          ${myTeam ? `<span class="ab-team-pill" style="border-color:${escapeHtml(myTeam.color || '#38bdf8')}">${escapeHtml(myTeam.name)}</span>` : ''}
        </div>
        <div class="ab-st-metrics">
          <span>Resueltos: <strong>${solvedCount}/${_challenges.length}</strong></span>
          ${room.scoring_enabled ? `<span>Puntaje: <strong>${me && me.score != null ? me.score : 0} pts</strong></span>` : ''}
          <span class="ab-timer-pill">⏱ <strong id="ab-live-countdown">${formatSeconds(getLiveRemainingSeconds())}</strong></span>
          <span id="ab-rt-status-pill" class="ab-rt-pill is-${escapeHtml(_realtimeStatus)}">${escapeHtml(formatRealtimeLabel(_realtimeStatus))}</span>
        </div>
      </section>

      ${bodyHtml}
    `;
  }

  function renderScoreboardCard(participants, teams, mode, expanded) {
    if (mode === 'teams' && teams.length) {
      return `
        <div class="ab-panel-card ${expanded ? '' : 'small'}">
          <h4>🏆 Equipos</h4>
          <div class="ab-rank-list">
            ${teams.map((t, i) => `
              <div class="ab-rank-row">
                <span>#${i + 1} ${escapeHtml(t.name)}</span>
                <strong>${t.score != null ? `${t.score} pts` : '—'}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    const top = (participants || []).slice(0, expanded ? 20 : 6);
    return `
      <div class="ab-panel-card ${expanded ? '' : 'small'}">
        <h4>🏆 Ranking</h4>
        <div class="ab-rank-list">
          ${top.map((p, i) => `
            <div class="ab-rank-row ${p.id === _participantId ? 'is-me' : ''}">
              <span>#${i + 1} ${escapeHtml(p.display_name)}</span>
              <strong>${p.score != null ? `${p.score} pts` : '—'}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function render() {
    const mount = getMount();
    if (!mount) return;

    let html = '';
    if (_view === 'landing') html = renderLandingView();
    else if (_view === 'teacher_create') html = renderTeacherCreateView();
    else if (_view === 'teacher_history') html = renderTeacherHistoryView();
    else if (_view === 'teacher_dashboard') html = renderTeacherDashboardView();
    else if (_view === 'student_room') html = renderStudentView();

    mount.innerHTML = `<div class="ab-shell">${html}</div>`;
    bindDomEvents(mount);

    if (_view === 'student_room' && _roomState && _roomState.room && (_roomState.room.status === 'active' || _roomState.room.status === 'paused')) {
      const activeChallenge = _challenges.find((c) => c.id === _selectedChallengeId) || _challenges[0] || null;
      if (activeChallenge) {
        _selectedChallengeId = activeChallenge.id;
        const ctrl = getOrCreateWorkspaceController();
        if (ctrl) {
          ctrl.render();
        }
      }
    }
  }

  function bindDomEvents(mount) {
    const btnHome = mount.querySelector('#ab-btn-home');
    if (btnHome) {
      btnHome.addEventListener('click', () => exitToHome());
    }

    const btnLeave = mount.querySelector('#ab-btn-leave-room');
    if (btnLeave) {
      btnLeave.addEventListener('click', async () => {
        await leaveCurrentRoom(true);
        _view = 'landing';
        setNotice('Saliste de la sala.', 'info');
        render();
      });
    }

    const btnCloseNotice = mount.querySelector('#ab-btn-close-notice');
    if (btnCloseNotice) {
      btnCloseNotice.addEventListener('click', () => {
        setNotice(null);
        render();
      });
    }

    const btnToggleCfg = mount.querySelector('#ab-btn-toggle-config');
    if (btnToggleCfg) {
      btnToggleCfg.addEventListener('click', () => {
        _showConfigDrawer = !_showConfigDrawer;
        render();
      });
    }

    const btnHideCfg = mount.querySelector('#ab-btn-hide-config');
    if (btnHideCfg) {
      btnHideCfg.addEventListener('click', () => {
        _showConfigDrawer = false;
        render();
      });
    }

    const btnClearCfg = mount.querySelector('#ab-btn-clear-config');
    if (btnClearCfg) {
      btnClearCfg.addEventListener('click', async () => {
        await leaveCurrentRoom(true);
        if (cfgMod()) cfgMod().clearRuntimePublicConfig();
        _authState = { status: 'unconfigured', userId: null, message: '' };
        _showConfigDrawer = true;
        setNotice('Configuración eliminada de este navegador.', 'info');
        render();
      });
    }

    const cfgForm = mount.querySelector('#ab-config-form');
    if (cfgForm) {
      cfgForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const url = cfgForm.querySelector('[name="url"]').value;
        const anonKey = cfgForm.querySelector('[name="anonKey"]').value;
        handleSaveConfig(url, anonKey);
      });
    }

    const joinForm = mount.querySelector('#ab-student-join-form');
    if (joinForm) {
      joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = joinForm.querySelector('[name="roomCode"]').value;
        const name = joinForm.querySelector('[name="displayName"]').value;
        handleJoinRoomSubmit(code, name);
      });
    }

    const btnCreate = mount.querySelector('#ab-btn-go-create');
    if (btnCreate) {
      btnCreate.addEventListener('click', () => {
        setNotice(null);
        _view = 'teacher_create';
        render();
      });
    }

    const btnHistory = mount.querySelector('#ab-btn-go-history');
    if (btnHistory) {
      btnHistory.addEventListener('click', () => {
        setNotice(null);
        handleOpenTeacherHistory();
      });
    }

    const btnBackLanding = mount.querySelector('#ab-btn-back-landing');
    if (btnBackLanding) {
      btnBackLanding.addEventListener('click', () => {
        setNotice(null);
        _view = 'landing';
        render();
      });
    }

    const createForm = mount.querySelector('#ab-create-room-form');
    if (createForm) {
      const modeSelect = createForm.querySelector('[name="mode"]');
      const syncModeFields = () => {
        const mode = modeSelect ? modeSelect.value : 'individual';
        const teamsWrap = createForm.querySelector('#ab-cr-teams-wrap');
        const collabWrap = createForm.querySelector('#ab-cr-collab-wrap');
        if (teamsWrap) teamsWrap.style.display = mode === 'teams' ? '' : 'none';
        if (collabWrap) collabWrap.style.display = mode === 'collaborative' ? '' : 'none';
      };
      if (modeSelect) {
        modeSelect.addEventListener('change', syncModeFields);
        syncModeFields();
      }
      createForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleCreateRoomSubmit(createForm);
      });
    }

    mount.querySelectorAll('[data-reopen-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleReopenHistoryRoom(btn.getAttribute('data-reopen-code'), btn.getAttribute('data-reopen-token'));
      });
    });

    const btnCopy = mount.querySelector('#ab-btn-copy-code');
    if (btnCopy && _roomCode) {
      btnCopy.addEventListener('click', async () => {
        try {
          if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(_roomCode);
          }
          setNotice(`Código ${_roomCode} copiado al portapapeles.`, 'success');
          render();
        } catch (_) {}
      });
    }

    mount.querySelectorAll('[data-tc-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleTeacherAction(btn.getAttribute('data-tc-action'));
      });
    });

    const btnAutoBalance = mount.querySelector('#ab-btn-autobalance');
    if (btnAutoBalance && _roomCode && _hostToken) {
      btnAutoBalance.addEventListener('click', async () => {
        const res = await roomsMod().autoBalanceTeams(_roomCode, _hostToken);
        if (res && res.ok) {
          await syncRoomStateAndChallenges('balance');
        } else {
          setNotice((res && res.message) || 'No se pudieron balancear los equipos.', 'error');
          render();
        }
      });
    }

    mount.querySelectorAll('[data-assign-participant]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const pid = sel.getAttribute('data-assign-participant');
        const tid = sel.value || null;
        if (!tid) return;
        const res = await roomsMod().assignTeam(_roomCode, _hostToken, pid, tid);
        if (res && res.ok) {
          await syncRoomStateAndChallenges('assign_team');
        } else {
          setNotice((res && res.message) || 'No se pudo asignar el equipo.', 'error');
          render();
        }
      });
    });

    mount.querySelectorAll('[data-inspect-participant]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const pid = btn.getAttribute('data-inspect-participant');
        const res = await roomsMod().getParticipantDetail(_roomCode, _hostToken, pid);
        if (res && res.ok) {
          _participantDetail = res;
          render();
        } else {
          setNotice((res && res.message) || 'No se pudo cargar el detalle del estudiante.', 'error');
          render();
        }
      });
    });

    const btnCloseDetail = mount.querySelector('#ab-btn-close-detail');
    if (btnCloseDetail) {
      btnCloseDetail.addEventListener('click', () => {
        _participantDetail = null;
        render();
      });
    }

    const btnRefreshRep = mount.querySelector('#ab-btn-refresh-report');
    if (btnRefreshRep) {
      btnRefreshRep.addEventListener('click', () => syncRoomStateAndChallenges('manual_report'));
    }

    mount.querySelectorAll('[data-select-challenge]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-select-challenge');
        _selectedChallengeId = id;
        const ch = _challenges.find((c) => c.id === id);
        const ctrl = getOrCreateWorkspaceController();
        if (ctrl && ch) {
          ctrl.resetForChallenge(ch);
        }
        render();
      });
    });
  }

  function showArenaScreen() {
    if (typeof window !== 'undefined' && typeof window.appShowScreen === 'function') {
      const sc = document.getElementById('screen-arena-bity');
      if (sc) {
        window.appShowScreen(sc);
        return;
      }
    }
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
      const sc = document.getElementById('screen-arena-bity');
      if (sc) sc.classList.add('active');
    }
  }

  async function openModule(options) {
    init();
    showArenaScreen();
    render();

    const cMod = cfgMod();
    if (cMod && cMod.isConfigured()) {
      await ensureAuthReady(false);
      if (!(options && options.skipRestore)) {
        await tryRestoreSavedSession();
      }
    }
    render();
  }

  async function exitToHome() {
    await leaveCurrentRoom(false);
    if (typeof window !== 'undefined' && typeof window.appShowScreen === 'function') {
      const home = document.getElementById('screen-home');
      if (home) {
        window.appShowScreen(home);
        return;
      }
    }
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
      const home = document.getElementById('screen-home');
      if (home) home.classList.add('active');
    }
  }

  function init() {
    if (_initialized) return;
    _initialized = true;

    const aMod = authMod();
    if (aMod && !_authUnsub) {
      _authUnsub = aMod.onAuthChange((eventName) => {
        if (eventName === 'SIGNED_OUT') {
          _authState = { status: 'error', userId: null, message: 'Sesión cerrada o expirada.' };
          if (_roomCode) {
            setNotice('Tu sesión anónima expiró. Intentando reconectar...', 'warning');
            ensureAuthReady(false);
          } else {
            render();
          }
        }
      });
    }
  }

  const api = {
    init,
    openModule,
    exitToHome,
    render,
    tryRestoreSavedSession,
    getStateSnapshot: () => ({
      view: _view,
      role: _role,
      roomCode: _roomCode,
      realtimeStatus: _realtimeStatus,
      authState: _authState,
      challengesCount: _challenges.length
    })
  };

  root.arenaBityModule = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
