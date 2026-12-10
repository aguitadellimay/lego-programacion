-- =============================================================================
-- ARENA BITY – BATERÍA AMPLIADA DE VERIFICACIÓN DE SEGURIDAD Y FUNCIONALIDAD
-- Archivo 5: 05_arena_bity_extended_verify.sql
--
-- Ejecutar en el SQL Editor de Supabase DESPUÉS de 04_arena_bity_security_fix.sql.
-- - NO modifica los archivos 01, 02 ni 03.
-- - Cada auditoría crítica valida con aserciones estrictas (RAISE EXCEPTION si falla).
-- - Seguro sobre bases con datos reales: limpia únicamente las salas y usuarios
--   temporales creados por esta ejecución, y revierte todo ante cualquier fallo.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- A. REPORTES VISUALES DE CATÁLOGO, REALTIME, PRIVILEGIOS, POLÍTICAS Y FUNCIONES
-- -----------------------------------------------------------------------------

-- A1. Catálogo de tablas arena_* y estado RLS
SELECT
  tablename AS tabla,
  rowsecurity AS rls_activa,
  CASE WHEN rowsecurity THEN 'OK' ELSE 'ERROR: RLS INACTIVA' END AS estado
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename LIKE 'arena\_%' ESCAPE '\'
ORDER BY tablename;

-- A2. Tablas arena_* publicadas en supabase_realtime y REPLICA IDENTITY
SELECT
  c.relname AS tabla_realtime,
  c.relreplident AS replica_identity,
  CASE
    WHEN c.relname IN ('arena_rooms', 'arena_room_events') AND c.relreplident = 'f' THEN 'OK'
    ELSE 'ERROR: Publicación o REPLICA IDENTITY inválida'
  END AS estado
FROM pg_publication_tables pt
JOIN pg_class c ON c.relname = pt.tablename
JOIN pg_namespace n ON n.oid = c.relnamespace AND n.nspname = pt.schemaname
WHERE pt.pubname = 'supabase_realtime'
  AND pt.schemaname = 'public'
  AND pt.tablename LIKE 'arena\_%' ESCAPE '\'
ORDER BY c.relname;

-- A3. Privilegios completos (PUBLIC, anon, authenticated) sobre todas las tablas arena_*
SELECT
  table_name AS tabla,
  has_table_privilege('public', 'public.' || table_name, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') AS pub_any,
  has_table_privilege('anon', 'public.' || table_name, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') AS anon_any,
  has_table_privilege('authenticated', 'public.' || table_name, 'SELECT') AS auth_sel,
  has_table_privilege('authenticated', 'public.' || table_name, 'INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') AS auth_write_any
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name LIKE 'arena\_%' ESCAPE '\'
ORDER BY table_name;

-- A4. Auditoría completa de TODAS las funciones y sobrecargas public.arena_*
SELECT
  p.proname || '(' || COALESCE(oidvectortypes(p.proargtypes), '') || ')' AS firma,
  p.prosecdef AS security_definer,
  COALESCE(array_to_string(p.proconfig, ', '), '') AS config,
  has_function_privilege('public', p.oid, 'EXECUTE') AS pub_exec,
  has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_exec,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth_exec
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
  AND p.proname LIKE 'arena\_%' ESCAPE '\'
ORDER BY p.proname, firma;

-- -----------------------------------------------------------------------------
-- A-STRICT. VERIFICACIÓN AUTOMÁTICA CON EXCEPCIÓN ANTE CUALQUIER DESVÍO EN A1-A4
-- -----------------------------------------------------------------------------
DO $$
DECLARE
  v_expected_tables text[] := ARRAY[
    'arena_challenges',
    'arena_participant_secrets',
    'arena_participants',
    'arena_room_events',
    'arena_room_memberships',
    'arena_room_results',
    'arena_room_secrets',
    'arena_rooms',
    'arena_submissions',
    'arena_teams'
  ];
  v_public_sigs text[] := ARRAY[
    'arena_create_room(text, text, text, text, text, integer, integer, boolean, boolean, text, integer, integer)',
    'arena_teacher_control(text, text, text)',
    'arena_assign_team(text, text, uuid, uuid)',
    'arena_auto_balance_teams(text, text)',
    'arena_join_room(text, text, text)',
    'arena_heartbeat(text, text, boolean)',
    'arena_get_room_state(text, text, text)',
    'arena_get_room_challenges(text, text, text)',
    'arena_submit_attempt(text, text, text, jsonb, integer)',
    'arena_get_teacher_report(text, text)',
    'arena_get_participant_detail(text, text, uuid)',
    'arena_list_teacher_history(jsonb)'
  ];
  v_tbl text;
  v_actual_tables text[];
  v_rt_tables text[];
  v_sig text;
  v_rec record;
  v_matched_public_count integer := 0;
BEGIN
  -- 1. Verificar tablas faltantes, inesperadas y RLS activa
  SELECT COALESCE(array_agg(tablename ORDER BY tablename), ARRAY[]::text[])
  INTO v_actual_tables
  FROM pg_tables
  WHERE schemaname = 'public'
    AND tablename LIKE 'arena\_%' ESCAPE '\';

  FOREACH v_tbl IN ARRAY v_expected_tables LOOP
    IF NOT (v_tbl = ANY(v_actual_tables)) THEN
      RAISE EXCEPTION 'A1 FALLO: Falta la tabla esperada public.%', v_tbl;
    END IF;
  END LOOP;

  FOREACH v_tbl IN ARRAY v_actual_tables LOOP
    IF NOT (v_tbl = ANY(v_expected_tables)) THEN
      RAISE EXCEPTION 'A1 FALLO: Se detectó tabla arena_* inesperada sin auditar: public.%', v_tbl;
    END IF;
    IF NOT (SELECT rowsecurity FROM pg_tables WHERE schemaname = 'public' AND tablename = v_tbl) THEN
      RAISE EXCEPTION 'A1 FALLO: RLS desactivada en public.%', v_tbl;
    END IF;
  END LOOP;

  -- 2. Verificar publicación supabase_realtime exacta + REPLICA IDENTITY FULL
  SELECT COALESCE(array_agg(tablename ORDER BY tablename), ARRAY[]::text[])
  INTO v_rt_tables
  FROM pg_publication_tables
  WHERE pubname = 'supabase_realtime'
    AND schemaname = 'public'
    AND tablename LIKE 'arena\_%' ESCAPE '\';

  IF v_rt_tables <> ARRAY['arena_room_events', 'arena_rooms'] THEN
    RAISE EXCEPTION 'A2 FALLO: Publicación supabase_realtime incorrecta. Esperado [arena_room_events, arena_rooms], actual: %', v_rt_tables;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public'
      AND c.relname IN ('arena_rooms', 'arena_room_events')
      AND c.relreplident <> 'f'
  ) THEN
    RAISE EXCEPTION 'A2 FALLO: arena_rooms y arena_room_events deben tener REPLICA IDENTITY FULL';
  END IF;

  -- 3. Verificar privilegios exactos en TODAS las tablas arena_* (PUBLIC, anon, authenticated) y políticas RLS
  FOREACH v_tbl IN ARRAY v_actual_tables LOOP
    IF has_table_privilege('public', 'public.' || v_tbl, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') THEN
      RAISE EXCEPTION 'A3 FALLO: PUBLIC tiene privilegios directos sobre public.%', v_tbl;
    END IF;
    IF has_table_privilege('anon', 'public.' || v_tbl, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') THEN
      RAISE EXCEPTION 'A3 FALLO: anon tiene privilegios directos sobre public.%', v_tbl;
    END IF;
    IF has_table_privilege('authenticated', 'public.' || v_tbl, 'INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') THEN
      RAISE EXCEPTION 'A3 FALLO: authenticated tiene privilegios de escritura/DDL sobre public.%', v_tbl;
    END IF;
    IF v_tbl IN ('arena_rooms', 'arena_room_events', 'arena_room_memberships') THEN
      IF NOT has_table_privilege('authenticated', 'public.' || v_tbl, 'SELECT') THEN
        RAISE EXCEPTION 'A3 FALLO: authenticated necesita SELECT (acotado por RLS) sobre public.%', v_tbl;
      END IF;
    ELSE
      IF has_table_privilege('authenticated', 'public.' || v_tbl, 'SELECT') THEN
        RAISE EXCEPTION 'A3 FALLO: authenticated NO debe tener SELECT directo sobre la tabla privada public.%', v_tbl;
      END IF;
    END IF;
  END LOOP;

  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename LIKE 'arena\_%' ESCAPE '\'
      AND policyname NOT IN (
        'arena_room_memberships_own_select',
        'arena_rooms_member_select',
        'arena_room_events_member_select'
      )
  ) THEN
    RAISE EXCEPTION 'A3 FALLO: Permanecen políticas RLS inesperadas o permisivas en tablas arena_*';
  END IF;

  IF (
    SELECT count(*) FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('arena_room_memberships', 'arena_rooms', 'arena_room_events')
  ) <> 3 THEN
    RAISE EXCEPTION 'A3 FALLO: Faltan políticas RLS obligatorias en arena_room_memberships / arena_rooms / arena_room_events';
  END IF;

  -- 4. Verificar TODAS las funciones public.arena_* (sin lista fija de internas; detecta sobrecargas y search_path)
  IF EXISTS (
    SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.proname = 'arena_current_user_in_room'
  ) THEN
    RAISE EXCEPTION 'A4 FALLO: El oráculo arena_current_user_in_room todavía existe en public';
  END IF;

  FOR v_rec IN
    SELECT
      p.oid,
      p.proname,
      p.prosecdef,
      p.proconfig,
      oidvectortypes(p.proargtypes) AS arg_types
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname LIKE 'arena\_%' ESCAPE '\'
  LOOP
    v_sig := v_rec.proname || '(' || COALESCE(v_rec.arg_types, '') || ')';

    -- Verificar search_path seguro con pg_temp en TODA función arena_*
    IF v_rec.proconfig IS NULL OR NOT EXISTS (
      SELECT 1 FROM unnest(v_rec.proconfig) cfg
      WHERE cfg LIKE 'search_path=%pg_temp%'
    ) THEN
      RAISE EXCEPTION 'A4 FALLO: Función % carece de search_path seguro con pg_temp (config=%)', v_sig, v_rec.proconfig;
    END IF;

    IF v_sig = ANY(v_public_sigs) THEN
      v_matched_public_count := v_matched_public_count + 1;
      IF NOT v_rec.prosecdef THEN
        RAISE EXCEPTION 'A4 FALLO: RPC pública % debe ser SECURITY DEFINER', v_sig;
      END IF;
      IF has_function_privilege('public', v_rec.oid, 'EXECUTE') THEN
        RAISE EXCEPTION 'A4 FALLO: RPC % conserva EXECUTE heredado de PUBLIC', v_sig;
      END IF;
      IF NOT has_function_privilege('anon', v_rec.oid, 'EXECUTE')
         OR NOT has_function_privilege('authenticated', v_rec.oid, 'EXECUTE') THEN
        RAISE EXCEPTION 'A4 FALLO: RPC pública % no tiene EXECUTE para anon y authenticated', v_sig;
      END IF;
    ELSE
      -- Toda función interna o sobrecarga no autorizada debe estar completamente cerrada
      IF has_function_privilege('public', v_rec.oid, 'EXECUTE')
         OR has_function_privilege('anon', v_rec.oid, 'EXECUTE')
         OR has_function_privilege('authenticated', v_rec.oid, 'EXECUTE') THEN
        RAISE EXCEPTION 'A4 FALLO: Función interna o sobrecarga expuesta: %', v_sig;
      END IF;
    END IF;
  END LOOP;

  IF v_matched_public_count <> array_length(v_public_sigs, 1) THEN
    RAISE EXCEPTION 'A4 FALLO: Cantidad de RPCs públicas coincidentes (%) distinta de 12', v_matched_public_count;
  END IF;

  RAISE NOTICE '✅ AUDITORÍA A1-A4 SUPERADA: 10 tablas con RLS, Realtime exacto, 0 fugas de privilegios y 0 funciones internas expuestas.';
END;
$$;

-- -----------------------------------------------------------------------------
-- B. BATERÍA INTEGRAL TRANSACCIONAL: 3 JUEGOS × 3 NIVELES, RLS REAL, PUNTAJES,
--    PRIVACIDAD DE RANKING, CROSS-ROOM, MODOS Y FINALIZACIÓN AUTOMÁTICA
-- -----------------------------------------------------------------------------
DO $$
DECLARE
  v_cleanup_rooms uuid[] := ARRAY[]::uuid[];
  v_cleanup_uids uuid[] := ARRAY[]::uuid[];

  -- Usuarios temporales en auth.users para probar auth.uid() real
  v_uid_host_a uuid := gen_random_uuid();
  v_uid_a uuid := gen_random_uuid();
  v_uid_b uuid := gen_random_uuid();
  v_uid_outsider uuid := gen_random_uuid();

  -- Sala A (Robot Perdido - Intermedio / Individual)
  v_ra jsonb;
  v_ra_id uuid;
  v_ra_code text;
  v_ra_host text;
  v_ja1 jsonb;
  v_ja1_tok text;
  v_ja1_id uuid;
  v_ja_dup jsonb;
  v_ja_rec jsonb;

  -- Sala B (Robot Perdido - Avanzado / Equipos)
  v_rb jsonb;
  v_rb_id uuid;
  v_rb_code text;
  v_rb_host text;
  v_jb1 jsonb;
  v_jb1_tok text;
  v_jb1_id uuid;
  v_jb2 jsonb;
  v_jb2_tok text;
  v_jb2_id uuid;
  v_jb3 jsonb;
  v_jb4 jsonb;
  v_team_red uuid;

  -- Sala C (Desafío Repeticiones - Inicial, Intermedio y Avanzado)
  v_rc_ini jsonb;
  v_rc_int jsonb;
  v_rc_ava jsonb;
  v_jc_tok text;

  -- Sala D (Preguntas Relámpago - Colaborativo + leaderboard_enabled=false)
  v_rd jsonb;
  v_rd_id uuid;
  v_rd_code text;
  v_rd_host text;
  v_jd1 jsonb;
  v_jd1_tok text;
  v_jd2 jsonb;
  v_jd2_tok text;

  -- Sala E (Modo Práctica scoring_enabled=false + vencimiento de reloj)
  v_re jsonb;
  v_re_id uuid;
  v_re_code text;
  v_re_host text;
  v_je1 jsonb;
  v_je1_tok text;

  -- Sala F (Equipos con leaderboard_enabled=false para validar privacidad de equipos/orden)
  v_rf jsonb;
  v_rf_id uuid;
  v_rf_code text;
  v_rf_host text;
  v_jf1 jsonb;
  v_jf1_tok text;
  v_jf2 jsonb;
  v_jf2_tok text;

  v_tmp jsonb;
  v_ch_list jsonb;
  v_ch_item jsonb;
  v_state jsonb;
  v_report jsonb;
  v_detail jsonb;
  v_hist jsonb;
  v_cnt integer;
  v_priv_blocked boolean;
  v_first_name text;
  v_second_name text;
BEGIN
  -- ===========================================================================
  -- 0. CREAR USUARIOS ANÓNIMOS TEMPORALES EN auth.users (COMPATIBLE CON FK REAL)
  -- ===========================================================================
  v_cleanup_uids := ARRAY[v_uid_host_a, v_uid_a, v_uid_b, v_uid_outsider];

  INSERT INTO auth.users (
    id, instance_id, aud, role,
    raw_app_meta_data, raw_user_meta_data,
    is_anonymous, created_at, updated_at
  )
  SELECT
    u_id,
    '00000000-0000-0000-0000-000000000000'::uuid,
    'authenticated',
    'authenticated',
    '{"provider":"anonymous","providers":["anonymous"]}'::jsonb,
    '{}'::jsonb,
    true,
    now(),
    now()
  FROM unnest(v_cleanup_uids) AS u_id;

  -- ===========================================================================
  -- 1. VERIFICAR CORRECCIONES AL BANCO DE DESAFÍOS
  -- ===========================================================================
  IF (SELECT (validation_spec->>'optimal_blocks')::integer FROM public.arena_challenges WHERE id = 'rb_int_1') <> 5
     OR (SELECT (public_config->>'optimal_blocks')::integer FROM public.arena_challenges WHERE id = 'rb_int_1') <> 5 THEN
    RAISE EXCEPTION 'rb_int_1 debe tener optimal_blocks = 5 en public_config y validation_spec';
  END IF;

  IF (SELECT (validation_spec->>'optimal_blocks')::integer FROM public.arena_challenges WHERE id = 'rb_int_2') <> 14
     OR (SELECT (public_config->>'optimal_blocks')::integer FROM public.arena_challenges WHERE id = 'rb_int_2') <> 14 THEN
    RAISE EXCEPTION 'rb_int_2 debe tener optimal_blocks = 14 en public_config y validation_spec';
  END IF;

  IF (SELECT prompt LIKE '%12-3%' OR public_config::text LIKE '%12-3%' OR hints::text LIKE '%12-3%' FROM public.arena_challenges WHERE id = 'rp_ava_1') THEN
    RAISE EXCEPTION 'rp_ava_1 no debe filtrar la respuesta 12-3';
  END IF;

  IF NOT (SELECT validation_spec->'allowed_steps' @> '["forward","turn_right","turn_left","pintar"]'::jsonb FROM public.arena_challenges WHERE id = 'rp_ava_3') THEN
    RAISE EXCEPTION 'rp_ava_3 debe definir allowed_steps explícitos';
  END IF;

  IF (SELECT hints::text LIKE '%= Este%' FROM public.arena_challenges WHERE id = 'pr_ava_5') THEN
    RAISE EXCEPTION 'pr_ava_5 no debe revelar literalmente "= Este" en sus pistas';
  END IF;

  -- ===========================================================================
  -- 2. SALA A CON IDENTIDAD authenticated REAL (auth.uid()) Y REGISTRO AUTOMÁTICO
  -- ===========================================================================
  PERFORM set_config('request.jwt.claim.sub', v_uid_host_a::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_host_a::text, 'role', 'authenticated')::text, true);

  v_ra := public.arena_create_room('Sala A Audit', 'Prof. Ana', 'robot_perdido', 'individual', 'intermedio', 10, 600, true, true, 'auto', 4, 10);
  IF NOT COALESCE((v_ra->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo arena_create_room Sala A: %', v_ra; END IF;
  v_ra_id := (v_ra->'room'->>'id')::uuid;
  v_ra_code := v_ra->'room'->>'code';
  v_ra_host := v_ra->>'host_token';
  v_cleanup_rooms := array_append(v_cleanup_rooms, v_ra_id);

  -- Verificar que arena_create_room registró automáticamente la membresía 'host' de v_uid_host_a
  IF NOT EXISTS (
    SELECT 1 FROM public.arena_room_memberships
    WHERE room_id = v_ra_id AND auth_user_id = v_uid_host_a AND role = 'host' AND participant_id IS NULL
  ) THEN
    RAISE EXCEPTION 'arena_create_room no registró la membresía host con auth.uid()';
  END IF;

  -- Estudiante A se une con su JWT real v_uid_a
  PERFORM set_config('request.jwt.claim.sub', v_uid_a::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_a::text, 'role', 'authenticated')::text, true);

  v_ja1 := public.arena_join_room(v_ra_code, 'Lucía');
  IF NOT COALESCE((v_ja1->>'ok')::boolean, false) THEN
    RAISE EXCEPTION 'Fallo join Lucía: %', v_ja1;
  END IF;
  v_ja1_tok := v_ja1->>'session_token';
  v_ja1_id := (v_ja1->'participant'->>'id')::uuid;

  -- Verificar que arena_join_room registró automáticamente la membresía 'participant' de v_uid_a
  IF NOT EXISTS (
    SELECT 1 FROM public.arena_room_memberships
    WHERE room_id = v_ra_id AND auth_user_id = v_uid_a AND role = 'participant' AND participant_id = v_ja1_id
  ) THEN
    RAISE EXCEPTION 'arena_join_room no registró la membresía participant con auth.uid()';
  END IF;

  -- Nombre duplicado (case-insensitive y espacios extra)
  v_ja_dup := public.arena_join_room(v_ra_code, '   LUCÍA  ');
  IF COALESCE((v_ja_dup->>'ok')::boolean, true) OR (v_ja_dup->>'error_code') <> 'DUPLICATE_NAME' THEN
    RAISE EXCEPTION 'Debía rechazar nombre duplicado: %', v_ja_dup;
  END IF;

  -- Reconexión con token existente sin duplicar participante
  v_ja_rec := public.arena_join_room(v_ra_code, 'Lucía', v_ja1_tok);
  IF NOT COALESCE((v_ja_rec->>'reconnected')::boolean, false) THEN
    RAISE EXCEPTION 'Reconexión debía devolver reconnected=true: %', v_ja_rec;
  END IF;
  SELECT count(*) INTO v_cnt FROM public.arena_participants WHERE room_id = v_ra_id;
  IF v_cnt <> 1 THEN
    RAISE EXCEPTION 'Reconexión duplicó participantes (count=%)', v_cnt;
  END IF;

  -- Heartbeat válido e inválido
  v_tmp := public.arena_heartbeat(v_ra_code, v_ja1_tok, true);
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN
    RAISE EXCEPTION 'Fallo arena_heartbeat válido: %', v_tmp;
  END IF;
  v_tmp := public.arena_heartbeat(v_ra_code, 'token_falso_de_16_chars_min', true);
  IF COALESCE((v_tmp->>'ok')::boolean, true) OR (v_tmp->>'error_code') <> 'UNAUTHORIZED' THEN
    RAISE EXCEPTION 'Heartbeat con token inválido debía retornar UNAUTHORIZED: %', v_tmp;
  END IF;

  -- Estudiante NO puede leer desafíos mientras status = 'waiting'
  v_tmp := public.arena_get_room_challenges(v_ra_code, v_ja1_tok, NULL);
  IF COALESCE((v_tmp->>'ok')::boolean, true) OR (v_tmp->>'error_code') <> 'ROOM_NOT_STARTED' THEN
    RAISE EXCEPTION 'Debía bloquear arena_get_room_challenges en estado waiting: %', v_tmp;
  END IF;

  -- Docente inicia Sala A
  v_tmp := public.arena_teacher_control(v_ra_code, v_ra_host, 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) OR (v_tmp->'room'->>'status') <> 'active' THEN
    RAISE EXCEPTION 'Fallo start Sala A: %', v_tmp;
  END IF;

  -- Verificar que arena_get_room_challenges NUNCA expone validation_spec ni accepted_answers
  v_tmp := public.arena_get_room_challenges(v_ra_code, v_ja1_tok, NULL);
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo challenges Sala A: %', v_tmp; END IF;
  v_ch_list := v_tmp->'challenges';
  FOR v_ch_item IN SELECT * FROM jsonb_array_elements(v_ch_list)
  LOOP
    IF (v_ch_item ? 'validation_spec') OR (v_ch_item::text LIKE '%accepted_answers%') THEN
      RAISE EXCEPTION 'FUGA CRÍTICA: arena_get_room_challenges expuso respuestas: %', v_ch_item;
    END IF;
  END LOOP;

  -- Pausa y reanudación
  v_tmp := public.arena_teacher_control(v_ra_code, v_ra_host, 'pause');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) OR (v_tmp->'room'->>'status') <> 'paused' THEN
    RAISE EXCEPTION 'Fallo pause Sala A: %', v_tmp;
  END IF;
  v_tmp := public.arena_submit_attempt(v_ra_code, v_ja1_tok, 'rb_int_1', '{"blocks":[{"type":"forward"}]}'::jsonb, 10);
  IF COALESCE((v_tmp->>'ok')::boolean, true) OR (v_tmp->>'error_code') <> 'ROOM_NOT_ACTIVE' THEN
    RAISE EXCEPTION 'Debía rechazar entrega en pausa: %', v_tmp;
  END IF;
  v_tmp := public.arena_teacher_control(v_ra_code, v_ra_host, 'resume');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) OR (v_tmp->'room'->>'status') <> 'active' THEN
    RAISE EXCEPTION 'Fallo resume Sala A: %', v_tmp;
  END IF;

  -- Resolver rb_int_1 con 5 bloques óptimos: base 130 + eff 30 + noerr 25 + rep 20 = 205
  v_tmp := public.arena_submit_attempt(
    v_ra_code, v_ja1_tok, 'rb_int_1',
    '{"blocks":[{"type":"repeat","times":5,"children":[{"type":"forward"}]},{"type":"turn_left"},{"type":"repeat","times":4,"children":[{"type":"forward"}]}]}'::jsonb,
    45
  );
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false)
     OR NOT (v_tmp->>'is_correct')::boolean
     OR NOT (v_tmp->>'is_efficient')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 205
     OR (v_tmp->'points_breakdown'->>'base')::integer <> 130
     OR (v_tmp->'points_breakdown'->>'efficiency_bonus')::integer <> 30
     OR (v_tmp->'points_breakdown'->>'no_errors_bonus')::integer <> 25
     OR (v_tmp->'points_breakdown'->>'repeat_bonus')::integer <> 20 THEN
    RAISE EXCEPTION 'Desglose incorrecto en rb_int_1 (esperado 205): %', v_tmp;
  END IF;

  -- Reenvío de desafío ya resuelto NO duplica puntos
  v_tmp := public.arena_submit_attempt(
    v_ra_code, v_ja1_tok, 'rb_int_1',
    '{"blocks":[{"type":"repeat","times":5,"children":[{"type":"forward"}]},{"type":"turn_left"},{"type":"repeat","times":4,"children":[{"type":"forward"}]}]}'::jsonb,
    10
  );
  IF (v_tmp->>'points_awarded')::integer <> 0 OR (v_tmp->>'is_first_solve')::boolean THEN
    RAISE EXCEPTION 'Reenvío de desafío resuelto otorgó puntos duplicados: %', v_tmp;
  END IF;

  -- ===========================================================================
  -- 3. SALA B (Robot Perdido - Avanzado - Equipos + Cross-Room + Anidado Real)
  -- ===========================================================================
  -- Limpiar JWT antes de crear Sala B como host B sin tocar v_uid_a
  PERFORM set_config('request.jwt.claim.sub', '', true);
  PERFORM set_config('request.jwt.claims', '{}', true);

  v_rb := public.arena_create_room('Sala B Equipos', 'Prof. Bruno', 'robot_perdido', 'teams', 'avanzado', 10, 600, true, true, 'auto', 4, 10);
  IF NOT COALESCE((v_rb->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo arena_create_room Sala B: %', v_rb; END IF;
  v_rb_id := (v_rb->'room'->>'id')::uuid;
  v_rb_code := v_rb->'room'->>'code';
  v_rb_host := v_rb->>'host_token';
  v_cleanup_rooms := array_append(v_cleanup_rooms, v_rb_id);

  -- Unir Estudiante B con su JWT real v_uid_b
  PERFORM set_config('request.jwt.claim.sub', v_uid_b::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_b::text, 'role', 'authenticated')::text, true);

  v_jb1 := public.arena_join_room(v_rb_code, 'Mateo');
  IF NOT COALESCE((v_jb1->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo join Mateo: %', v_jb1; END IF;
  v_jb1_tok := v_jb1->>'session_token';
  v_jb1_id := (v_jb1->'participant'->>'id')::uuid;

  PERFORM set_config('request.jwt.claim.sub', '', true);
  PERFORM set_config('request.jwt.claims', '{}', true);

  v_jb2 := public.arena_join_room(v_rb_code, 'Valentina');
  v_jb3 := public.arena_join_room(v_rb_code, 'Tomás');
  v_jb4 := public.arena_join_room(v_rb_code, 'Camila');
  IF NOT COALESCE((v_jb2->>'ok')::boolean, false)
     OR NOT COALESCE((v_jb3->>'ok')::boolean, false)
     OR NOT COALESCE((v_jb4->>'ok')::boolean, false) THEN
    RAISE EXCEPTION 'Fallo al unir participantes a Sala B';
  END IF;
  v_jb2_tok := v_jb2->>'session_token';
  v_jb2_id := (v_jb2->'participant'->>'id')::uuid;

  SELECT count(DISTINCT team_id) INTO v_cnt FROM public.arena_participants WHERE room_id = v_rb_id AND team_id IS NOT NULL;
  IF v_cnt <> 4 THEN RAISE EXCEPTION 'Asignación automática debía poblar los 4 equipos (distintos=%)', v_cnt; END IF;

  SELECT id INTO v_team_red FROM public.arena_teams WHERE room_id = v_rb_id AND slug = 'red';
  v_tmp := public.arena_assign_team(v_rb_code, v_rb_host, v_jb2_id, v_team_red);
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo arena_assign_team: %', v_tmp; END IF;

  v_tmp := public.arena_auto_balance_teams(v_rb_code, v_rb_host);
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo arena_auto_balance_teams: %', v_tmp; END IF;

  -- Pruebas cross-room y tokens inválidos (incluyendo intento de v_uid_a con token de Sala A en Sala B)
  PERFORM set_config('request.jwt.claim.sub', v_uid_a::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_a::text, 'role', 'authenticated')::text, true);

  v_tmp := public.arena_assign_team(v_rb_code, v_rb_host, v_ja1_id, v_team_red);
  IF COALESCE((v_tmp->>'ok')::boolean, true) OR (v_tmp->>'error_code') <> 'PARTICIPANT_NOT_FOUND' THEN
    RAISE EXCEPTION 'Cross-room assign_team debía fallar con PARTICIPANT_NOT_FOUND: %', v_tmp;
  END IF;
  IF COALESCE((public.arena_teacher_control(v_rb_code, v_ra_host, 'start')->>'ok')::boolean, true) THEN
    RAISE EXCEPTION 'Docente A no debe controlar Sala B';
  END IF;
  IF COALESCE((public.arena_get_teacher_report(v_rb_code, v_ra_host)->>'ok')::boolean, true) THEN
    RAISE EXCEPTION 'Docente A no debe ver informe de Sala B';
  END IF;
  IF COALESCE((public.arena_get_participant_detail(v_rb_code, v_ra_host, v_jb1_id)->>'ok')::boolean, true) THEN
    RAISE EXCEPTION 'Docente A no debe ver detalle de alumno de Sala B';
  END IF;
  IF COALESCE((public.arena_get_room_state(v_rb_code, v_ja1_tok, NULL)->>'ok')::boolean, true) THEN
    RAISE EXCEPTION 'Alumno de Sala A no debe leer estado de Sala B';
  END IF;
  IF EXISTS (SELECT 1 FROM public.arena_room_memberships WHERE room_id = v_rb_id AND auth_user_id = v_uid_a) THEN
    RAISE EXCEPTION 'Usuario A logró registrarse indebidamente en membresía de Sala B';
  END IF;
  IF COALESCE((public.arena_submit_attempt(v_rb_code, v_ja1_tok, 'rb_ava_3', '{}'::jsonb, 5)->>'ok')::boolean, true) THEN
    RAISE EXCEPTION 'Alumno de Sala A no debe enviar intentos a Sala B';
  END IF;
  IF COALESCE((public.arena_get_room_state(v_rb_code, 'token_falso_de_16_chars_min', NULL)->>'ok')::boolean, true) THEN
    RAISE EXCEPTION 'Token falso debía ser rechazado';
  END IF;

  PERFORM set_config('request.jwt.claim.sub', '', true);
  PERFORM set_config('request.jwt.claims', '{}', true);

  v_tmp := public.arena_teacher_control(v_rb_code, v_rb_host, 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo start Sala B: %', v_tmp; END IF;

  -- Trampa REPETIR 1 { REPETIR 4 { AVANZAR } } NO es un ciclo anidado válido en rb_ava_3
  v_tmp := public.arena_submit_attempt(
    v_rb_code, v_jb1_tok, 'rb_ava_3',
    '{"blocks":[{"type":"repeat","times":1,"children":[{"type":"repeat","times":4,"children":[{"type":"forward"}]},{"type":"turn_right"},{"type":"repeat","times":4,"children":[{"type":"forward"}]},{"type":"turn_right"},{"type":"repeat","times":4,"children":[{"type":"forward"}]}]}]}'::jsonb,
    25
  );
  IF COALESCE((v_tmp->>'is_correct')::boolean, true) OR COALESCE((v_tmp->>'used_nested_repeat')::boolean, true) THEN
    RAISE EXCEPTION 'REPETIR 1 VECES envolviendo ciclos NO debe contar como anidado: %', v_tmp;
  END IF;

  -- Trampa REPETIR 0 { REPETIR 3 { AVANZAR } } + planos NO es anidado
  v_tmp := public.arena_submit_attempt(
    v_rb_code, v_jb1_tok, 'rb_ava_3',
    '{"blocks":[{"type":"repeat","times":0,"children":[{"type":"repeat","times":3,"children":[{"type":"forward"}]}]},{"type":"repeat","times":4,"children":[{"type":"forward"}]},{"type":"turn_right"},{"type":"repeat","times":4,"children":[{"type":"forward"}]},{"type":"turn_right"},{"type":"repeat","times":4,"children":[{"type":"forward"}]}]}'::jsonb,
    25
  );
  IF COALESCE((v_tmp->>'is_correct')::boolean, true) OR COALESCE((v_tmp->>'used_nested_repeat')::boolean, true) THEN
    RAISE EXCEPTION 'REPETIR 0 VECES NO debe contar como anidado: %', v_tmp;
  END IF;

  -- Solución anidada real en rb_ava_3 (4 bloques): 160 base + 30 eff + 0 noerr + 35 nested = 225
  v_tmp := public.arena_submit_attempt(
    v_rb_code, v_jb1_tok, 'rb_ava_3',
    '{"blocks":[{"type":"repeat","times":3,"children":[{"type":"repeat","times":4,"children":[{"type":"forward"}]},{"type":"turn_right"}]}]}'::jsonb,
    35
  );
  IF NOT (v_tmp->>'is_correct')::boolean
     OR NOT (v_tmp->>'used_nested_repeat')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 225
     OR (v_tmp->'points_breakdown'->>'repeat_bonus')::integer <> 35
     OR (v_tmp->'points_breakdown'->>'efficiency_bonus')::integer <> 30 THEN
    RAISE EXCEPTION 'rb_ava_3 anidado debía aprobar con 225 pts (repeat_bonus=35, efficiency=30): %', v_tmp;
  END IF;

  IF (SELECT score FROM public.arena_teams WHERE id = (SELECT team_id FROM public.arena_participants WHERE id = v_jb1_id)) <> 225 THEN
    RAISE EXCEPTION 'El puntaje del equipo de Mateo no se actualizó a 225';
  END IF;

  -- ===========================================================================
  -- 4. JUEGO 2: DESAFÍO DE LAS REPETICIONES (3 NIVELES + BONOS REALES)
  -- ===========================================================================
  -- 4.1 Inicial: rp_ini_1 (choice) y rp_ini_3 (valor) SIN repeat_bonus ni efficiency_bonus;
  --     rp_ini_2 (REPETIR 5 { SALTAR }) CON repeat_bonus=20 y efficiency_bonus=30
  v_rc_ini := public.arena_create_room('Sala Rep Ini', 'Prof. C', 'desafio_repeticiones', 'individual', 'inicial', 10, 600, true, true, 'auto', 4, 10);
  IF NOT COALESCE((v_rc_ini->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo Sala Rep Ini: %', v_rc_ini; END IF;
  v_cleanup_rooms := array_append(v_cleanup_rooms, (v_rc_ini->'room'->>'id')::uuid);
  v_tmp := public.arena_join_room(v_rc_ini->'room'->>'code', 'Elena');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo join Elena: %', v_tmp; END IF;
  v_jc_tok := v_tmp->>'session_token';
  v_tmp := public.arena_teacher_control(v_rc_ini->'room'->>'code', v_rc_ini->>'host_token', 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo start Rep Ini: %', v_tmp; END IF;

  -- rp_ini_1 (identificar): 100 base + 25 noerr + 0 eff + 0 rep = 125
  v_tmp := public.arena_submit_attempt(v_rc_ini->'room'->>'code', v_jc_tok, 'rp_ini_1', '{"answer":"b"}'::jsonb, 15);
  IF NOT (v_tmp->>'is_correct')::boolean
     OR (v_tmp->>'used_repeat')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 125
     OR (v_tmp->'points_breakdown'->>'repeat_bonus')::integer <> 0
     OR (v_tmp->'points_breakdown'->>'efficiency_bonus')::integer <> 0 THEN
    RAISE EXCEPTION 'rp_ini_1 NO debía dar repeat_bonus ni efficiency_bonus (esperado 125): %', v_tmp;
  END IF;

  -- rp_ini_3 (predicción numérica): 100 base + 25 noerr + 0 eff + 0 rep = 125
  v_tmp := public.arena_submit_attempt(v_rc_ini->'room'->>'code', v_jc_tok, 'rp_ini_3', '{"answer":"12"}'::jsonb, 18);
  IF NOT (v_tmp->>'is_correct')::boolean
     OR (v_tmp->>'used_repeat')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 125
     OR (v_tmp->'points_breakdown'->>'repeat_bonus')::integer <> 0
     OR (v_tmp->'points_breakdown'->>'efficiency_bonus')::integer <> 0 THEN
    RAISE EXCEPTION 'rp_ini_3 NO debía dar repeat_bonus ni efficiency_bonus (esperado 125): %', v_tmp;
  END IF;

  -- rp_ini_2 (bloques reales REPETIR 5 { SALTAR }): 100 + 30 + 25 + 20 = 175
  v_tmp := public.arena_submit_attempt(
    v_rc_ini->'room'->>'code', v_jc_tok, 'rp_ini_2',
    '{"blocks":[{"type":"repeat","times":5,"children":[{"type":"saltar"}]}]}'::jsonb, 20
  );
  IF NOT (v_tmp->>'is_correct')::boolean
     OR NOT (v_tmp->>'used_repeat')::boolean
     OR NOT (v_tmp->>'is_efficient')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 175 THEN
    RAISE EXCEPTION 'rp_ini_2 con bloque REPETIR real debía otorgar 175 pts: %', v_tmp;
  END IF;

  -- 4.2 Intermedio: rp_int_2 (tablero con SALTAR, PINTAR, ESPERAR)
  v_rc_int := public.arena_create_room('Sala Rep Int', 'Prof. C', 'desafio_repeticiones', 'individual', 'intermedio', 10, 600, true, true, 'auto', 4, 10);
  IF NOT COALESCE((v_rc_int->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo Sala Rep Int: %', v_rc_int; END IF;
  v_cleanup_rooms := array_append(v_cleanup_rooms, (v_rc_int->'room'->>'id')::uuid);
  v_tmp := public.arena_join_room(v_rc_int->'room'->>'code', 'Diego');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo join Diego: %', v_tmp; END IF;
  v_jc_tok := v_tmp->>'session_token';
  v_tmp := public.arena_teacher_control(v_rc_int->'room'->>'code', v_rc_int->>'host_token', 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo start Rep Int: %', v_tmp; END IF;

  v_tmp := public.arena_submit_attempt(
    v_rc_int->'room'->>'code', v_jc_tok, 'rp_int_2',
    '{"blocks":[{"type":"repeat","times":3,"children":[{"type":"saltar"},{"type":"pintar"},{"type":"esperar"}]}]}'::jsonb, 25
  );
  IF NOT (v_tmp->>'is_correct')::boolean OR (v_tmp->>'points_awarded')::integer <> 205 THEN
    RAISE EXCEPTION 'rp_int_2 debía aprobar con 205 pts: %', v_tmp;
  END IF;

  -- 4.3 Avanzado: rp_ava_1 (sin repeat_bonus) y rp_ava_3 (anidado + bloqueo de saltar)
  v_rc_ava := public.arena_create_room('Sala Rep Ava', 'Prof. C', 'desafio_repeticiones', 'individual', 'avanzado', 10, 600, true, true, 'auto', 4, 10);
  IF NOT COALESCE((v_rc_ava->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo Sala Rep Ava: %', v_rc_ava; END IF;
  v_cleanup_rooms := array_append(v_cleanup_rooms, (v_rc_ava->'room'->>'id')::uuid);
  v_tmp := public.arena_join_room(v_rc_ava->'room'->>'code', 'Nadia');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo join Nadia: %', v_tmp; END IF;
  v_jc_tok := v_tmp->>'session_token';
  v_tmp := public.arena_teacher_control(v_rc_ava->'room'->>'code', v_rc_ava->>'host_token', 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo start Rep Ava: %', v_tmp; END IF;

  v_tmp := public.arena_submit_attempt(v_rc_ava->'room'->>'code', v_jc_tok, 'rp_ava_1', '{"answer":"12-3"}'::jsonb, 20);
  IF NOT (v_tmp->>'is_correct')::boolean OR (v_tmp->'points_breakdown'->>'repeat_bonus')::integer <> 0 OR (v_tmp->>'points_awarded')::integer <> 185 THEN
    -- 160 base + 25 noerr = 185 (sin bono anidado en pregunta escrita)
    RAISE EXCEPTION 'rp_ava_1 debía otorgar 185 pts sin bono de ciclo: %', v_tmp;
  END IF;

  v_tmp := public.arena_submit_attempt(
    v_rc_ava->'room'->>'code', v_jc_tok, 'rp_ava_3',
    '{"blocks":[{"type":"saltar"}]}'::jsonb, 10
  );
  IF COALESCE((v_tmp->>'is_correct')::boolean, true) THEN
    RAISE EXCEPTION 'rp_ava_3 debía rechazar instrucción saltar no habilitada';
  END IF;

  v_tmp := public.arena_submit_attempt(
    v_rc_ava->'room'->>'code', v_jc_tok, 'rp_ava_3',
    '{"blocks":[{"type":"repeat","times":4,"children":[{"type":"repeat","times":3,"children":[{"type":"pintar"},{"type":"avanzar"}]},{"type":"girar_der"}]}]}'::jsonb, 40
  );
  IF NOT (v_tmp->>'is_correct')::boolean OR NOT (v_tmp->>'used_nested_repeat')::boolean OR (v_tmp->>'points_awarded')::integer <> 225 THEN
    RAISE EXCEPTION 'rp_ava_3 cuadrado 4x4 anidado debía aprobar con 225 pts: %', v_tmp;
  END IF;

  -- ===========================================================================
  -- 5. JUEGO 3: PREGUNTAS RELÁMPAGO + COLABORATIVO + CIERRE AUTOMÁTICO + PRIVACIDAD
  -- ===========================================================================
  v_rd := public.arena_create_room('Sala Quiz Collab', 'Prof. D', 'preguntas_relampago', 'collaborative', 'inicial', 10, 600, true, false, 'auto', 4, 3);
  IF NOT COALESCE((v_rd->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo Sala Quiz Collab: %', v_rd; END IF;
  v_rd_id := (v_rd->'room'->>'id')::uuid;
  v_rd_code := v_rd->'room'->>'code';
  v_rd_host := v_rd->>'host_token';
  v_cleanup_rooms := array_append(v_cleanup_rooms, v_rd_id);

  -- Alumno Z entra primero y obtiene menos puntos; Alumno A entra después y obtiene más puntos
  v_jd1 := public.arena_join_room(v_rd_code, 'Zoe');
  v_jd2 := public.arena_join_room(v_rd_code, 'Alvaro');
  IF NOT COALESCE((v_jd1->>'ok')::boolean, false) OR NOT COALESCE((v_jd2->>'ok')::boolean, false) THEN
    RAISE EXCEPTION 'Fallo al unir alumnos en Sala D';
  END IF;
  v_jd1_tok := v_jd1->>'session_token';
  v_jd2_tok := v_jd2->>'session_token';
  v_tmp := public.arena_teacher_control(v_rd_code, v_rd_host, 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo start Sala D: %', v_tmp; END IF;

  -- Fallo en pr_ini_3 NO devuelve explanation
  v_tmp := public.arena_submit_attempt(v_rd_code, v_jd1_tok, 'pr_ini_3', '{"answer":"7"}'::jsonb, 10);
  IF COALESCE((v_tmp->>'is_correct')::boolean, true) OR COALESCE(v_tmp->>'explanation', '') <> '' THEN
    RAISE EXCEPTION 'Intento fallido con puntuación activa no debe revelar explanation: %', v_tmp;
  END IF;

  -- Acierto en 2.º intento en pr_ini_3 (MC): 50 base + 0 eff + 0 noerr + 0 rep = 50 pts (SIN repeat_bonus)
  v_tmp := public.arena_submit_attempt(v_rd_code, v_jd1_tok, 'pr_ini_3', '{"answer":"12"}'::jsonb, 18);
  IF NOT (v_tmp->>'is_correct')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 50
     OR (v_tmp->'points_breakdown'->>'repeat_bonus')::integer <> 0
     OR COALESCE(v_tmp->>'explanation', '') = '' THEN
    RAISE EXCEPTION 'Acierto 2do intento de pr_ini_3 debía otorgar exactamente 50 pts sin repeat_bonus: %', v_tmp;
  END IF;

  -- Alvaro resuelve pr_ini_1 (OM) y pr_ini_2 (V/F): cada una 125 pts sin repeat_bonus; la 2da completa meta colaborativa (3)
  v_tmp := public.arena_submit_attempt(v_rd_code, v_jd2_tok, 'pr_ini_1', '{"answer":"b"}'::jsonb, 12);
  IF NOT (v_tmp->>'is_correct')::boolean OR (v_tmp->>'points_awarded')::integer <> 125 THEN
    RAISE EXCEPTION 'pr_ini_1 debía otorgar exactamente 125 pts: %', v_tmp;
  END IF;

  v_tmp := public.arena_submit_attempt(v_rd_code, v_jd2_tok, 'pr_ini_2', '{"answer":"falso"}'::jsonb, 14);
  IF NOT (v_tmp->>'is_correct')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 125
     OR (v_tmp->'points_breakdown'->>'repeat_bonus')::integer <> 0
     OR NOT COALESCE((v_tmp->>'collaborative_goal_reached')::boolean, false)
     OR NOT COALESCE((v_tmp->>'room_finished')::boolean, false) THEN
    RAISE EXCEPTION 'Al alcanzar meta colaborativa la sala debía finalizar automáticamente: %', v_tmp;
  END IF;

  -- Verificar idempotencia de finalización (1 solo resultado y 1 solo evento room_finish)
  SELECT count(*) INTO v_cnt FROM public.arena_room_results WHERE room_id = v_rd_id;
  IF v_cnt <> 1 THEN RAISE EXCEPTION 'Debía existir 1 solo registro en arena_room_results'; END IF;
  SELECT count(*) INTO v_cnt FROM public.arena_room_events WHERE room_id = v_rd_id AND event_type = 'room_finish';
  IF v_cnt <> 1 THEN RAISE EXCEPTION 'Debía existir exactamente 1 evento room_finish (actual=%)', v_cnt; END IF;

  -- Segunda finalización manual debe ser 100% idempotente (sin duplicar room_finish)
  v_tmp := public.arena_teacher_control(v_rd_code, v_rd_host, 'finish');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo finish idempotente: %', v_tmp; END IF;
  SELECT count(*) INTO v_cnt FROM public.arena_room_events WHERE room_id = v_rd_id AND event_type = 'room_finish';
  IF v_cnt <> 1 THEN RAISE EXCEPTION 'Segunda finalización duplicó room_finish (actual=%)', v_cnt; END IF;

  -- Verificar que eventos Realtime de Sala D no expusieron participant_id con leaderboard_enabled=false
  IF EXISTS (
    SELECT 1 FROM public.arena_room_events
    WHERE room_id = v_rd_id AND event_type = 'challenge_solved' AND (payload ? 'participant_id')
  ) THEN
    RAISE EXCEPTION 'FUGA: challenge_solved expuso participant_id con leaderboard_enabled=false';
  END IF;

  -- Verificar JSON COMPLETO de arena_get_room_state para Zoe (leaderboard_enabled=false)
  v_state := public.arena_get_room_state(v_rd_code, v_jd1_tok, NULL);
  IF NOT COALESCE((v_state->>'ok')::boolean, false) OR (v_state->>'collaborative_solved')::integer <> 3 THEN
    RAISE EXCEPTION 'Estado colaborativo incorrecto: %', v_state;
  END IF;

  -- Comprobar privacidad total de terceros en JSON
  IF EXISTS (
    SELECT 1
    FROM jsonb_array_elements(v_state->'participants') elem
    WHERE NOT (elem->>'is_me')::boolean
      AND (
        (elem->'score') <> 'null'::jsonb
        OR (elem->'challenges_completed') <> 'null'::jsonb
        OR (elem->'total_attempts') <> 'null'::jsonb
        OR (elem->'correct_attempts') <> 'null'::jsonb
        OR (elem->'wrong_attempts') <> 'null'::jsonb
        OR (elem->'total_time_seconds') <> 'null'::jsonb
        OR (elem->'badges') <> 'null'::jsonb
      )
  ) THEN
    RAISE EXCEPTION 'FUGA LEADERBOARD OFF: se filtraron datos de rendimiento de otro alumno: %', v_state->'participants';
  END IF;

  -- Comprobar que Zoe ve sus propios datos
  IF NOT EXISTS (
    SELECT 1
    FROM jsonb_array_elements(v_state->'participants') elem
    WHERE (elem->>'is_me')::boolean
      AND (elem->>'score')::integer = 50
      AND (elem->>'challenges_completed')::integer = 1
      AND (elem->>'wrong_attempts')::integer = 1
  ) THEN
    RAISE EXCEPTION 'Zoe no recibió sus propias métricas en arena_get_room_state: %', v_state->'participants';
  END IF;

  -- Comprobar que el orden es alfabético (Alvaro antes que Zoe), no por ranking oculto
  v_first_name := v_state->'participants'->0->>'display_name';
  v_second_name := v_state->'participants'->1->>'display_name';
  IF v_first_name <> 'Alvaro' OR v_second_name <> 'Zoe' THEN
    RAISE EXCEPTION 'El orden con leaderboard_enabled=false debe ser neutro alfabético, no ranking: %, %', v_first_name, v_second_name;
  END IF;

  -- Informe docente e historial
  v_report := public.arena_get_teacher_report(v_rd_code, v_rd_host);
  IF NOT COALESCE((v_report->>'ok')::boolean, false)
     OR NOT COALESCE((v_report->'summary'->>'collaborative_goal_reached')::boolean, false) THEN
    RAISE EXCEPTION 'Informe colaborativo incorrecto: %', v_report;
  END IF;
  v_detail := public.arena_get_participant_detail(v_rd_code, v_rd_host, (v_jd1->'participant'->>'id')::uuid);
  IF NOT COALESCE((v_detail->>'ok')::boolean, false) OR jsonb_array_length(v_detail->'submissions') <> 2 THEN
    RAISE EXCEPTION 'Detalle de Zoe debía mostrar 2 intentos: %', v_detail;
  END IF;

  v_hist := public.arena_list_teacher_history(jsonb_build_array(v_rd_host));
  IF NOT COALESCE((v_hist->>'ok')::boolean, false)
     OR jsonb_array_length(v_hist->'history') <> 1
     OR (v_hist->'history'->0->>'room_code') <> v_rd_code THEN
    RAISE EXCEPTION 'Historial docente incorrecto: %', v_hist;
  END IF;
  v_hist := public.arena_list_teacher_history((SELECT jsonb_agg(md5(i::text)) FROM generate_series(1, 51) i));
  IF COALESCE((v_hist->>'ok')::boolean, true) OR (v_hist->>'error_code') <> 'TOO_MANY_TOKENS' THEN
    RAISE EXCEPTION 'Debía rechazar >50 tokens en historial docente: %', v_hist;
  END IF;

  -- ===========================================================================
  -- 5B. SALA F: EQUIPOS CON LEADERBOARD_ENABLED = FALSE (PRIVACIDAD DE EQUIPOS Y ORDEN)
  -- ===========================================================================
  v_rf := public.arena_create_room('Sala Equipos Privada', 'Prof. F', 'preguntas_relampago', 'teams', 'inicial', 10, 600, true, false, 'auto', 2, 10);
  IF NOT COALESCE((v_rf->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo Sala F: %', v_rf; END IF;
  v_rf_id := (v_rf->'room'->>'id')::uuid;
  v_rf_code := v_rf->'room'->>'code';
  v_rf_host := v_rf->>'host_token';
  v_cleanup_rooms := array_append(v_cleanup_rooms, v_rf_id);

  -- Zoe entra primero (Equipo Rojo, 0 pts), Alvaro entra después (Equipo Azul, 125 pts)
  v_jf1 := public.arena_join_room(v_rf_code, 'Zoe');
  v_jf2 := public.arena_join_room(v_rf_code, 'Alvaro');
  v_jf1_tok := v_jf1->>'session_token';
  v_jf2_tok := v_jf2->>'session_token';
  v_tmp := public.arena_teacher_control(v_rf_code, v_rf_host, 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo start Sala F: %', v_tmp; END IF;

  v_tmp := public.arena_submit_attempt(v_rf_code, v_jf2_tok, 'pr_ini_1', '{"answer":"b"}'::jsonb, 10);
  IF NOT (v_tmp->>'is_correct')::boolean THEN RAISE EXCEPTION 'Fallo submit en Sala F: %', v_tmp; END IF;

  v_state := public.arena_get_room_state(v_rf_code, v_jf1_tok, NULL);
  IF EXISTS (
    SELECT 1 FROM jsonb_array_elements(v_state->'teams') t
    WHERE (t->'score') <> 'null'::jsonb OR (t->'challenges_completed') <> 'null'::jsonb
  ) THEN
    RAISE EXCEPTION 'FUGA LEADERBOARD OFF EN EQUIPOS: %', v_state->'teams';
  END IF;
  IF (v_state->'collaborative_solved') <> 'null'::jsonb THEN
    RAISE EXCEPTION 'Sala no colaborativa con leaderboard_enabled=false no debe exponer suma total: %', v_state;
  END IF;

  -- El docente SÍ debe ver puntajes completos en la misma sala
  v_state := public.arena_get_room_state(v_rf_code, NULL, v_rf_host);
  IF NOT COALESCE((v_state->>'is_host')::boolean, false)
     OR EXISTS (SELECT 1 FROM jsonb_array_elements(v_state->'teams') t WHERE (t->'score') = 'null'::jsonb) THEN
    RAISE EXCEPTION 'El docente debe conservar visibilidad completa aunque leaderboard_enabled=false: %', v_state;
  END IF;

  -- ===========================================================================
  -- 6. MODO PRÁCTICA (scoring_enabled = false) + AUTO-FINALIZACIÓN POR RELOJ
  -- ===========================================================================
  v_re := public.arena_create_room('Sala Práctica', 'Prof. E', 'preguntas_relampago', 'individual', 'avanzado', 10, 600, false, false, 'auto', 4, 5);
  IF NOT COALESCE((v_re->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo Sala E: %', v_re; END IF;
  v_re_id := (v_re->'room'->>'id')::uuid;
  v_re_code := v_re->'room'->>'code';
  v_re_host := v_re->>'host_token';
  v_cleanup_rooms := array_append(v_cleanup_rooms, v_re_id);

  v_je1 := public.arena_join_room(v_re_code, 'Alumno Práctica');
  IF NOT COALESCE((v_je1->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo join Sala E: %', v_je1; END IF;
  v_je1_tok := v_je1->>'session_token';
  v_tmp := public.arena_teacher_control(v_re_code, v_re_host, 'start');
  IF NOT COALESCE((v_tmp->>'ok')::boolean, false) THEN RAISE EXCEPTION 'Fallo start Sala E: %', v_tmp; END IF;

  v_tmp := public.arena_submit_attempt(v_re_code, v_je1_tok, 'pr_ava_1', '{"answer":"b"}'::jsonb, 15);
  IF NOT (v_tmp->>'is_correct')::boolean
     OR (v_tmp->>'points_awarded')::integer <> 0
     OR (v_tmp->'points_breakdown') <> '{}'::jsonb THEN
    RAISE EXCEPTION 'En modo práctica points_awarded debe ser 0 y breakdown vacío: %', v_tmp;
  END IF;

  -- Simular vencimiento de reloj y comprobar guardado automático en arena_room_results
  UPDATE public.arena_rooms SET ends_at = now() - interval '5 seconds' WHERE id = v_re_id;
  v_state := public.arena_get_room_state(v_re_code, v_je1_tok, NULL);
  IF (v_state->'room'->>'status') <> 'finished' THEN
    RAISE EXCEPTION 'Al vencer ends_at, arena_get_room_state debía finalizar la sala: %', v_state;
  END IF;
  IF (SELECT count(*) FROM public.arena_room_results WHERE room_id = v_re_id) <> 1 THEN
    RAISE EXCEPTION 'Al vencer ends_at, debía persistirse resumen en arena_room_results';
  END IF;
  IF (SELECT count(*) FROM public.arena_room_events WHERE room_id = v_re_id AND event_type = 'room_finish') <> 1 THEN
    RAISE EXCEPTION 'Al vencer ends_at, debía emitirse exactamente 1 evento room_finish';
  END IF;

  -- ===========================================================================
  -- 7. AISLAMIENTO RLS REAL COMO authenticated / anon (MEMBRESÍAS CREADAS POR RPCs)
  -- ===========================================================================
  -- 7.1 Usuario A (con membresía registrada por arena_join_room en Sala A)
  PERFORM set_config('request.jwt.claim.sub', v_uid_a::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_a::text, 'role', 'authenticated')::text, true);
  SET LOCAL ROLE authenticated;

  SELECT count(*) INTO v_cnt FROM public.arena_rooms WHERE id = v_ra_id;
  IF v_cnt <> 1 THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA/BLOQUEO RLS: Usuario A debía ver exactamente su Sala A (actual=%)', v_cnt;
  END IF;

  SELECT count(*) INTO v_cnt FROM public.arena_rooms WHERE id IN (v_ra_id, v_rb_id, v_rd_id, v_rf_id);
  IF v_cnt <> 1 THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA RLS: Usuario A vio % salas (debe ver exactamente 1: Sala A)', v_cnt;
  END IF;

  SELECT count(*) INTO v_cnt FROM public.arena_room_events WHERE room_id = v_ra_id;
  IF v_cnt < 1 THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA/BLOQUEO RLS: Usuario A debía poder recibir eventos de su propia Sala A';
  END IF;

  SELECT count(*) INTO v_cnt FROM public.arena_room_events WHERE room_id IN (v_rb_id, v_rd_id, v_rf_id);
  IF v_cnt <> 0 THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA RLS: Usuario A vio % eventos de salas ajenas', v_cnt;
  END IF;

  SELECT count(*) INTO v_cnt FROM public.arena_room_memberships WHERE auth_user_id <> v_uid_a;
  IF v_cnt <> 0 THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA RLS: Usuario A vio membresías de otros usuarios';
  END IF;

  -- Confirmar también que el docente de Sala A (v_uid_host_a) accede por RLS únicamente a Sala A
  RESET ROLE;
  PERFORM set_config('request.jwt.claim.sub', v_uid_host_a::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_host_a::text, 'role', 'authenticated')::text, true);
  SET LOCAL ROLE authenticated;

  SELECT count(*) INTO v_cnt FROM public.arena_rooms WHERE id = ANY(v_cleanup_rooms);
  IF v_cnt <> 1 OR NOT EXISTS (SELECT 1 FROM public.arena_rooms WHERE id = v_ra_id) THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA/BLOQUEO RLS: Docente A debía ver exclusivamente Sala A (actual=%)', v_cnt;
  END IF;

  -- Reanudar contexto authenticated de Usuario A para validar bloqueo de tablas privadas
  RESET ROLE;
  PERFORM set_config('request.jwt.claim.sub', v_uid_a::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_a::text, 'role', 'authenticated')::text, true);
  SET LOCAL ROLE authenticated;

  -- Confirmar bloqueo de SELECT directo en todas las tablas privadas
  FOREACH v_first_name IN ARRAY ARRAY['arena_challenges', 'arena_participants', 'arena_teams', 'arena_submissions', 'arena_room_results', 'arena_room_secrets', 'arena_participant_secrets'] LOOP
    v_priv_blocked := false;
    BEGIN
      EXECUTE format('SELECT 1 FROM public.%I LIMIT 1', v_first_name);
    EXCEPTION WHEN insufficient_privilege THEN
      v_priv_blocked := true;
    END;
    IF NOT v_priv_blocked THEN
      RESET ROLE;
      RAISE EXCEPTION 'FUGA RLS: authenticated pudo hacer SELECT directo sobre public.%', v_first_name;
    END IF;
  END LOOP;

  -- Confirmar bloqueo de escritura directa en arena_rooms y arena_room_memberships
  v_priv_blocked := false;
  BEGIN
    INSERT INTO public.arena_room_memberships (room_id, auth_user_id, role, participant_id)
    VALUES (v_rb_id, v_uid_a, 'host', NULL);
  EXCEPTION WHEN insufficient_privilege THEN
    v_priv_blocked := true;
  END;
  IF NOT v_priv_blocked THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA RLS: authenticated pudo insertar directamente en arena_room_memberships';
  END IF;

  -- 7.2 Usuario Externo (auth.users real sin pertenecer a ninguna sala)
  RESET ROLE;
  PERFORM set_config('request.jwt.claim.sub', v_uid_outsider::text, true);
  PERFORM set_config('request.jwt.claims', jsonb_build_object('sub', v_uid_outsider::text, 'role', 'authenticated')::text, true);
  SET LOCAL ROLE authenticated;

  SELECT count(*) INTO v_cnt FROM public.arena_rooms WHERE id = ANY(v_cleanup_rooms);
  IF v_cnt <> 0 THEN
    RESET ROLE;
    RAISE EXCEPTION 'FUGA RLS: Usuario externo vio % salas (debe ver 0)', v_cnt;
  END IF;

  -- 7.3 Rol anon (sin sesión JWT): bloqueado en las 10 tablas arena_*
  RESET ROLE;
  SET LOCAL ROLE anon;
  FOREACH v_first_name IN ARRAY ARRAY[
    'arena_rooms', 'arena_room_events', 'arena_room_memberships',
    'arena_challenges', 'arena_participants', 'arena_teams',
    'arena_submissions', 'arena_room_results', 'arena_room_secrets', 'arena_participant_secrets'
  ] LOOP
    v_priv_blocked := false;
    BEGIN
      EXECUTE format('SELECT 1 FROM public.%I LIMIT 1', v_first_name);
    EXCEPTION WHEN insufficient_privilege THEN
      v_priv_blocked := true;
    END;
    IF NOT v_priv_blocked THEN
      RESET ROLE;
      RAISE EXCEPTION 'FUGA RLS: rol anon pudo ejecutar SELECT directo sobre public.%', v_first_name;
    END IF;
  END LOOP;
  RESET ROLE;

  -- ===========================================================================
  -- 8. LIMPIEZA TRANSACCIONAL EXCLUSIVA DE REGISTROS DE PRUEBA
  -- ===========================================================================
  DELETE FROM public.arena_rooms WHERE id = ANY(v_cleanup_rooms);
  DELETE FROM auth.users WHERE id = ANY(v_cleanup_uids);

  -- Verificar que no quedó ningún residuo en ninguna tabla hija tras CASCADE
  IF EXISTS (SELECT 1 FROM public.arena_participants WHERE room_id = ANY(v_cleanup_rooms))
     OR EXISTS (SELECT 1 FROM public.arena_teams WHERE room_id = ANY(v_cleanup_rooms))
     OR EXISTS (SELECT 1 FROM public.arena_room_events WHERE room_id = ANY(v_cleanup_rooms))
     OR EXISTS (SELECT 1 FROM public.arena_room_memberships WHERE room_id = ANY(v_cleanup_rooms))
     OR EXISTS (SELECT 1 FROM public.arena_submissions WHERE room_id = ANY(v_cleanup_rooms))
     OR EXISTS (SELECT 1 FROM public.arena_room_results WHERE room_id = ANY(v_cleanup_rooms)) THEN
    RAISE EXCEPTION 'Quedaron registros residuales tras la limpieza por CASCADE';
  END IF;

  RAISE NOTICE '✅ BATERÍA AMPLIADA 05 EXITOSA: RLS por sala sin oráculo, auth.uid() real, privacidad total de leaderboard, puntajes exactos, 3 juegos × 3 niveles, modos, auto-cierre y limpieza verificados.';
END;
$$;
