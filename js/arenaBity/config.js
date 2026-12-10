(function (root) {
  'use strict';

  /**
   * Configuración pública centralizada de ARENA BITY para Supabase.
   * IMPORTANTE:
   * - Usar únicamente Project URL y Anon Public Key.
   * - Nunca colocar la service_role key en el frontend.
   */
  const STATIC_PUBLIC_CONFIG = {
    SUPABASE_URL: '',
    SUPABASE_ANON_KEY: ''
  };

  const STORAGE_KEYS = {
    RUNTIME_CONFIG: 'arena_bity_supabase_config_v1',
    ACTIVE_SESSION: 'arena_bity_active_session_v1',
    TEACHER_TOKENS: 'arena_bity_teacher_tokens_v1',
    AUTH_STORAGE: 'arena_bity_sb_auth_v1'
  };

  const GAME_META = {
    robot_perdido: {
      id: 'robot_perdido',
      label: 'Robot Perdido',
      shortDesc: 'Navegación en grilla con bloques direccionales y REPETIR.',
      icon: '🤖'
    },
    desafio_repeticiones: {
      id: 'desafio_repeticiones',
      label: 'Desafío de Repeticiones',
      shortDesc: 'Identificar patrones, completar, refactorizar y construir bucles.',
      icon: '🔁'
    },
    preguntas_relampago: {
      id: 'preguntas_relampago',
      label: 'Preguntas Relámpago',
      shortDesc: 'Pensamiento computacional, trazas, depuración y ciclos.',
      icon: '⚡'
    }
  };

  const MODE_META = {
    individual: { id: 'individual', label: 'Competencia Individual', icon: '🎯' },
    teams: { id: 'teams', label: 'Equipos Competitivos', icon: '🛡️' },
    collaborative: { id: 'collaborative', label: 'Meta Colaborativa', icon: '🤝' }
  };

  const DIFFICULTY_META = {
    basico: { id: 'basico', label: 'Básico' },
    intermedio: { id: 'intermedio', label: 'Intermedio' },
    avanzado: { id: 'avanzado', label: 'Avanzado' },
    mixto: { id: 'mixto', label: 'Mixto (Progresivo)' }
  };

  function safeParseJwtPayload(token) {
    try {
      if (typeof token !== 'string') return null;
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
      const jsonStr = typeof atob === 'function'
        ? atob(padded)
        : Buffer.from(padded, 'base64').toString('utf8');
      return JSON.parse(jsonStr);
    } catch (_) {
      return null;
    }
  }

  function validatePublicConfig(url, anonKey) {
    const cleanUrl = String(url || '').trim().replace(/\/+$/, '');
    const cleanKey = String(anonKey || '').trim();

    if (!cleanUrl || !cleanKey) {
      return {
        valid: false,
        reason: 'MISSING_CONFIG',
        message: 'Falta configurar la Project URL y la Anon Public Key de Supabase.'
      };
    }

    if (!/^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(cleanUrl)) {
      return {
        valid: false,
        reason: 'INVALID_URL',
        message: 'La Project URL de Supabase no tiene un formato válido (ej. https://tu-proyecto.supabase.co).'
      };
    }

    if (/service_role/i.test(cleanKey)) {
      return {
        valid: false,
        reason: 'FORBIDDEN_KEY',
        message: 'Por seguridad, está prohibido usar la service_role key en el frontend. Usá únicamente la Anon Public Key.'
      };
    }

    const payload = safeParseJwtPayload(cleanKey);
    if (payload && payload.role && payload.role !== 'anon') {
      return {
        valid: false,
        reason: 'FORBIDDEN_KEY',
        message: `Clave rechazada: el token tiene rol "${payload.role}". Solo se permite una clave pública "anon".`
      };
    }

    if (cleanKey.length < 20) {
      return {
        valid: false,
        reason: 'INVALID_KEY',
        message: 'La Anon Public Key ingresada es demasiado corta.'
      };
    }

    return {
      valid: true,
      url: cleanUrl,
      anonKey: cleanKey
    };
  }

  function readStorageSafe(storage, key) {
    try {
      if (!storage) return null;
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function getConfig() {
    const globalOverride = (root && root.ARENA_BITY_CONFIG) || {};
    const runtimeStored = typeof localStorage !== 'undefined'
      ? readStorageSafe(localStorage, STORAGE_KEYS.RUNTIME_CONFIG)
      : null;

    const url = globalOverride.SUPABASE_URL
      || (runtimeStored && runtimeStored.url)
      || STATIC_PUBLIC_CONFIG.SUPABASE_URL
      || '';

    const anonKey = globalOverride.SUPABASE_ANON_KEY
      || (runtimeStored && runtimeStored.anonKey)
      || STATIC_PUBLIC_CONFIG.SUPABASE_ANON_KEY
      || '';

    const check = validatePublicConfig(url, anonKey);
    return {
      url: check.valid ? check.url : String(url || '').trim(),
      anonKey: check.valid ? check.anonKey : String(anonKey || '').trim(),
      configured: check.valid,
      source: globalOverride.SUPABASE_URL
        ? 'window'
        : (runtimeStored && runtimeStored.url ? 'localStorage' : (STATIC_PUBLIC_CONFIG.SUPABASE_URL ? 'static' : 'none')),
      errorReason: check.valid ? null : check.reason,
      errorMessage: check.valid ? null : check.message
    };
  }

  function isConfigured() {
    return getConfig().configured;
  }

  function setRuntimePublicConfig(url, anonKey) {
    const check = validatePublicConfig(url, anonKey);
    if (!check.valid) {
      return { ok: false, error_code: check.reason, message: check.message };
    }
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.RUNTIME_CONFIG, JSON.stringify({
          url: check.url,
          anonKey: check.anonKey,
          updatedAt: new Date().toISOString()
        }));
      }
      if (root.ArenaBitySupabase && typeof root.ArenaBitySupabase.resetClient === 'function') {
        root.ArenaBitySupabase.resetClient();
      }
      return { ok: true, url: check.url };
    } catch (err) {
      return { ok: false, error_code: 'STORAGE_ERROR', message: err.message || 'No se pudo guardar la configuración.' };
    }
  }

  function clearRuntimePublicConfig() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.RUNTIME_CONFIG);
      }
      if (root.ArenaBitySupabase && typeof root.ArenaBitySupabase.resetClient === 'function') {
        root.ArenaBitySupabase.resetClient();
      }
      return { ok: true };
    } catch (_) {
      return { ok: false };
    }
  }

  const api = {
    STORAGE_KEYS,
    GAME_META,
    MODE_META,
    DIFFICULTY_META,
    validatePublicConfig,
    getConfig,
    isConfigured,
    setRuntimePublicConfig,
    clearRuntimePublicConfig
  };

  root.ArenaBityConfig = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
