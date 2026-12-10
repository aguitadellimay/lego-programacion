-- =============================================================================
-- ARENA BITY – MIGRACIÓN CORRECTIVA DE SEGURIDAD, RLS REALTIME Y BANCO
-- Archivo 4: 04_arena_bity_security_fix.sql
--
-- IMPORTANTE:
-- - Script independiente e idempotente sobre una base que ya ejecutó 01, 02 y 03.
-- - NO modifica ni requiere volver a ejecutar 01, 02 ni 03.
-- - Requisito en Supabase Dashboard para el frontend multijugador:
--     Authentication -> Providers -> Anonymous Sign-Ins = ENABLED
-- - Nota operativa sobre el temporizador: PostgreSQL no ejecuta tareas por simple
--   paso del tiempo sin peticiones entrantes; la auto-finalización por vencimiento
--   (ends_at) se garantiza en servidor ante cualquier solicitud (polling,
--   heartbeat, entrega o consulta docente).
-- =============================================================================

-- =============================================================================
-- 1. INTEGRIDAD REFERENCIAL Y TABLA DE MEMBRESÍAS DE SALA (auth.uid())
-- Permite aislar la lectura por sala vía RLS + Supabase Realtime sin pedir
-- cuentas ni contraseñas a los estudiantes (Supabase Anonymous Sign-Ins) y sin
-- exponer ninguna función auxiliar SECURITY DEFINER como oráculo a los clientes.
-- =============================================================================

-- Garantizar restricción compuesta (room_id, id) en arena_participants para FK estricta por sala
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'public.arena_participants'::regclass
      AND conname = 'uq_arena_participants_room_id_id'
  ) THEN
    ALTER TABLE public.arena_participants
      ADD CONSTRAINT uq_arena_participants_room_id_id UNIQUE (room_id, id);
  END IF;
END;
$$;

CREATE TABLE IF NOT EXISTS public.arena_room_memberships (
  room_id uuid NOT NULL REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  auth_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('host', 'participant')),
  participant_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (room_id, auth_user_id),
  CONSTRAINT fk_arena_memberships_room_participant
    FOREIGN KEY (room_id, participant_id)
    REFERENCES public.arena_participants(room_id, id)
    ON DELETE CASCADE,
  CONSTRAINT chk_arena_memberships_role_participant
    CHECK (
      (role = 'host' AND participant_id IS NULL)
      OR (role = 'participant' AND participant_id IS NOT NULL)
    )
);

-- Asegurar restricciones incluso si la tabla existía previamente
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.arena_room_memberships'::regclass
      AND conname = 'fk_arena_memberships_auth_user'
  ) AND NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.arena_room_memberships'::regclass
      AND contype = 'f'
      AND confrelid = 'auth.users'::regclass
  ) THEN
    ALTER TABLE public.arena_room_memberships
      ADD CONSTRAINT fk_arena_memberships_auth_user
      FOREIGN KEY (auth_user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.arena_room_memberships'::regclass
      AND conname = 'fk_arena_memberships_room_participant'
  ) THEN
    ALTER TABLE public.arena_room_memberships
      ADD CONSTRAINT fk_arena_memberships_room_participant
      FOREIGN KEY (room_id, participant_id)
      REFERENCES public.arena_participants(room_id, id)
      ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.arena_room_memberships'::regclass
      AND conname = 'chk_arena_memberships_role_participant'
  ) THEN
    ALTER TABLE public.arena_room_memberships
      ADD CONSTRAINT chk_arena_memberships_role_participant
      CHECK (
        (role = 'host' AND participant_id IS NULL)
        OR (role = 'participant' AND participant_id IS NOT NULL)
      );
  END IF;
END;
$$;

CREATE INDEX IF NOT EXISTS idx_arena_room_memberships_user
  ON public.arena_room_memberships (auth_user_id, room_id);

-- =============================================================================
-- 2. RESTRICCIÓN ESTRICTA DE RLS, ELIMINACIÓN DEL ORÁCULO Y REALTIME POR SALA
-- =============================================================================

-- 2.1 Eliminar políticas permisivas de 01 y políticas previas dependientes de función
DROP POLICY IF EXISTS arena_rooms_realtime_select ON public.arena_rooms;
DROP POLICY IF EXISTS arena_teams_realtime_select ON public.arena_teams;
DROP POLICY IF EXISTS arena_participants_realtime_select ON public.arena_participants;
DROP POLICY IF EXISTS arena_room_events_realtime_select ON public.arena_room_events;
DROP POLICY IF EXISTS arena_rooms_member_select ON public.arena_rooms;
DROP POLICY IF EXISTS arena_room_events_member_select ON public.arena_room_events;
DROP POLICY IF EXISTS arena_room_memberships_own_select ON public.arena_room_memberships;

-- Eliminar la función arena_current_user_in_room(uuid) para suprimir cualquier
-- superficie de oráculo RPC en PostgREST. Las políticas RLS usan EXISTS directo
-- evaluado con el propio auth.uid() del invocador sobre sus propias filas.
DROP FUNCTION IF EXISTS public.arena_current_user_in_room(uuid);

-- 2.2 Activar RLS en todas las tablas arena_*
ALTER TABLE public.arena_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_room_secrets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_participant_secrets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_room_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_room_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_room_memberships ENABLE ROW LEVEL SECURITY;

-- 2.3 Revocar TODOS los privilegios directos a PUBLIC, anon y authenticated en las 10 tablas
REVOKE ALL ON TABLE
  public.arena_rooms,
  public.arena_room_secrets,
  public.arena_teams,
  public.arena_participants,
  public.arena_participant_secrets,
  public.arena_challenges,
  public.arena_submissions,
  public.arena_room_results,
  public.arena_room_events,
  public.arena_room_memberships
FROM PUBLIC, anon, authenticated;

-- Conceder SELECT únicamente a authenticated (incluyendo Anonymous Sign-Ins JWT)
-- sobre arena_room_memberships (solo filas propias), arena_rooms y arena_room_events.
-- Las tablas arena_participants, arena_teams, arena_challenges, arena_submissions,
-- arena_room_results y *_secrets permanecen 100% inaccesibles por consulta directa.
GRANT SELECT ON
  public.arena_room_memberships,
  public.arena_rooms,
  public.arena_room_events
TO authenticated;

-- 2.4 Políticas RLS restrictivas por sala (sin oráculo RPC)
CREATE POLICY arena_room_memberships_own_select
  ON public.arena_room_memberships
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() IS NOT NULL
    AND auth_user_id = auth.uid()
  );

CREATE POLICY arena_rooms_member_select
  ON public.arena_rooms
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.arena_room_memberships m
      WHERE m.room_id = arena_rooms.id
        AND m.auth_user_id = auth.uid()
    )
  );

CREATE POLICY arena_room_events_member_select
  ON public.arena_room_events
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.arena_room_memberships m
      WHERE m.room_id = arena_room_events.room_id
        AND m.auth_user_id = auth.uid()
    )
  );

-- 2.5 Publicación supabase_realtime: mantener exclusivamente arena_rooms y arena_room_events
ALTER TABLE public.arena_rooms REPLICA IDENTITY FULL;
ALTER TABLE public.arena_room_events REPLICA IDENTITY FULL;

DO $$
DECLARE
  v_tbl text;
BEGIN
  FOREACH v_tbl IN ARRAY ARRAY['arena_participants', 'arena_teams']
  LOOP
    IF EXISTS (
      SELECT 1
      FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime'
        AND schemaname = 'public'
        AND tablename = v_tbl
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime DROP TABLE public.%I', v_tbl);
    END IF;
  END LOOP;

  FOREACH v_tbl IN ARRAY ARRAY['arena_rooms', 'arena_room_events']
  LOOP
    IF NOT EXISTS (
      SELECT 1
      FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime'
        AND schemaname = 'public'
        AND tablename = v_tbl
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', v_tbl);
    END IF;
  END LOOP;
END;
$$;

-- =============================================================================
-- 3. ENDURECIMIENTO DE search_path Y FUNCIONES AUXILIARES INTERNAS
-- =============================================================================

CREATE OR REPLACE FUNCTION public.arena_set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.arena_normalize_name(p_name text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public, pg_temp
AS $$
  SELECT lower(regexp_replace(trim(COALESCE(p_name, '')), '\s+', ' ', 'g'));
$$;

CREATE OR REPLACE FUNCTION public.arena_sha256(p_text text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public, extensions, pg_temp
AS $$
  SELECT encode(digest(convert_to(COALESCE(p_text, ''), 'UTF8'), 'sha256'), 'hex');
$$;

-- Alinear search_path (+ pg_temp) en funciones heredadas de 01
ALTER FUNCTION public.arena_generate_room_code(text) SET search_path = public, extensions, pg_temp;
ALTER FUNCTION public.arena_verify_host(text, text) SET search_path = public, extensions, pg_temp;
ALTER FUNCTION public.arena_verify_participant(text, text) SET search_path = public, extensions, pg_temp;
ALTER FUNCTION public.arena_build_room_summary(uuid) SET search_path = public, pg_temp;

-- Helper interno: vincula la sesión JWT anónima actual (auth.uid() real en auth.users)
CREATE OR REPLACE FUNCTION public.arena_register_membership_internal(
  p_room_id uuid,
  p_role text,
  p_participant_id uuid DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL OR p_room_id IS NULL THEN
    RETURN;
  END IF;

  IF p_role NOT IN ('host', 'participant') THEN
    RAISE EXCEPTION 'Rol de membresía inválido: %', p_role;
  END IF;

  IF p_role = 'host' AND p_participant_id IS NOT NULL THEN
    RAISE EXCEPTION 'Una membresía host no debe asociar participant_id';
  END IF;

  IF p_role = 'participant' AND p_participant_id IS NULL THEN
    RAISE EXCEPTION 'Una membresía participant requiere participant_id';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM auth.users u WHERE u.id = v_uid) THEN
    RAISE EXCEPTION 'La identidad JWT actual no corresponde a un usuario válido de Supabase Auth';
  END IF;

  INSERT INTO public.arena_room_memberships (room_id, auth_user_id, role, participant_id, updated_at)
  VALUES (p_room_id, v_uid, p_role, p_participant_id, now())
  ON CONFLICT (room_id, auth_user_id) DO UPDATE SET
    role = CASE
      WHEN public.arena_room_memberships.role = 'host' THEN 'host'
      ELSE EXCLUDED.role
    END,
    participant_id = CASE
      WHEN public.arena_room_memberships.role = 'host' THEN NULL
      WHEN EXCLUDED.role = 'host' THEN NULL
      ELSE EXCLUDED.participant_id
    END,
    updated_at = now();
END;
$$;

-- Helper interno idempotente y seguro ante concurrencia para finalizar una sala
CREATE OR REPLACE FUNCTION public.arena_finalize_room_internal(p_room_id uuid)
RETURNS public.arena_rooms
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room public.arena_rooms%ROWTYPE;
  v_prev_status text;
  v_summary jsonb;
  v_results_exists boolean := false;
BEGIN
  SELECT status INTO v_prev_status
  FROM public.arena_rooms
  WHERE id = p_room_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Sala inexistente al finalizar: %', p_room_id;
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM public.arena_room_results WHERE room_id = p_room_id
  ) INTO v_results_exists;

  -- Idempotencia total: si ya estaba finalizada y con resumen guardado, no reescribe ni duplica eventos
  IF v_prev_status = 'finished' AND v_results_exists THEN
    SELECT * INTO v_room FROM public.arena_rooms WHERE id = p_room_id;
    RETURN v_room;
  END IF;

  UPDATE public.arena_rooms
  SET status = 'finished',
      paused_at = NULL,
      finished_at = COALESCE(finished_at, now())
  WHERE id = p_room_id
  RETURNING * INTO v_room;

  v_summary := public.arena_build_room_summary(p_room_id);

  INSERT INTO public.arena_room_results (
    room_id, room_code, title, game_type, mode, difficulty,
    total_participants, completed_all_count, total_challenges_solved,
    total_correct_attempts, total_wrong_attempts, collaborative_goal_reached,
    summary_json, finalized_at
  )
  VALUES (
    v_room.id, v_room.code, v_room.title, v_room.game_type, v_room.mode, v_room.difficulty,
    (v_summary->>'total_participants')::integer,
    (v_summary->>'completed_all_count')::integer,
    (v_summary->>'total_challenges_solved')::integer,
    (v_summary->>'total_correct_attempts')::integer,
    (v_summary->>'total_wrong_attempts')::integer,
    CASE WHEN v_summary->'collaborative_goal_reached' = 'null'::jsonb THEN NULL ELSE (v_summary->>'collaborative_goal_reached')::boolean END,
    v_summary,
    COALESCE(v_room.finished_at, now())
  )
  ON CONFLICT (room_id) DO NOTHING;

  IF v_prev_status IS DISTINCT FROM 'finished' THEN
    INSERT INTO public.arena_room_events (room_id, event_type, payload)
    VALUES (
      v_room.id,
      'room_finish',
      jsonb_build_object(
        'status', 'finished',
        'finished_at', v_room.finished_at,
        'collaborative_goal_reached', CASE WHEN v_summary->'collaborative_goal_reached' = 'null'::jsonb THEN NULL ELSE (v_summary->>'collaborative_goal_reached')::boolean END
      )
    );
  END IF;

  RETURN v_room;
END;
$$;

-- =============================================================================
-- 4. CORRECCIÓN DE EXPANSOR DE BLOQUES Y EVALUADORES SERVER-SIDE
-- =============================================================================

-- 4.1 arena_expand_blocks:
--   - Evita que REPETIR 1 VECES o REPETIR 0 VECES simule repetición o anidamiento.
--   - Solo cuenta repetición real cuando times >= 2 con cuerpo no vacío, y anidamiento
--     cuando un ciclo real (times >= 2) envuelve a otro ciclo real (used_repeat = true).
CREATE OR REPLACE FUNCTION public.arena_expand_blocks(
  p_blocks jsonb,
  p_depth integer DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public, pg_temp
AS $$
DECLARE
  v_item jsonb;
  v_type text;
  v_times integer;
  v_children jsonb;
  v_sub jsonb;
  v_steps jsonb := '[]'::jsonb;
  v_blocks_count integer := 0;
  v_used_repeat boolean := false;
  v_used_nested boolean := false;
  v_sub_has_steps boolean := false;
  v_i integer;
BEGIN
  IF p_blocks IS NULL OR jsonb_typeof(p_blocks) <> 'array' THEN
    RETURN jsonb_build_object(
      'ok', false, 'error', 'El programa debe ser una lista de bloques.',
      'steps', '[]'::jsonb, 'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false
    );
  END IF;

  IF p_depth > 3 THEN
    RETURN jsonb_build_object(
      'ok', false, 'error', 'Demasiados niveles de repeticiones anidadas (máximo 3).',
      'steps', '[]'::jsonb, 'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false
    );
  END IF;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_blocks)
  LOOP
    IF jsonb_typeof(v_item) <> 'object' THEN
      RETURN jsonb_build_object(
        'ok', false, 'error', 'Cada bloque del programa debe tener un formato válido.',
        'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', false, 'used_nested_repeat', false
      );
    END IF;

    v_type := lower(trim(COALESCE(v_item->>'type', '')));
    v_blocks_count := v_blocks_count + 1;

    IF v_type = 'repeat' THEN
      BEGIN
        v_times := COALESCE((v_item->>'times')::integer, 0);
      EXCEPTION WHEN OTHERS THEN
        RETURN jsonb_build_object(
          'ok', false, 'error', 'La cantidad del bloque REPETIR debe ser un número entero.',
          'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', false, 'used_nested_repeat', false
        );
      END;

      IF v_times < 0 OR v_times > 25 THEN
        RETURN jsonb_build_object(
          'ok', false, 'error', 'El número de repeticiones debe estar entre 0 y 25.',
          'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', false, 'used_nested_repeat', false
        );
      END IF;

      v_children := COALESCE(v_item->'children', '[]'::jsonb);
      IF v_times > 0 AND (jsonb_typeof(v_children) <> 'array' OR jsonb_array_length(v_children) = 0) THEN
        RETURN jsonb_build_object(
          'ok', false, 'error', 'Hay un bloque REPETIR sin instrucciones adentro.',
          'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', false, 'used_nested_repeat', false
        );
      END IF;

      IF jsonb_typeof(v_children) = 'array' AND jsonb_array_length(v_children) > 0 THEN
        v_sub := public.arena_expand_blocks(v_children, p_depth + 1);
        IF NOT COALESCE((v_sub->>'ok')::boolean, false) THEN
          RETURN v_sub;
        END IF;
      ELSE
        v_sub := jsonb_build_object('ok', true, 'steps', '[]'::jsonb, 'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false);
      END IF;

      v_blocks_count := v_blocks_count + COALESCE((v_sub->>'blocks_used')::integer, 0);
      v_sub_has_steps := (jsonb_array_length(v_sub->'steps') > 0);

      IF v_times >= 2 AND v_sub_has_steps THEN
        v_used_repeat := true;
        IF COALESCE((v_sub->>'used_repeat')::boolean, false)
           OR COALESCE((v_sub->>'used_nested_repeat')::boolean, false) THEN
          v_used_nested := true;
        END IF;
      ELSIF v_times = 1 AND v_sub_has_steps THEN
        -- Un ciclo de 1 sola vuelta no cuenta como repetición ni convierte en anidado un ciclo interior
        IF COALESCE((v_sub->>'used_repeat')::boolean, false) THEN
          v_used_repeat := true;
        END IF;
        IF COALESCE((v_sub->>'used_nested_repeat')::boolean, false) THEN
          v_used_nested := true;
        END IF;
      END IF;

      IF v_times > 0 AND v_sub_has_steps THEN
        FOR v_i IN 1..v_times LOOP
          v_steps := v_steps || (v_sub->'steps');
          IF jsonb_array_length(v_steps) > 250 THEN
            RETURN jsonb_build_object(
              'ok', false, 'error', 'El programa supera el límite de 250 pasos ejecutados. Revisá tus repeticiones.',
              'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested
            );
          END IF;
        END LOOP;
      END IF;
    ELSIF v_type IN ('forward', 'avanzar', 'turn_right', 'girar_der', 'girar', 'turn_left', 'girar_izq', 'saltar', 'jump', 'pintar', 'paint', 'esperar', 'wait') THEN
      v_steps := v_steps || jsonb_build_array(
        CASE v_type
          WHEN 'avanzar' THEN 'forward'
          WHEN 'girar_der' THEN 'turn_right'
          WHEN 'girar' THEN 'turn_right'
          WHEN 'girar_izq' THEN 'turn_left'
          WHEN 'jump' THEN 'saltar'
          WHEN 'paint' THEN 'pintar'
          WHEN 'wait' THEN 'esperar'
          ELSE v_type
        END
      );
      IF jsonb_array_length(v_steps) > 250 THEN
        RETURN jsonb_build_object(
          'ok', false, 'error', 'El programa supera el límite de 250 pasos ejecutados.',
          'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested
        );
      END IF;
    ELSE
      RETURN jsonb_build_object(
        'ok', false, 'error', format('Instrucción no reconocida: %s', v_type),
        'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', false, 'used_nested_repeat', false
      );
    END IF;
  END LOOP;

  RETURN jsonb_build_object(
    'ok', true,
    'steps', v_steps,
    'blocks_used', v_blocks_count,
    'used_repeat', v_used_repeat,
    'used_nested_repeat', v_used_nested
  );
END;
$$;

-- 4.2 Evaluador de JUEGO 1: EL ROBOT PERDIDO
CREATE OR REPLACE FUNCTION public.arena_eval_robot_program(
  p_spec jsonb,
  p_payload jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public, pg_temp
AS $$
DECLARE
  v_exp jsonb;
  v_steps jsonb;
  v_step text;
  v_cols integer := (p_spec->>'cols')::integer;
  v_rows integer := (p_spec->>'rows')::integer;
  v_x integer := (p_spec->'start'->>'x')::integer;
  v_y integer := (p_spec->'start'->>'y')::integer;
  v_dir text := upper(COALESCE(p_spec->'start'->>'dir', 'E'));
  v_goal_x integer := (p_spec->'goal'->>'x')::integer;
  v_goal_y integer := (p_spec->'goal'->>'y')::integer;
  v_obstacles jsonb := COALESCE(p_spec->'obstacles', '[]'::jsonb);
  v_require_repeat boolean := COALESCE((p_spec->>'require_repeat')::boolean, false);
  v_require_nested boolean := COALESCE((p_spec->>'require_nested_repeat')::boolean, false);
  v_has_optimal boolean := (p_spec ? 'optimal_blocks');
  v_optimal integer := COALESCE((p_spec->>'optimal_blocks')::integer, 0);
  v_nx integer;
  v_ny integer;
  v_step_idx integer := 0;
  v_obs jsonb;
  v_hit_obs boolean;
  v_blocks_used integer;
  v_used_repeat boolean;
  v_used_nested boolean;
BEGIN
  v_exp := public.arena_expand_blocks(p_payload->'blocks', 0);
  IF NOT COALESCE((v_exp->>'ok')::boolean, false) THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', COALESCE(v_exp->>'error', 'Revisá la estructura de tus bloques.'),
      'blocks_used', COALESCE((v_exp->>'blocks_used')::integer, 0),
      'used_repeat', false,
      'used_nested_repeat', false,
      'is_efficient', false
    );
  END IF;

  v_steps := v_exp->'steps';
  v_blocks_used := (v_exp->>'blocks_used')::integer;
  v_used_repeat := (v_exp->>'used_repeat')::boolean;
  v_used_nested := (v_exp->>'used_nested_repeat')::boolean;

  IF jsonb_array_length(v_steps) = 0 THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', 'Tu algoritmo no ejecutó ningún movimiento. Agregá instrucciones o aumentá el número del bloque REPETIR.',
      'blocks_used', v_blocks_used,
      'used_repeat', v_used_repeat,
      'used_nested_repeat', v_used_nested,
      'is_efficient', false
    );
  END IF;

  FOR v_step IN SELECT jsonb_array_elements_text(v_steps)
  LOOP
    v_step_idx := v_step_idx + 1;
    IF v_step = 'turn_right' THEN
      v_dir := CASE v_dir WHEN 'N' THEN 'E' WHEN 'E' THEN 'S' WHEN 'S' THEN 'W' ELSE 'N' END;
    ELSIF v_step = 'turn_left' THEN
      v_dir := CASE v_dir WHEN 'N' THEN 'W' WHEN 'W' THEN 'S' WHEN 'S' THEN 'E' ELSE 'N' END;
    ELSIF v_step = 'forward' THEN
      v_nx := v_x + CASE v_dir WHEN 'E' THEN 1 WHEN 'W' THEN -1 ELSE 0 END;
      v_ny := v_y + CASE v_dir WHEN 'S' THEN 1 WHEN 'N' THEN -1 ELSE 0 END;

      IF v_nx < 0 OR v_nx >= v_cols OR v_ny < 0 OR v_ny >= v_rows THEN
        RETURN jsonb_build_object(
          'is_correct', false,
          'feedback', format('En el paso %s, Bity intentó salir fuera del tablero (desde %s,%s mirando al %s). Revisá los giros y la cantidad de avances.', v_step_idx, v_x, v_y, v_dir),
          'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
        );
      END IF;

      v_hit_obs := false;
      FOR v_obs IN SELECT * FROM jsonb_array_elements(v_obstacles)
      LOOP
        IF (v_obs->>0)::integer = v_nx AND (v_obs->>1)::integer = v_ny THEN
          v_hit_obs := true;
          EXIT;
        END IF;
      END LOOP;

      IF v_hit_obs THEN
        RETURN jsonb_build_object(
          'is_correct', false,
          'feedback', format('En el paso %s, Bity chocó contra un obstáculo en (%s,%s). Probá girar antes de avanzar.', v_step_idx, v_nx, v_ny),
          'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
        );
      END IF;

      v_x := v_nx;
      v_y := v_ny;
    ELSE
      RETURN jsonb_build_object(
        'is_correct', false,
        'feedback', format('La instrucción "%s" no está habilitada en El Robot Perdido.', v_step),
        'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
      );
    END IF;
  END LOOP;

  IF v_x <> v_goal_x OR v_y <> v_goal_y THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', format('Bity terminó en (%s,%s), pero el objetivo está en (%s,%s). Te falta ajustar el recorrido final.', v_x, v_y, v_goal_x, v_goal_y),
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  IF v_require_nested AND NOT v_used_nested THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', '¡Llegaste al objetivo, pero este desafío avanzado requiere usar una repetición dentro de otra (REPETIR anidado)!',
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  IF v_require_repeat AND NOT v_used_repeat THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', '¡Llegaste a la meta, pero debés resolverlo utilizando el bloque REPETIR para optimizar las instrucciones repetidas!',
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  RETURN jsonb_build_object(
    'is_correct', true,
    'feedback', '¡Excelente algoritmo! Bity llegó al objetivo respetando todas las reglas del desafío.',
    'blocks_used', v_blocks_used,
    'used_repeat', v_used_repeat,
    'used_nested_repeat', v_used_nested,
    'is_efficient', (v_has_optimal AND v_blocks_used <= v_optimal)
  );
END;
$$;

-- 4.3 Evaluador de JUEGO 2: EL DESAFÍO DE LAS REPETICIONES
-- CORREGIDO: En modo choice_or_value SIEMPRE devuelve used_repeat = false,
-- used_nested_repeat = false e is_efficient = false (no hubo uso de bloques).
CREATE OR REPLACE FUNCTION public.arena_eval_repeat_challenge(
  p_spec jsonb,
  p_payload jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public, pg_temp
AS $$
DECLARE
  v_eval_mode text := lower(COALESCE(p_spec->>'eval_mode', 'sequence'));
  v_answer text;
  v_expected text;
  v_exp jsonb;
  v_steps jsonb;
  v_expected_steps jsonb;
  v_blocks_used integer := 0;
  v_used_repeat boolean := false;
  v_used_nested boolean := false;
  v_require_repeat boolean := COALESCE((p_spec->>'require_repeat')::boolean, true);
  v_require_nested boolean := COALESCE((p_spec->>'require_nested_repeat')::boolean, false);
  v_max_blocks integer := COALESCE((p_spec->>'max_blocks')::integer, 999);
  v_has_optimal boolean := (p_spec ? 'optimal_blocks');
  v_optimal integer := COALESCE((p_spec->>'optimal_blocks')::integer, 0);
  v_allowed_steps text[];
  v_cols integer;
  v_rows integer;
  v_x integer;
  v_y integer;
  v_dir text;
  v_nx integer;
  v_ny integer;
  v_step text;
  v_step_idx integer := 0;
  v_painted text[] := ARRAY[]::text[];
  v_target_paint text[];
  v_cell_key text;
  v_obs jsonb;
  v_hit_obs boolean;
  v_jumps integer := 0;
  v_waits integer := 0;
  v_min_jumps integer := COALESCE((p_spec->>'min_jumps')::integer, 0);
  v_min_waits integer := COALESCE((p_spec->>'min_waits')::integer, 0);
  v_req_goal boolean := COALESCE((p_spec->>'require_goal')::boolean, false);
  v_goal_x integer;
  v_goal_y integer;
  v_missing_paint integer := 0;
  v_extra_paint integer := 0;
  v_k text;
BEGIN
  -- MODO A: Identificación / Predicción -> SIN bonos de repetición ni eficiencia de bloques
  IF v_eval_mode = 'choice_or_value' THEN
    v_answer := lower(regexp_replace(trim(COALESCE(p_payload->>'answer', '')), '\s+', ' ', 'g'));
    IF v_answer = '' THEN
      RETURN jsonb_build_object(
        'is_correct', false,
        'feedback', 'Seleccioná o escribí una respuesta antes de enviar.',
        'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false
      );
    END IF;

    FOR v_expected IN
      SELECT lower(regexp_replace(trim(val), '\s+', ' ', 'g'))
      FROM jsonb_array_elements_text(COALESCE(p_spec->'accepted_answers', '[]'::jsonb)) AS val
    LOOP
      IF v_answer = v_expected THEN
        RETURN jsonb_build_object(
          'is_correct', true,
          'feedback', COALESCE(p_spec->>'success_feedback', '¡Correcto! Interpretaste el ciclo con precisión.'),
          'blocks_used', 0,
          'used_repeat', false,
          'used_nested_repeat', false,
          'is_efficient', false
        );
      END IF;
    END LOOP;

    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', COALESCE(p_spec->>'error_feedback', 'Esa respuesta no coincide con la ejecución real del ciclo. Contá cuántas veces se repite cada bloque interno.'),
      'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false
    );
  END IF;

  -- MODO B y C: Programación real con bloques (Tipos 2, 4, 5 y 6)
  v_exp := public.arena_expand_blocks(p_payload->'blocks', 0);
  IF NOT COALESCE((v_exp->>'ok')::boolean, false) THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', COALESCE(v_exp->>'error', 'Revisá los bloques dentro de tu programa.'),
      'blocks_used', COALESCE((v_exp->>'blocks_used')::integer, 0),
      'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false
    );
  END IF;

  v_steps := v_exp->'steps';
  v_blocks_used := (v_exp->>'blocks_used')::integer;
  v_used_repeat := (v_exp->>'used_repeat')::boolean;
  v_used_nested := (v_exp->>'used_nested_repeat')::boolean;

  IF jsonb_array_length(v_steps) = 0 THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', 'No se ejecutó ninguna acción. Asegurate de indicar un número mayor a 0 en el bloque REPETIR.',
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  -- Validar allowed_steps si el desafío restringe instrucciones específicas
  IF p_spec ? 'allowed_steps' AND jsonb_typeof(p_spec->'allowed_steps') = 'array' THEN
    SELECT COALESCE(array_agg(val), ARRAY[]::text[]) INTO v_allowed_steps
    FROM jsonb_array_elements_text(p_spec->'allowed_steps') AS val;

    FOR v_step IN SELECT jsonb_array_elements_text(v_steps)
    LOOP
      IF NOT (v_step = ANY(v_allowed_steps)) THEN
        RETURN jsonb_build_object(
          'is_correct', false,
          'feedback', format('La instrucción "%s" no está habilitada para este desafío.', v_step),
          'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
        );
      END IF;
    END LOOP;
  END IF;

  IF v_eval_mode = 'sequence' THEN
    v_expected_steps := COALESCE(p_spec->'expected_steps', '[]'::jsonb);

    IF v_steps <> v_expected_steps THEN
      RETURN jsonb_build_object(
        'is_correct', false,
        'feedback', format(
          'Tu programa ejecutó %s acciones, pero se esperaban %s acciones en el orden exacto del patrón. Revisá la cantidad de repeticiones y el orden de los bloques internos.',
          jsonb_array_length(v_steps), jsonb_array_length(v_expected_steps)
        ),
        'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
      );
    END IF;

    IF v_require_nested AND NOT v_used_nested THEN
      RETURN jsonb_build_object(
        'is_correct', false,
        'feedback', 'La secuencia final coincide, pero este desafío exige usar un bloque REPETIR dentro de otro bloque REPETIR.',
        'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
      );
    END IF;

    IF v_require_repeat AND NOT v_used_repeat THEN
      RETURN jsonb_build_object(
        'is_correct', false,
        'feedback', 'Lograste el resultado, pero sin utilizar el bloque REPETIR. Reemplazá las instrucciones repetidas por un ciclo.',
        'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
      );
    END IF;

    IF v_blocks_used > v_max_blocks THEN
      RETURN jsonb_build_object(
        'is_correct', false,
        'feedback', format('Tu resultado es correcto, pero usaste %s bloques y el reto pide reducirlo a un máximo de %s bloques usando REPETIR.', v_blocks_used, v_max_blocks),
        'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
      );
    END IF;

    RETURN jsonb_build_object(
      'is_correct', true,
      'feedback', COALESCE(p_spec->>'success_feedback', '¡Excelente! Tu algoritmo con ciclos generó exactamente la secuencia esperada.'),
      'blocks_used', v_blocks_used,
      'used_repeat', v_used_repeat,
      'used_nested_repeat', v_used_nested,
      'is_efficient', (v_has_optimal AND v_blocks_used <= v_optimal)
    );
  END IF;

  -- MODO C: Simulación en tablero
  v_cols := (p_spec->>'cols')::integer;
  v_rows := (p_spec->>'rows')::integer;
  v_x := (p_spec->'start'->>'x')::integer;
  v_y := (p_spec->'start'->>'y')::integer;
  v_dir := upper(COALESCE(p_spec->'start'->>'dir', 'E'));
  v_goal_x := COALESCE((p_spec->'goal'->>'x')::integer, -1);
  v_goal_y := COALESCE((p_spec->'goal'->>'y')::integer, -1);

  SELECT COALESCE(array_agg(val), ARRAY[]::text[])
  INTO v_target_paint
  FROM jsonb_array_elements_text(COALESCE(p_spec->'target_paint', '[]'::jsonb)) AS val;

  FOR v_step IN SELECT jsonb_array_elements_text(v_steps)
  LOOP
    v_step_idx := v_step_idx + 1;
    IF v_step = 'turn_right' THEN
      v_dir := CASE v_dir WHEN 'N' THEN 'E' WHEN 'E' THEN 'S' WHEN 'S' THEN 'W' ELSE 'N' END;
    ELSIF v_step = 'turn_left' THEN
      v_dir := CASE v_dir WHEN 'N' THEN 'W' WHEN 'W' THEN 'S' WHEN 'S' THEN 'E' ELSE 'N' END;
    ELSIF v_step = 'esperar' THEN
      v_waits := v_waits + 1;
    ELSIF v_step = 'pintar' THEN
      v_cell_key := v_x::text || ',' || v_y::text;
      IF NOT (v_cell_key = ANY(v_painted)) THEN
        v_painted := array_append(v_painted, v_cell_key);
      END IF;
    ELSIF v_step IN ('forward', 'saltar') THEN
      IF v_step = 'saltar' THEN
        v_jumps := v_jumps + 1;
        v_nx := v_x + CASE v_dir WHEN 'E' THEN 2 WHEN 'W' THEN -2 ELSE 0 END;
        v_ny := v_y + CASE v_dir WHEN 'S' THEN 2 WHEN 'N' THEN -2 ELSE 0 END;
      ELSE
        v_nx := v_x + CASE v_dir WHEN 'E' THEN 1 WHEN 'W' THEN -1 ELSE 0 END;
        v_ny := v_y + CASE v_dir WHEN 'S' THEN 1 WHEN 'N' THEN -1 ELSE 0 END;
      END IF;

      IF v_nx < 0 OR v_nx >= v_cols OR v_ny < 0 OR v_ny >= v_rows THEN
        RETURN jsonb_build_object(
          'is_correct', false,
          'feedback', format('En el paso %s (%s), Bity salió fuera del tablero. Revisá el número de repeticiones.', v_step_idx, upper(v_step)),
          'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
        );
      END IF;

      v_hit_obs := false;
      FOR v_obs IN SELECT * FROM jsonb_array_elements(COALESCE(p_spec->'obstacles', '[]'::jsonb))
      LOOP
        IF (v_obs->>0)::integer = v_nx AND (v_obs->>1)::integer = v_ny THEN
          v_hit_obs := true;
          EXIT;
        END IF;
      END LOOP;

      IF v_hit_obs THEN
        RETURN jsonb_build_object(
          'is_correct', false,
          'feedback', format('En el paso %s, Bity cayó sobre un obstáculo en (%s,%s). Usá SALTAR o GIRAR para esquivarlo.', v_step_idx, v_nx, v_ny),
          'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
        );
      END IF;

      v_x := v_nx;
      v_y := v_ny;
    END IF;
  END LOOP;

  IF array_length(v_target_paint, 1) IS NOT NULL THEN
    FOREACH v_k IN ARRAY v_target_paint LOOP
      IF NOT (v_k = ANY(v_painted)) THEN
        v_missing_paint := v_missing_paint + 1;
      END IF;
    END LOOP;
    FOREACH v_k IN ARRAY v_painted LOOP
      IF NOT (v_k = ANY(v_target_paint)) THEN
        v_extra_paint := v_extra_paint + 1;
      END IF;
    END LOOP;
    IF v_missing_paint > 0 OR v_extra_paint > 0 THEN
      RETURN jsonb_build_object(
        'is_correct', false,
        'feedback', format('Revisá la pintura del tablero: faltan pintar %s casillas y se pintaron %s casillas de más.', v_missing_paint, v_extra_paint),
        'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
      );
    END IF;
  END IF;

  IF v_req_goal AND (v_x <> v_goal_x OR v_y <> v_goal_y) THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', format('Bity finalizó en (%s,%s), pero debía alcanzar (%s,%s).', v_x, v_y, v_goal_x, v_goal_y),
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  IF v_jumps < v_min_jumps THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', format('Este desafío requiere utilizar la instrucción SALTAR al menos %s veces.', v_min_jumps),
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  IF v_waits < v_min_waits THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', format('Este desafío requiere incluir la instrucción ESPERAR al menos %s veces.', v_min_waits),
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  IF v_require_nested AND NOT v_used_nested THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', 'Cumpliste el objetivo visual, pero falta resolverlo usando un bloque REPETIR anidado (un ciclo dentro de otro).',
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  IF v_require_repeat AND NOT v_used_repeat THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', 'Cumpliste el objetivo, pero debés usar el bloque REPETIR para agrupar las acciones repetidas.',
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  IF v_blocks_used > v_max_blocks THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', format('Usaste %s bloques y el máximo permitido para este desafío es %s.', v_blocks_used, v_max_blocks),
      'blocks_used', v_blocks_used, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested, 'is_efficient', false
    );
  END IF;

  RETURN jsonb_build_object(
    'is_correct', true,
    'feedback', COALESCE(p_spec->>'success_feedback', '¡Excelente dominio de los ciclos! El tablero quedó resuelto con precisión.'),
    'blocks_used', v_blocks_used,
    'used_repeat', v_used_repeat,
    'used_nested_repeat', v_used_nested,
    'is_efficient', (v_has_optimal AND v_blocks_used <= v_optimal)
  );
END;
$$;

-- 4.4 Evaluador de JUEGO 3: PREGUNTAS RELÁMPAGO
-- CORREGIDO: Nunca devuelve used_repeat=true, used_nested_repeat=true ni is_efficient=true.
CREATE OR REPLACE FUNCTION public.arena_eval_quiz_answer(
  p_spec jsonb,
  p_payload jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public, pg_temp
AS $$
DECLARE
  v_answer text := lower(regexp_replace(trim(COALESCE(p_payload->>'answer', '')), '\s+', ' ', 'g'));
  v_expected text;
BEGIN
  IF v_answer = '' THEN
    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', 'Elegí o completá una respuesta antes de enviar.',
      'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false
    );
  END IF;

  FOR v_expected IN
    SELECT lower(regexp_replace(trim(val), '\s+', ' ', 'g'))
    FROM jsonb_array_elements_text(COALESCE(p_spec->'accepted_answers', '[]'::jsonb)) AS val
  LOOP
    IF v_answer = v_expected THEN
      RETURN jsonb_build_object(
        'is_correct', true,
        'feedback', '¡Respuesta correcta!',
        'blocks_used', 0,
        'used_repeat', false,
        'used_nested_repeat', false,
        'is_efficient', false
      );
    END IF;
  END LOOP;

  RETURN jsonb_build_object(
    'is_correct', false,
    'feedback', 'Respuesta incorrecta. Revisá la pista y analizá paso a paso qué hace el algoritmo.',
    'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false
  );
END;
$$;

-- =============================================================================
-- 5. ACTUALIZACIÓN DE LAS 12 RPCs PÚBLICAS (AISLAMIENTO, PRIVACIDAD, PUNTAJES Y CIERRE)
-- =============================================================================

-- 5.1 arena_create_room
CREATE OR REPLACE FUNCTION public.arena_create_room(
  p_title text,
  p_host_name text,
  p_game_type text,
  p_mode text,
  p_difficulty text,
  p_max_participants integer DEFAULT 35,
  p_time_limit_seconds integer DEFAULT 900,
  p_scoring_enabled boolean DEFAULT true,
  p_leaderboard_enabled boolean DEFAULT true,
  p_team_assignment_mode text DEFAULT 'auto',
  p_team_count integer DEFAULT 4,
  p_collaborative_target integer DEFAULT 10
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_code text;
  v_host_token text;
  v_room public.arena_rooms%ROWTYPE;
  v_challenge_ids jsonb;
  v_team_defs jsonb := '[
    {"slug":"red","name":"Equipo Rojo","color":"#ef4444"},
    {"slug":"blue","name":"Equipo Azul","color":"#3b82f6"},
    {"slug":"green","name":"Equipo Verde","color":"#22c55e"},
    {"slug":"yellow","name":"Equipo Amarillo","color":"#eab308"}
  ]'::jsonb;
  v_t jsonb;
  v_idx integer := 0;
  v_safe_team_count integer := GREATEST(2, LEAST(4, COALESCE(p_team_count, 4)));
  v_teams jsonb := '[]'::jsonb;
BEGIN
  SELECT COALESCE(jsonb_agg(id ORDER BY order_index), '[]'::jsonb)
  INTO v_challenge_ids
  FROM public.arena_challenges
  WHERE game_type = p_game_type
    AND difficulty = p_difficulty
    AND is_active = true;

  IF jsonb_array_length(v_challenge_ids) = 0 THEN
    RAISE EXCEPTION 'No hay desafíos cargados para el juego % y dificultad %.', p_game_type, p_difficulty;
  END IF;

  v_code := public.arena_generate_room_code(p_game_type);
  v_host_token := encode(gen_random_bytes(24), 'hex');

  INSERT INTO public.arena_rooms (
    code, title, host_name, game_type, mode, difficulty,
    max_participants, time_limit_seconds, scoring_enabled, leaderboard_enabled,
    team_assignment_mode, collaborative_target, challenge_ids
  )
  VALUES (
    v_code,
    trim(COALESCE(NULLIF(p_title, ''), 'Desafío Arena Bity')),
    trim(COALESCE(NULLIF(p_host_name, ''), 'Docente')),
    p_game_type,
    p_mode,
    p_difficulty,
    GREATEST(2, LEAST(100, COALESCE(p_max_participants, 35))),
    GREATEST(60, LEAST(7200, COALESCE(p_time_limit_seconds, 900))),
    COALESCE(p_scoring_enabled, true),
    COALESCE(p_leaderboard_enabled, true),
    COALESCE(NULLIF(p_team_assignment_mode, ''), 'auto'),
    GREATEST(1, LEAST(500, COALESCE(p_collaborative_target, 10))),
    v_challenge_ids
  )
  RETURNING * INTO v_room;

  INSERT INTO public.arena_room_secrets (room_id, host_token_hash)
  VALUES (v_room.id, public.arena_sha256(v_host_token));

  PERFORM public.arena_register_membership_internal(v_room.id, 'host', NULL);

  IF v_room.mode = 'teams' THEN
    FOR v_t IN SELECT * FROM jsonb_array_elements(v_team_defs)
    LOOP
      v_idx := v_idx + 1;
      EXIT WHEN v_idx > v_safe_team_count;
      INSERT INTO public.arena_teams (room_id, slug, name, color_hex)
      VALUES (v_room.id, v_t->>'slug', v_t->>'name', v_t->>'color');
    END LOOP;

    SELECT COALESCE(jsonb_agg(to_jsonb(t) ORDER BY t.created_at), '[]'::jsonb)
    INTO v_teams
    FROM public.arena_teams t
    WHERE t.room_id = v_room.id;
  END IF;

  INSERT INTO public.arena_room_events (room_id, event_type, payload)
  VALUES (v_room.id, 'room_created', jsonb_build_object('code', v_room.code));

  RETURN jsonb_build_object(
    'ok', true,
    'room', to_jsonb(v_room),
    'host_token', v_host_token,
    'teams', v_teams,
    'server_now', now()
  );
END;
$$;

-- 5.2 arena_teacher_control
CREATE OR REPLACE FUNCTION public.arena_teacher_control(
  p_room_code text,
  p_host_token text,
  p_action text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room_id uuid;
  v_room public.arena_rooms%ROWTYPE;
  v_pause_delta integer;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Credencial docente inválida para esta sala.');
  END IF;

  PERFORM public.arena_register_membership_internal(v_room_id, 'host', NULL);
  SELECT * INTO v_room FROM public.arena_rooms WHERE id = v_room_id FOR UPDATE;

  IF p_action IN ('pause', 'resume') AND v_room.status = 'active' AND v_room.ends_at IS NOT NULL AND now() >= v_room.ends_at THEN
    v_room := public.arena_finalize_room_internal(v_room_id);
    RETURN jsonb_build_object('ok', false, 'error_code', 'TIME_EXPIRED', 'message', 'El tiempo de la partida ya venció y la sala fue finalizada.');
  END IF;

  IF p_action = 'start' THEN
    IF v_room.status <> 'waiting' THEN
      RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_STATE', 'message', 'La partida ya fue iniciada o finalizada.');
    END IF;
    UPDATE public.arena_rooms
    SET status = 'active',
        started_at = now(),
        ends_at = now() + make_interval(secs => time_limit_seconds)
    WHERE id = v_room_id
    RETURNING * INTO v_room;

    INSERT INTO public.arena_room_events (room_id, event_type, payload)
    VALUES (v_room_id, 'room_start', jsonb_build_object('status', v_room.status, 'ends_at', v_room.ends_at));

  ELSIF p_action = 'pause' THEN
    IF v_room.status <> 'active' THEN
      RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_STATE', 'message', 'Solo se puede pausar una partida activa.');
    END IF;
    UPDATE public.arena_rooms
    SET status = 'paused',
        paused_at = now()
    WHERE id = v_room_id
    RETURNING * INTO v_room;

    INSERT INTO public.arena_room_events (room_id, event_type, payload)
    VALUES (v_room_id, 'room_pause', jsonb_build_object('status', v_room.status));

  ELSIF p_action = 'resume' THEN
    IF v_room.status <> 'paused' THEN
      RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_STATE', 'message', 'Solo se puede reanudar una partida pausada.');
    END IF;
    v_pause_delta := GREATEST(0, floor(EXTRACT(EPOCH FROM (now() - COALESCE(v_room.paused_at, now()))))::integer);
    UPDATE public.arena_rooms
    SET status = 'active',
        paused_at = NULL,
        accumulated_pause_seconds = accumulated_pause_seconds + v_pause_delta,
        ends_at = COALESCE(ends_at, now()) + make_interval(secs => v_pause_delta)
    WHERE id = v_room_id
    RETURNING * INTO v_room;

    INSERT INTO public.arena_room_events (room_id, event_type, payload)
    VALUES (v_room_id, 'room_resume', jsonb_build_object('status', v_room.status, 'ends_at', v_room.ends_at));

  ELSIF p_action = 'finish' THEN
    v_room := public.arena_finalize_room_internal(v_room_id);
  ELSE
    RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_ACTION', 'message', 'Acción no válida.');
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'room', to_jsonb(v_room),
    'server_now', now()
  );
END;
$$;

-- 5.3 arena_assign_team
CREATE OR REPLACE FUNCTION public.arena_assign_team(
  p_room_code text,
  p_host_token text,
  p_participant_id uuid,
  p_team_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room_id uuid;
  v_room public.arena_rooms%ROWTYPE;
  v_updated integer := 0;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Credencial docente inválida.');
  END IF;

  SELECT * INTO v_room FROM public.arena_rooms WHERE id = v_room_id FOR UPDATE;
  IF v_room.mode <> 'teams' THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'NOT_TEAMS_MODE', 'message', 'Esta sala no está configurada por equipos.');
  END IF;

  IF v_room.status = 'finished' THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_FINISHED', 'message', 'No se pueden reasignar equipos en una partida finalizada.');
  END IF;

  IF p_team_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.arena_teams WHERE id = p_team_id AND room_id = v_room_id
  ) THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'TEAM_NOT_FOUND', 'message', 'El equipo indicado no pertenece a esta sala.');
  END IF;

  UPDATE public.arena_participants
  SET team_id = p_team_id
  WHERE id = p_participant_id AND room_id = v_room_id;

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  IF v_updated = 0 THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'PARTICIPANT_NOT_FOUND', 'message', 'El participante no pertenece a esta sala.');
  END IF;

  UPDATE public.arena_teams t
  SET score = COALESCE((SELECT sum(p.score) FROM public.arena_participants p WHERE p.team_id = t.id), 0),
      challenges_completed = COALESCE((SELECT sum(p.challenges_completed) FROM public.arena_participants p WHERE p.team_id = t.id), 0)
  WHERE t.room_id = v_room_id;

  INSERT INTO public.arena_room_events (room_id, event_type, payload)
  VALUES (v_room_id, 'teams_updated', jsonb_build_object('updated', true));

  RETURN jsonb_build_object('ok', true);
END;
$$;

-- 5.4 arena_auto_balance_teams
CREATE OR REPLACE FUNCTION public.arena_auto_balance_teams(
  p_room_code text,
  p_host_token text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room_id uuid;
  v_room public.arena_rooms%ROWTYPE;
  v_team_ids uuid[];
  v_team_count integer;
  v_p record;
  v_idx integer := 0;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Credencial docente inválida.');
  END IF;

  SELECT * INTO v_room FROM public.arena_rooms WHERE id = v_room_id FOR UPDATE;
  IF v_room.mode <> 'teams' THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'NOT_TEAMS_MODE', 'message', 'Esta sala no está configurada por equipos.');
  END IF;

  IF v_room.status = 'finished' THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_FINISHED', 'message', 'No se pueden rebalancear equipos en una partida finalizada.');
  END IF;

  SELECT array_agg(id ORDER BY created_at) INTO v_team_ids
  FROM public.arena_teams WHERE room_id = v_room_id;

  v_team_count := COALESCE(array_length(v_team_ids, 1), 0);
  IF v_team_count = 0 THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'NO_TEAMS', 'message', 'Esta sala no está configurada por equipos.');
  END IF;

  FOR v_p IN
    SELECT id FROM public.arena_participants
    WHERE room_id = v_room_id
    ORDER BY joined_at ASC
  LOOP
    v_idx := v_idx + 1;
    UPDATE public.arena_participants
    SET team_id = v_team_ids[((v_idx - 1) % v_team_count) + 1]
    WHERE id = v_p.id;
  END LOOP;

  UPDATE public.arena_teams t
  SET score = COALESCE((SELECT sum(p.score) FROM public.arena_participants p WHERE p.team_id = t.id), 0),
      challenges_completed = COALESCE((SELECT sum(p.challenges_completed) FROM public.arena_participants p WHERE p.team_id = t.id), 0)
  WHERE t.room_id = v_room_id;

  INSERT INTO public.arena_room_events (room_id, event_type, payload)
  VALUES (v_room_id, 'teams_balanced', jsonb_build_object('teams', v_team_count));

  RETURN jsonb_build_object('ok', true);
END;
$$;

-- 5.5 arena_join_room
CREATE OR REPLACE FUNCTION public.arena_join_room(
  p_room_code text,
  p_display_name text,
  p_existing_token text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room public.arena_rooms%ROWTYPE;
  v_clean_name text := regexp_replace(trim(COALESCE(p_display_name, '')), '\s+', ' ', 'g');
  v_norm_name text := public.arena_normalize_name(v_clean_name);
  v_existing_id uuid;
  v_current_count integer;
  v_assigned_team uuid := NULL;
  v_session_token text;
  v_participant public.arena_participants%ROWTYPE;
  v_palette text[] := ARRAY['#38bdf8', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
  v_color text;
BEGIN
  SELECT * INTO v_room
  FROM public.arena_rooms
  WHERE code = upper(trim(COALESCE(p_room_code, '')))
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_NOT_FOUND', 'message', 'No existe ninguna sala con ese código. Verificalo con tu docente.');
  END IF;

  -- Reconexión con token existente válido para esta misma sala
  IF p_existing_token IS NOT NULL AND char_length(trim(p_existing_token)) >= 16 THEN
    SELECT ps.participant_id INTO v_existing_id
    FROM public.arena_participant_secrets ps
    WHERE ps.room_id = v_room.id
      AND ps.session_token_hash = public.arena_sha256(p_existing_token);

    IF v_existing_id IS NOT NULL THEN
      UPDATE public.arena_participants
      SET is_connected = true, last_seen_at = now()
      WHERE id = v_existing_id
      RETURNING * INTO v_participant;

      PERFORM public.arena_register_membership_internal(v_room.id, 'participant', v_participant.id);

      INSERT INTO public.arena_room_events (room_id, event_type, payload)
      VALUES (v_room.id, 'participant_reconnected', jsonb_build_object('participant_id', v_participant.id));

      RETURN jsonb_build_object(
        'ok', true,
        'reconnected', true,
        'room', to_jsonb(v_room),
        'participant', to_jsonb(v_participant),
        'session_token', p_existing_token,
        'server_now', now()
      );
    END IF;
  END IF;

  IF v_room.status = 'finished' THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_FINISHED', 'message', 'Esta partida ya finalizó.');
  END IF;

  IF char_length(v_clean_name) < 2 OR char_length(v_clean_name) > 40 THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_NAME', 'message', 'Tu nombre debe tener entre 2 y 40 caracteres.');
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.arena_participants
    WHERE room_id = v_room.id AND normalized_name = v_norm_name
  ) THEN
    RETURN jsonb_build_object(
      'ok', false,
      'error_code', 'DUPLICATE_NAME',
      'message', format('Ya hay un participante llamado "%s" en esta sala. Agregá tu inicial o apellido (ej: "%s M.").', v_clean_name, v_clean_name)
    );
  END IF;

  SELECT count(*) INTO v_current_count
  FROM public.arena_participants
  WHERE room_id = v_room.id;

  IF v_current_count >= v_room.max_participants THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_FULL', 'message', 'La sala alcanzó la cantidad máxima de participantes.');
  END IF;

  IF v_room.mode = 'teams' AND v_room.team_assignment_mode = 'auto' THEN
    SELECT t.id INTO v_assigned_team
    FROM public.arena_teams t
    LEFT JOIN public.arena_participants p ON p.team_id = t.id
    WHERE t.room_id = v_room.id
    GROUP BY t.id, t.created_at
    ORDER BY count(p.id) ASC, t.created_at ASC
    LIMIT 1;
  END IF;

  v_color := v_palette[1 + (v_current_count % array_length(v_palette, 1))];
  v_session_token := encode(gen_random_bytes(24), 'hex');

  BEGIN
    INSERT INTO public.arena_participants (
      room_id, team_id, display_name, normalized_name, avatar_color, is_connected, last_seen_at
    )
    VALUES (
      v_room.id, v_assigned_team, v_clean_name, v_norm_name, v_color, true, now()
    )
    RETURNING * INTO v_participant;
  EXCEPTION WHEN unique_violation THEN
    RETURN jsonb_build_object(
      'ok', false,
      'error_code', 'DUPLICATE_NAME',
      'message', format('Ya hay un participante llamado "%s" en esta sala. Probá agregando tu apellido o inicial.', v_clean_name)
    );
  END;

  INSERT INTO public.arena_participant_secrets (participant_id, room_id, session_token_hash)
  VALUES (v_participant.id, v_room.id, public.arena_sha256(v_session_token));

  PERFORM public.arena_register_membership_internal(v_room.id, 'participant', v_participant.id);

  INSERT INTO public.arena_room_events (room_id, event_type, payload)
  VALUES (v_room.id, 'participant_joined', jsonb_build_object('participant_id', v_participant.id));

  RETURN jsonb_build_object(
    'ok', true,
    'reconnected', false,
    'room', to_jsonb(v_room),
    'participant', to_jsonb(v_participant),
    'session_token', v_session_token,
    'server_now', now()
  );
END;
$$;

-- 5.6 arena_heartbeat
CREATE OR REPLACE FUNCTION public.arena_heartbeat(
  p_room_code text,
  p_session_token text,
  p_is_connected boolean DEFAULT true
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_auth record;
  v_prev_connected boolean;
  v_next_connected boolean := COALESCE(p_is_connected, true);
BEGIN
  SELECT * INTO v_auth FROM public.arena_verify_participant(p_room_code, p_session_token);
  IF v_auth.participant_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED');
  END IF;

  SELECT is_connected INTO v_prev_connected FROM public.arena_participants WHERE id = v_auth.participant_id;

  UPDATE public.arena_participants
  SET is_connected = v_next_connected,
      last_seen_at = now()
  WHERE id = v_auth.participant_id;

  IF v_next_connected THEN
    PERFORM public.arena_register_membership_internal(v_auth.room_id, 'participant', v_auth.participant_id);
  END IF;

  IF v_prev_connected IS DISTINCT FROM v_next_connected THEN
    INSERT INTO public.arena_room_events (room_id, event_type, payload)
    VALUES (v_auth.room_id, 'participant_presence', jsonb_build_object('participant_id', v_auth.participant_id, 'is_connected', v_next_connected));
  END IF;

  RETURN jsonb_build_object('ok', true, 'server_now', now());
END;
$$;

-- 5.7 arena_get_room_state
-- CORREGIDO: Cuando leaderboard_enabled = false, oculta score, challenges_completed,
-- badges, estadísticas individuales, puntajes/completados de equipos y orden por
-- rendimiento a los estudiantes, manteniendo íntegra la vista personal y la docente.
CREATE OR REPLACE FUNCTION public.arena_get_room_state(
  p_room_code text,
  p_session_token text DEFAULT NULL,
  p_host_token text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room public.arena_rooms%ROWTYPE;
  v_is_host boolean := false;
  v_auth record;
  v_my_participant_id uuid := NULL;
  v_participants jsonb;
  v_teams jsonb;
  v_remaining_seconds integer := 0;
  v_collab_solved integer := 0;
  v_can_see_leaderboard boolean;
  v_can_see_scores boolean;
BEGIN
  SELECT * INTO v_room FROM public.arena_rooms WHERE code = upper(trim(COALESCE(p_room_code, '')));
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_NOT_FOUND', 'message', 'Sala no encontrada.');
  END IF;

  IF p_host_token IS NOT NULL AND public.arena_verify_host(v_room.code, p_host_token) = v_room.id THEN
    v_is_host := true;
    PERFORM public.arena_register_membership_internal(v_room.id, 'host', NULL);
  END IF;

  IF NOT v_is_host AND p_session_token IS NOT NULL THEN
    SELECT * INTO v_auth FROM public.arena_verify_participant(v_room.code, p_session_token);
    v_my_participant_id := v_auth.participant_id;
    IF v_my_participant_id IS NOT NULL THEN
      PERFORM public.arena_register_membership_internal(v_room.id, 'participant', v_my_participant_id);
    END IF;
  END IF;

  IF NOT v_is_host AND v_my_participant_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Sesión no autorizada para esta sala.');
  END IF;

  IF v_room.status = 'active' AND v_room.ends_at IS NOT NULL AND now() >= v_room.ends_at THEN
    v_room := public.arena_finalize_room_internal(v_room.id);
  END IF;

  v_remaining_seconds := CASE
    WHEN v_room.status = 'waiting' THEN v_room.time_limit_seconds
    WHEN v_room.status = 'active' THEN GREATEST(0, floor(EXTRACT(EPOCH FROM (v_room.ends_at - now())))::integer)
    WHEN v_room.status = 'paused' THEN GREATEST(0, floor(EXTRACT(EPOCH FROM (v_room.ends_at - COALESCE(v_room.paused_at, now()))))::integer)
    ELSE 0
  END;

  v_can_see_leaderboard := v_is_host OR v_room.leaderboard_enabled;
  v_can_see_scores := v_is_host OR (v_room.scoring_enabled AND v_room.leaderboard_enabled);

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'id', p.id,
      'display_name', p.display_name,
      'team_id', p.team_id,
      'avatar_color', p.avatar_color,
      'is_connected', p.is_connected,
      'last_seen_at', p.last_seen_at,
      'score', CASE
        WHEN v_is_host THEN p.score
        WHEN NOT v_room.scoring_enabled THEN NULL
        WHEN v_room.leaderboard_enabled OR p.id = v_my_participant_id THEN p.score
        ELSE NULL
      END,
      'challenges_completed', CASE
        WHEN v_can_see_leaderboard OR p.id = v_my_participant_id THEN p.challenges_completed
        ELSE NULL
      END,
      'total_attempts', CASE WHEN v_is_host OR p.id = v_my_participant_id THEN p.total_attempts ELSE NULL END,
      'correct_attempts', CASE WHEN v_is_host OR p.id = v_my_participant_id THEN p.correct_attempts ELSE NULL END,
      'wrong_attempts', CASE WHEN v_is_host OR p.id = v_my_participant_id THEN p.wrong_attempts ELSE NULL END,
      'total_time_seconds', CASE WHEN v_is_host OR p.id = v_my_participant_id THEN p.total_time_seconds ELSE NULL END,
      'badges', CASE
        WHEN v_can_see_leaderboard OR p.id = v_my_participant_id THEN p.badges
        ELSE NULL
      END,
      'is_me', (p.id = v_my_participant_id)
    ) ORDER BY
      CASE WHEN v_can_see_scores THEN p.score ELSE 0 END DESC,
      CASE WHEN v_can_see_leaderboard THEN p.challenges_completed ELSE 0 END DESC,
      CASE WHEN v_can_see_leaderboard THEN p.joined_at ELSE NULL END ASC,
      p.display_name ASC,
      p.id ASC
  ), '[]'::jsonb)
  INTO v_participants
  FROM public.arena_participants p
  WHERE p.room_id = v_room.id;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'id', t.id,
      'slug', t.slug,
      'name', t.name,
      'color_hex', t.color_hex,
      'score', CASE
        WHEN v_is_host THEN t.score
        WHEN v_room.scoring_enabled AND v_room.leaderboard_enabled THEN t.score
        ELSE NULL
      END,
      'challenges_completed', CASE
        WHEN v_can_see_leaderboard THEN t.challenges_completed
        ELSE NULL
      END
    ) ORDER BY
      CASE WHEN v_can_see_scores THEN t.score ELSE 0 END DESC,
      CASE WHEN v_can_see_leaderboard THEN t.challenges_completed ELSE 0 END DESC,
      t.created_at ASC
  ), '[]'::jsonb)
  INTO v_teams
  FROM public.arena_teams t
  WHERE t.room_id = v_room.id;

  SELECT COALESCE(sum(challenges_completed), 0)
  INTO v_collab_solved
  FROM public.arena_participants
  WHERE room_id = v_room.id;

  RETURN jsonb_build_object(
    'ok', true,
    'is_host', v_is_host,
    'room', to_jsonb(v_room),
    'remaining_seconds', v_remaining_seconds,
    'participants', v_participants,
    'teams', v_teams,
    'collaborative_solved', CASE
      WHEN v_room.mode = 'collaborative' OR v_can_see_leaderboard THEN v_collab_solved
      ELSE NULL
    END,
    'collaborative_target', v_room.collaborative_target,
    'server_now', now()
  );
END;
$$;

-- 5.8 arena_get_room_challenges
CREATE OR REPLACE FUNCTION public.arena_get_room_challenges(
  p_room_code text,
  p_session_token text DEFAULT NULL,
  p_host_token text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room public.arena_rooms%ROWTYPE;
  v_is_host boolean := false;
  v_auth record;
  v_part_id uuid := NULL;
  v_challenges jsonb;
BEGIN
  SELECT * INTO v_room FROM public.arena_rooms WHERE code = upper(trim(COALESCE(p_room_code, '')));
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_NOT_FOUND');
  END IF;

  IF p_host_token IS NOT NULL AND public.arena_verify_host(v_room.code, p_host_token) = v_room.id THEN
    v_is_host := true;
  ELSIF p_session_token IS NOT NULL THEN
    SELECT * INTO v_auth FROM public.arena_verify_participant(v_room.code, p_session_token);
    v_part_id := v_auth.participant_id;
  END IF;

  IF NOT v_is_host AND v_part_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED');
  END IF;

  IF v_room.status = 'active' AND v_room.ends_at IS NOT NULL AND now() >= v_room.ends_at THEN
    v_room := public.arena_finalize_room_internal(v_room.id);
  END IF;

  IF NOT v_is_host AND v_room.status = 'waiting' THEN
    RETURN jsonb_build_object(
      'ok', false,
      'error_code', 'ROOM_NOT_STARTED',
      'message', 'Los desafíos se habilitan cuando el docente inicie la partida.'
    );
  END IF;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'id', c.id,
      'order_index', cid.ord,
      'game_type', c.game_type,
      'difficulty', c.difficulty,
      'subtype', c.subtype,
      'topic', c.topic,
      'title', c.title,
      'prompt', c.prompt,
      'public_config', c.public_config,
      'hints', c.hints,
      'base_points', c.base_points,
      'solved', COALESCE(sub.is_solved, false),
      'attempts', COALESCE(sub.attempts_count, 0),
      'best_points', COALESCE(sub.best_points, 0)
    ) ORDER BY cid.ord
  ), '[]'::jsonb)
  INTO v_challenges
  FROM jsonb_array_elements_text(v_room.challenge_ids) WITH ORDINALITY AS cid(id_val, ord)
  JOIN public.arena_challenges c ON c.id = cid.id_val
  LEFT JOIN (
    SELECT
      challenge_id,
      bool_or(is_correct) AS is_solved,
      count(*) AS attempts_count,
      max(points_awarded) AS best_points
    FROM public.arena_submissions
    WHERE room_id = v_room.id
      AND participant_id = v_part_id
    GROUP BY challenge_id
  ) sub ON sub.challenge_id = c.id;

  RETURN jsonb_build_object(
    'ok', true,
    'challenges', v_challenges
  );
END;
$$;

-- 5.9 arena_submit_attempt
CREATE OR REPLACE FUNCTION public.arena_submit_attempt(
  p_room_code text,
  p_session_token text,
  p_challenge_id text,
  p_payload jsonb,
  p_elapsed_seconds integer DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_auth record;
  v_room public.arena_rooms%ROWTYPE;
  v_challenge public.arena_challenges%ROWTYPE;
  v_eval jsonb;
  v_is_correct boolean;
  v_used_repeat boolean;
  v_used_nested boolean;
  v_blocks_used integer;
  v_is_efficient boolean;
  v_feedback text;
  v_attempt_num integer;
  v_already_solved boolean;
  v_is_first_solve boolean := false;
  v_is_choice_question boolean := false;
  v_base_pts integer := 0;
  v_eff_pts integer := 0;
  v_noerr_pts integer := 0;
  v_rep_pts integer := 0;
  v_total_pts integer := 0;
  v_breakdown jsonb := '{}'::jsonb;
  v_safe_elapsed integer := 0;
  v_max_elapsed integer := 0;
  v_participant public.arena_participants%ROWTYPE;
  v_old_badges jsonb;
  v_new_badges jsonb := '[]'::jsonb;
  v_badge_list text[] := ARRAY[]::text[];
  v_total_in_room integer;
  v_repeat_solves integer;
  v_nested_solves integer;
  v_eff_solves integer;
  v_recovered_bug boolean;
  v_collab_solved integer := 0;
  v_collab_reached boolean := false;
BEGIN
  SELECT * INTO v_auth FROM public.arena_verify_participant(p_room_code, p_session_token);
  IF v_auth.participant_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Sesión de estudiante inválida.');
  END IF;

  SELECT * INTO v_room FROM public.arena_rooms WHERE id = v_auth.room_id FOR UPDATE;
  IF v_room.status <> 'active' THEN
    RETURN jsonb_build_object(
      'ok', false,
      'error_code', 'ROOM_NOT_ACTIVE',
      'message', CASE v_room.status
        WHEN 'waiting' THEN 'La partida todavía no comenzó.'
        WHEN 'paused' THEN 'La partida está pausada por el docente.'
        ELSE 'La partida ya finalizó.'
      END
    );
  END IF;

  IF v_room.ends_at IS NOT NULL AND now() >= v_room.ends_at THEN
    PERFORM public.arena_finalize_room_internal(v_room.id);
    RETURN jsonb_build_object('ok', false, 'error_code', 'TIME_EXPIRED', 'message', 'Se terminó el tiempo de la partida.');
  END IF;

  IF NOT (v_room.challenge_ids ? p_challenge_id) THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_CHALLENGE', 'message', 'Ese desafío no pertenece a esta sala.');
  END IF;

  SELECT * INTO v_challenge FROM public.arena_challenges WHERE id = p_challenge_id;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'CHALLENGE_NOT_FOUND', 'message', 'Desafío no encontrado.');
  END IF;

  v_max_elapsed := GREATEST(
    5,
    LEAST(
      v_room.time_limit_seconds,
      floor(EXTRACT(EPOCH FROM (now() - COALESCE(v_room.started_at, now()))))::integer + 5
    )
  );
  v_safe_elapsed := GREATEST(0, LEAST(v_max_elapsed, COALESCE(p_elapsed_seconds, 0)));

  IF v_challenge.game_type = 'robot_perdido' THEN
    v_eval := public.arena_eval_robot_program(v_challenge.validation_spec, COALESCE(p_payload, '{}'::jsonb));
  ELSIF v_challenge.game_type = 'desafio_repeticiones' THEN
    v_eval := public.arena_eval_repeat_challenge(v_challenge.validation_spec, COALESCE(p_payload, '{}'::jsonb));
  ELSIF v_challenge.game_type = 'preguntas_relampago' THEN
    v_eval := public.arena_eval_quiz_answer(v_challenge.validation_spec, COALESCE(p_payload, '{}'::jsonb));
  ELSE
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNSUPPORTED_GAME');
  END IF;

  v_is_choice_question := (
    v_challenge.game_type = 'preguntas_relampago'
    OR lower(COALESCE(v_challenge.validation_spec->>'eval_mode', '')) = 'choice_or_value'
  );

  v_is_correct := COALESCE((v_eval->>'is_correct')::boolean, false);
  v_used_repeat := CASE WHEN v_is_choice_question THEN false ELSE COALESCE((v_eval->>'used_repeat')::boolean, false) END;
  v_used_nested := CASE WHEN v_is_choice_question THEN false ELSE COALESCE((v_eval->>'used_nested_repeat')::boolean, false) END;
  v_blocks_used := CASE WHEN v_is_choice_question THEN 0 ELSE COALESCE((v_eval->>'blocks_used')::integer, 0) END;
  v_is_efficient := CASE WHEN v_is_choice_question THEN false ELSE COALESCE((v_eval->>'is_efficient')::boolean, false) END;
  v_feedback := COALESCE(v_eval->>'feedback', '');

  SELECT count(*) + 1, COALESCE(bool_or(is_correct), false)
  INTO v_attempt_num, v_already_solved
  FROM public.arena_submissions
  WHERE room_id = v_room.id
    AND participant_id = v_auth.participant_id
    AND challenge_id = v_challenge.id;

  v_is_first_solve := (v_is_correct AND NOT v_already_solved);

  IF v_is_first_solve AND v_room.scoring_enabled THEN
    IF v_is_choice_question AND v_attempt_num = 2 THEN
      v_base_pts := round(v_challenge.base_points * 0.5)::integer;
    ELSIF v_is_choice_question AND v_attempt_num >= 3 THEN
      v_base_pts := round(v_challenge.base_points * 0.25)::integer;
    ELSE
      v_base_pts := v_challenge.base_points;
    END IF;

    IF v_is_efficient AND NOT v_is_choice_question THEN v_eff_pts := 30; END IF;
    IF v_attempt_num = 1 THEN v_noerr_pts := 25; END IF;

    IF NOT v_is_choice_question THEN
      IF v_used_nested THEN
        v_rep_pts := 35;
      ELSIF v_used_repeat THEN
        v_rep_pts := 20;
      END IF;
    END IF;

    v_total_pts := v_base_pts + v_eff_pts + v_noerr_pts + v_rep_pts;
    v_breakdown := jsonb_build_object(
      'base', v_base_pts,
      'efficiency_bonus', v_eff_pts,
      'no_errors_bonus', v_noerr_pts,
      'repeat_bonus', v_rep_pts,
      'total', v_total_pts
    );
  END IF;

  INSERT INTO public.arena_submissions (
    room_id, participant_id, team_id, challenge_id, attempt_number,
    payload, is_correct, is_first_solve, used_repeat, used_nested_repeat,
    blocks_used, is_efficient, elapsed_seconds, points_awarded, points_breakdown, feedback_message
  )
  VALUES (
    v_room.id, v_auth.participant_id, v_auth.team_id, v_challenge.id, v_attempt_num,
    COALESCE(p_payload, '{}'::jsonb), v_is_correct, v_is_first_solve, v_used_repeat, v_used_nested,
    v_blocks_used, v_is_efficient, v_safe_elapsed,
    v_total_pts, v_breakdown, v_feedback
  );

  SELECT badges INTO v_old_badges FROM public.arena_participants WHERE id = v_auth.participant_id;

  UPDATE public.arena_participants
  SET score = score + v_total_pts,
      challenges_completed = challenges_completed + CASE WHEN v_is_first_solve THEN 1 ELSE 0 END,
      total_attempts = total_attempts + 1,
      correct_attempts = correct_attempts + CASE WHEN v_is_correct THEN 1 ELSE 0 END,
      wrong_attempts = wrong_attempts + CASE WHEN NOT v_is_correct THEN 1 ELSE 0 END,
      total_time_seconds = total_time_seconds + CASE WHEN v_is_first_solve THEN v_safe_elapsed ELSE 0 END,
      is_connected = true,
      last_seen_at = now()
  WHERE id = v_auth.participant_id
  RETURNING * INTO v_participant;

  v_total_in_room := COALESCE(jsonb_array_length(v_room.challenge_ids), 0);

  SELECT
    count(*) FILTER (WHERE is_first_solve AND used_repeat),
    count(*) FILTER (WHERE is_first_solve AND used_nested_repeat),
    count(*) FILTER (WHERE is_first_solve AND is_efficient),
    bool_or((is_first_solve AND attempt_number >= 2) OR (is_first_solve AND EXISTS (
      SELECT 1 FROM public.arena_challenges ch WHERE ch.id = arena_submissions.challenge_id AND ch.topic = 'deteccion_errores'
    )))
  INTO v_repeat_solves, v_nested_solves, v_eff_solves, v_recovered_bug
  FROM public.arena_submissions
  WHERE room_id = v_room.id AND participant_id = v_auth.participant_id;

  IF v_participant.challenges_completed >= 1 THEN
    v_badge_list := array_append(v_badge_list, 'first_challenge');
  END IF;
  IF COALESCE(v_repeat_solves, 0) >= 2 OR COALESCE(v_nested_solves, 0) >= 1 THEN
    v_badge_list := array_append(v_badge_list, 'repeat_master');
  END IF;
  IF COALESCE(v_eff_solves, 0) >= 3 THEN
    v_badge_list := array_append(v_badge_list, 'algorithm_expert');
  END IF;
  IF COALESCE(v_recovered_bug, false) THEN
    v_badge_list := array_append(v_badge_list, 'bug_detective');
  END IF;
  IF v_room.mode IN ('teams', 'collaborative') AND v_participant.challenges_completed >= 2 THEN
    v_badge_list := array_append(v_badge_list, 'teamwork');
  END IF;
  IF v_total_in_room > 0 AND v_participant.challenges_completed >= v_total_in_room AND v_participant.wrong_attempts = 0 THEN
    v_badge_list := array_append(v_badge_list, 'perfect_run');
  END IF;

  v_new_badges := to_jsonb(v_badge_list);
  IF v_new_badges <> COALESCE(v_old_badges, '[]'::jsonb) THEN
    UPDATE public.arena_participants
    SET badges = v_new_badges
    WHERE id = v_auth.participant_id
    RETURNING * INTO v_participant;
  END IF;

  IF v_room.mode = 'teams' AND v_participant.team_id IS NOT NULL AND v_is_first_solve THEN
    UPDATE public.arena_teams
    SET score = score + v_total_pts,
        challenges_completed = challenges_completed + 1
    WHERE id = v_participant.team_id;
  END IF;

  IF v_is_first_solve THEN
    SELECT COALESCE(sum(challenges_completed), 0) INTO v_collab_solved
    FROM public.arena_participants WHERE room_id = v_room.id;

    v_collab_reached := (v_room.mode = 'collaborative' AND v_collab_solved >= v_room.collaborative_target);

    INSERT INTO public.arena_room_events (room_id, event_type, payload)
    VALUES (
      v_room.id,
      'challenge_solved',
      CASE
        WHEN v_room.leaderboard_enabled THEN
          jsonb_build_object(
            'participant_id', v_participant.id,
            'challenge_id', v_challenge.id,
            'collaborative_solved', CASE WHEN v_room.mode = 'collaborative' THEN v_collab_solved ELSE NULL END,
            'collaborative_goal_reached', CASE WHEN v_room.mode = 'collaborative' THEN v_collab_reached ELSE NULL END
          )
        ELSE
          jsonb_build_object(
            'progress_updated', true,
            'collaborative_solved', CASE WHEN v_room.mode = 'collaborative' THEN v_collab_solved ELSE NULL END,
            'collaborative_goal_reached', CASE WHEN v_room.mode = 'collaborative' THEN v_collab_reached ELSE NULL END
          )
      END
    );

    -- Finalización automática e idempotente cuando se alcanza la meta colaborativa
    IF v_collab_reached THEN
      v_room := public.arena_finalize_room_internal(v_room.id);
    END IF;
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'is_correct', v_is_correct,
    'is_first_solve', v_is_first_solve,
    'attempt_number', v_attempt_num,
    'feedback', CASE WHEN v_is_correct THEN COALESCE(NULLIF(v_challenge.feedback_correct, ''), v_feedback) ELSE v_feedback END,
    'explanation', CASE WHEN v_is_correct OR NOT v_room.scoring_enabled THEN v_challenge.feedback_explanation ELSE '' END,
    'points_awarded', v_total_pts,
    'points_breakdown', v_breakdown,
    'used_repeat', v_used_repeat,
    'used_nested_repeat', v_used_nested,
    'is_efficient', v_is_efficient,
    'room_finished', (v_room.status = 'finished'),
    'collaborative_goal_reached', v_collab_reached,
    'participant', to_jsonb(v_participant)
  );
END;
$$;

-- 5.10 arena_get_teacher_report
CREATE OR REPLACE FUNCTION public.arena_get_teacher_report(
  p_room_code text,
  p_host_token text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room_id uuid;
  v_room public.arena_rooms%ROWTYPE;
  v_summary jsonb;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Solo el docente creador de esta sala puede consultar el informe.');
  END IF;

  SELECT * INTO v_room FROM public.arena_rooms WHERE id = v_room_id;

  IF v_room.status = 'active' AND v_room.ends_at IS NOT NULL AND now() >= v_room.ends_at THEN
    v_room := public.arena_finalize_room_internal(v_room.id);
  END IF;

  v_summary := public.arena_build_room_summary(v_room_id);

  RETURN jsonb_build_object(
    'ok', true,
    'room', to_jsonb(v_room),
    'summary', v_summary,
    'server_now', now()
  );
END;
$$;

-- 5.11 arena_get_participant_detail
CREATE OR REPLACE FUNCTION public.arena_get_participant_detail(
  p_room_code text,
  p_host_token text,
  p_participant_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_room_id uuid;
  v_participant jsonb;
  v_submissions jsonb;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED');
  END IF;

  SELECT to_jsonb(p) || jsonb_build_object('team_name', t.name, 'team_color', t.color_hex)
  INTO v_participant
  FROM public.arena_participants p
  LEFT JOIN public.arena_teams t ON t.id = p.team_id
  WHERE p.id = p_participant_id AND p.room_id = v_room_id;

  IF v_participant IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'PARTICIPANT_NOT_FOUND');
  END IF;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'submission_id', s.id,
      'challenge_id', s.challenge_id,
      'challenge_title', c.title,
      'topic', c.topic,
      'attempt_number', s.attempt_number,
      'is_correct', s.is_correct,
      'used_repeat', s.used_repeat,
      'used_nested_repeat', s.used_nested_repeat,
      'blocks_used', s.blocks_used,
      'is_efficient', s.is_efficient,
      'elapsed_seconds', s.elapsed_seconds,
      'points_awarded', s.points_awarded,
      'points_breakdown', s.points_breakdown,
      'feedback_message', s.feedback_message,
      'created_at', s.created_at
    ) ORDER BY s.created_at ASC
  ), '[]'::jsonb)
  INTO v_submissions
  FROM public.arena_submissions s
  JOIN public.arena_challenges c ON c.id = s.challenge_id
  WHERE s.room_id = v_room_id AND s.participant_id = p_participant_id;

  RETURN jsonb_build_object(
    'ok', true,
    'participant', v_participant,
    'submissions', v_submissions
  );
END;
$$;

-- 5.12 arena_list_teacher_history
CREATE OR REPLACE FUNCTION public.arena_list_teacher_history(
  p_host_tokens jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_hashes text[];
  v_results jsonb;
BEGIN
  IF p_host_tokens IS NULL OR jsonb_typeof(p_host_tokens) <> 'array' THEN
    RETURN jsonb_build_object('ok', true, 'history', '[]'::jsonb);
  END IF;

  IF jsonb_array_length(p_host_tokens) > 50 THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'TOO_MANY_TOKENS', 'message', 'Máximo 50 salas por consulta de historial.');
  END IF;

  SELECT COALESCE(array_agg(public.arena_sha256(tok)), ARRAY[]::text[])
  INTO v_hashes
  FROM jsonb_array_elements_text(p_host_tokens) AS tok
  WHERE char_length(trim(tok)) >= 16;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'room_id', r.id,
      'room_code', r.code,
      'title', r.title,
      'game_type', r.game_type,
      'mode', r.mode,
      'difficulty', r.difficulty,
      'status', r.status,
      'created_at', r.created_at,
      'finished_at', r.finished_at,
      'total_participants', COALESCE(res.total_participants, (SELECT count(*) FROM public.arena_participants p WHERE p.room_id = r.id)),
      'completed_all_count', COALESCE(res.completed_all_count, 0),
      'total_challenges_solved', COALESCE(res.total_challenges_solved, 0),
      'collaborative_goal_reached', res.collaborative_goal_reached
    ) ORDER BY r.created_at DESC
  ), '[]'::jsonb)
  INTO v_results
  FROM public.arena_room_secrets s
  JOIN public.arena_rooms r ON r.id = s.room_id
  LEFT JOIN public.arena_room_results res ON res.room_id = r.id
  WHERE s.host_token_hash = ANY(v_hashes);

  RETURN jsonb_build_object('ok', true, 'history', v_results);
END;
$$;

-- =============================================================================
-- 6. REVOCACIÓN EXHAUSTIVA DE TODAS LAS FUNCIONES INTERNAS Y SOBRECARGAS
-- =============================================================================

-- Revocar dinámicamente EXECUTE en TODA función public.arena_* fuera de las 12 RPCs públicas
DO $$
DECLARE
  v_proc record;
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
  v_sig text;
BEGIN
  FOR v_proc IN
    SELECT
      p.oid,
      p.proname,
      p.oid::regprocedure AS reg_proc,
      oidvectortypes(p.proargtypes) AS arg_types
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname LIKE 'arena\_%' ESCAPE '\'
  LOOP
    v_sig := v_proc.proname || '(' || COALESCE(v_proc.arg_types, '') || ')';
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated', v_proc.reg_proc);
    IF v_sig = ANY(v_public_sigs) THEN
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO anon, authenticated', v_proc.reg_proc);
    END IF;
  END LOOP;
END;
$$;

-- =============================================================================
-- 7. CORRECCIONES AL BANCO DE DESAFÍOS (SIN MODIFICAR 02_arena_bity_challenges_seed.sql)
-- =============================================================================

-- 7.1 rb_int_1: corregir optimal_blocks de 6 a 5 (coherente con la solución de 5 bloques)
UPDATE public.arena_challenges
SET public_config = jsonb_set(public_config, '{optimal_blocks}', '5'::jsonb),
    validation_spec = jsonb_set(validation_spec, '{optimal_blocks}', '5'::jsonb)
WHERE id = 'rb_int_1';

-- 7.2 rb_int_2: ajustar optimal_blocks de 9 a 14 (coherente con nivel intermedio sin ciclos anidados)
UPDATE public.arena_challenges
SET public_config = jsonb_set(public_config, '{optimal_blocks}', '14'::jsonb),
    validation_spec = jsonb_set(validation_spec, '{optimal_blocks}', '14'::jsonb)
WHERE id = 'rb_int_2';

-- 7.3 rp_ava_1: eliminar la fuga de la respuesta "12-3" en enunciado, placeholder y pista 3
UPDATE public.arena_challenges
SET prompt = 'Analizá este programa con repeticiones anidadas:\n\nREPETIR 3 VECES:\n    REPETIR 4 VECES:\n        AVANZAR\n    PINTAR\n    GIRAR DERECHA\n\n¿Cuántas veces se ejecuta la instrucción AVANZAR y cuántas veces se ejecuta PINTAR? (Escribí formato: avances-pintadas, ej: 8-2)',
    public_config = jsonb_set(public_config, '{placeholder}', '"Ej: 8-2"'::jsonb),
    hints = '["AVANZAR está dentro de ambos ciclos: multiplicá las vueltas del ciclo externo por las del ciclo interno.","PINTAR está únicamente dentro del ciclo externo (fuera del ciclo de 4).","Combiná ambos resultados con un guion en el orden avances-pintadas."]'::jsonb
WHERE id = 'rp_ava_1';

-- 7.4 rp_ava_3: declarar allowed_steps explícitos (coherente con public_config.allowed_blocks)
UPDATE public.arena_challenges
SET validation_spec = jsonb_set(validation_spec, '{allowed_steps}', '["forward","turn_right","turn_left","pintar"]'::jsonb)
WHERE id = 'rp_ava_3';

-- 7.5 pr_ava_5: ajustar pista 2 para guiar sin revelar literalmente la respuesta final
UPDATE public.arena_challenges
SET hints = '["Partiendo del Norte, 3 giros a la derecha te recorren Este → Sur → Oeste.","Ahora desde el Oeste aplicá 2 giros a la izquierda en sentido contrario, o calculá la diferencia neta: 3 derechas − 2 izquierdas."]'::jsonb
WHERE id = 'pr_ava_5';
