-- =============================================================================
-- ARENA BITY – SISTEMA DE JUEGOS EDUCATIVOS MULTIJUGADOR
-- Archivo 1 de 3: Esquema de Base de Datos, RLS, Realtime, Evaluadores y RPCs
-- Compatible con Supabase (PostgreSQL 15+)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =============================================================================
-- 1. TABLAS PRINCIPALES (Sin exponer secretos ni respuestas correctas)
-- =============================================================================

-- 1.1 Salas de juego multijugador
CREATE TABLE IF NOT EXISTS public.arena_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE CHECK (code ~ '^[A-Z]{2}-[0-9]{4}$'),
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 120),
  host_name text NOT NULL DEFAULT 'Docente' CHECK (char_length(trim(host_name)) BETWEEN 2 AND 60),
  game_type text NOT NULL CHECK (game_type IN ('robot_perdido', 'desafio_repeticiones', 'preguntas_relampago')),
  mode text NOT NULL CHECK (mode IN ('individual', 'teams', 'collaborative')),
  difficulty text NOT NULL CHECK (difficulty IN ('inicial', 'intermedio', 'avanzado')),
  max_participants integer NOT NULL DEFAULT 35 CHECK (max_participants BETWEEN 2 AND 100),
  time_limit_seconds integer NOT NULL DEFAULT 900 CHECK (time_limit_seconds BETWEEN 60 AND 7200),
  scoring_enabled boolean NOT NULL DEFAULT true,
  leaderboard_enabled boolean NOT NULL DEFAULT true,
  team_assignment_mode text NOT NULL DEFAULT 'auto' CHECK (team_assignment_mode IN ('auto', 'manual')),
  collaborative_target integer NOT NULL DEFAULT 10 CHECK (collaborative_target BETWEEN 1 AND 500),
  status text NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'active', 'paused', 'finished')),
  started_at timestamptz,
  paused_at timestamptz,
  accumulated_pause_seconds integer NOT NULL DEFAULT 0 CHECK (accumulated_pause_seconds >= 0),
  ends_at timestamptz,
  finished_at timestamptz,
  challenge_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 1.2 Secretos de sala (100% privados: nunca legibles directamente por anon)
CREATE TABLE IF NOT EXISTS public.arena_room_secrets (
  room_id uuid PRIMARY KEY REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  host_token_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 1.3 Equipos de una sala (para modalidad 'teams')
CREATE TABLE IF NOT EXISTS public.arena_teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  slug text NOT NULL CHECK (slug IN ('red', 'blue', 'green', 'yellow')),
  name text NOT NULL,
  color_hex text NOT NULL,
  score integer NOT NULL DEFAULT 0 CHECK (score >= 0),
  challenges_completed integer NOT NULL DEFAULT 0 CHECK (challenges_completed >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (room_id, slug)
);

-- 1.4 Participantes conectados en una sala (sin tokens secretos)
CREATE TABLE IF NOT EXISTS public.arena_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  team_id uuid REFERENCES public.arena_teams(id) ON DELETE SET NULL,
  display_name text NOT NULL CHECK (char_length(trim(display_name)) BETWEEN 2 AND 40),
  normalized_name text NOT NULL,
  avatar_color text NOT NULL DEFAULT '#38bdf8',
  is_connected boolean NOT NULL DEFAULT true,
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  score integer NOT NULL DEFAULT 0 CHECK (score >= 0),
  challenges_completed integer NOT NULL DEFAULT 0 CHECK (challenges_completed >= 0),
  total_attempts integer NOT NULL DEFAULT 0 CHECK (total_attempts >= 0),
  correct_attempts integer NOT NULL DEFAULT 0 CHECK (correct_attempts >= 0),
  wrong_attempts integer NOT NULL DEFAULT 0 CHECK (wrong_attempts >= 0),
  total_time_seconds integer NOT NULL DEFAULT 0 CHECK (total_time_seconds >= 0),
  badges jsonb NOT NULL DEFAULT '[]'::jsonb,
  joined_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (room_id, normalized_name)
);

-- 1.5 Secretos de sesión de participantes (100% privados)
CREATE TABLE IF NOT EXISTS public.arena_participant_secrets (
  participant_id uuid PRIMARY KEY REFERENCES public.arena_participants(id) ON DELETE CASCADE,
  room_id uuid NOT NULL REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  session_token_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 1.6 Banco oficial de desafíos en el servidor (RLS bloquea lectura directa de validation_spec)
CREATE TABLE IF NOT EXISTS public.arena_challenges (
  id text PRIMARY KEY,
  game_type text NOT NULL CHECK (game_type IN ('robot_perdido', 'desafio_repeticiones', 'preguntas_relampago')),
  difficulty text NOT NULL CHECK (difficulty IN ('inicial', 'intermedio', 'avanzado')),
  order_index integer NOT NULL DEFAULT 1,
  subtype text NOT NULL DEFAULT 'standard',
  topic text NOT NULL DEFAULT 'algoritmos',
  title text NOT NULL,
  prompt text NOT NULL,
  public_config jsonb NOT NULL DEFAULT '{}'::jsonb,
  hints jsonb NOT NULL DEFAULT '[]'::jsonb,
  validation_spec jsonb NOT NULL DEFAULT '{}'::jsonb,
  feedback_correct text NOT NULL DEFAULT '¡Excelente razonamiento! Resolviste el desafío correctamente.',
  feedback_explanation text NOT NULL DEFAULT '',
  base_points integer NOT NULL DEFAULT 100 CHECK (base_points >= 0),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 1.7 Entregas e intentos de los participantes (100% privadas; acceso vía RPC)
CREATE TABLE IF NOT EXISTS public.arena_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  participant_id uuid NOT NULL REFERENCES public.arena_participants(id) ON DELETE CASCADE,
  team_id uuid REFERENCES public.arena_teams(id) ON DELETE SET NULL,
  challenge_id text NOT NULL REFERENCES public.arena_challenges(id) ON DELETE RESTRICT,
  attempt_number integer NOT NULL CHECK (attempt_number >= 1),
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_correct boolean NOT NULL,
  is_first_solve boolean NOT NULL DEFAULT false,
  used_repeat boolean NOT NULL DEFAULT false,
  used_nested_repeat boolean NOT NULL DEFAULT false,
  blocks_used integer NOT NULL DEFAULT 0 CHECK (blocks_used >= 0),
  is_efficient boolean NOT NULL DEFAULT false,
  elapsed_seconds integer NOT NULL DEFAULT 0 CHECK (elapsed_seconds >= 0),
  points_awarded integer NOT NULL DEFAULT 0 CHECK (points_awarded >= 0),
  points_breakdown jsonb NOT NULL DEFAULT '{}'::jsonb,
  feedback_message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 1.8 Historial persistido de resultados finales por partida (acceso exclusivo del docente vía RPC)
CREATE TABLE IF NOT EXISTS public.arena_room_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL UNIQUE REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  room_code text NOT NULL,
  title text NOT NULL,
  game_type text NOT NULL,
  mode text NOT NULL,
  difficulty text NOT NULL,
  total_participants integer NOT NULL DEFAULT 0,
  completed_all_count integer NOT NULL DEFAULT 0,
  total_challenges_solved integer NOT NULL DEFAULT 0,
  total_correct_attempts integer NOT NULL DEFAULT 0,
  total_wrong_attempts integer NOT NULL DEFAULT 0,
  collaborative_goal_reached boolean,
  summary_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  finalized_at timestamptz NOT NULL DEFAULT now()
);

-- 1.9 Flujo liviano de eventos públicos de sala para Realtime
CREATE TABLE IF NOT EXISTS public.arena_room_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id uuid NOT NULL REFERENCES public.arena_rooms(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- =============================================================================
-- 2. ÍNDICES DE RENDIMIENTO
-- =============================================================================

CREATE INDEX IF NOT EXISTS idx_arena_rooms_code ON public.arena_rooms (code);
CREATE INDEX IF NOT EXISTS idx_arena_rooms_status ON public.arena_rooms (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_arena_teams_room ON public.arena_teams (room_id);
CREATE INDEX IF NOT EXISTS idx_arena_participants_room ON public.arena_participants (room_id);
CREATE INDEX IF NOT EXISTS idx_arena_participants_team ON public.arena_participants (team_id);
CREATE INDEX IF NOT EXISTS idx_arena_participants_rank ON public.arena_participants (room_id, score DESC, challenges_completed DESC);
CREATE INDEX IF NOT EXISTS idx_arena_participant_secrets_room ON public.arena_participant_secrets (room_id);
CREATE INDEX IF NOT EXISTS idx_arena_challenges_lookup ON public.arena_challenges (game_type, difficulty, order_index) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_arena_submissions_room_part_ch ON public.arena_submissions (room_id, participant_id, challenge_id);
CREATE INDEX IF NOT EXISTS idx_arena_submissions_room_ch ON public.arena_submissions (room_id, challenge_id);
CREATE INDEX IF NOT EXISTS idx_arena_room_events_room ON public.arena_room_events (room_id, id DESC);
CREATE INDEX IF NOT EXISTS idx_arena_room_results_code ON public.arena_room_results (room_code, finalized_at DESC);

-- Trigger automático para updated_at en arena_rooms
CREATE OR REPLACE FUNCTION public.arena_set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_arena_rooms_updated_at ON public.arena_rooms;
CREATE TRIGGER trg_arena_rooms_updated_at
  BEFORE UPDATE ON public.arena_rooms
  FOR EACH ROW
  EXECUTE FUNCTION public.arena_set_updated_at();

-- =============================================================================
-- 3. ROW LEVEL SECURITY (RLS) ESTRICTA
-- Ninguna tabla permite INSERT, UPDATE ni DELETE directos desde anon/authenticated.
-- Las tablas sensibles (secrets, challenges, submissions, results) tampoco permiten SELECT directo.
-- =============================================================================

ALTER TABLE public.arena_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_room_secrets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_participant_secrets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_room_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arena_room_events ENABLE ROW LEVEL SECURITY;

-- Revocar escritura directa a clientes públicos en todas las tablas
REVOKE INSERT, UPDATE, DELETE ON
  public.arena_rooms,
  public.arena_room_secrets,
  public.arena_teams,
  public.arena_participants,
  public.arena_participant_secrets,
  public.arena_challenges,
  public.arena_submissions,
  public.arena_room_results,
  public.arena_room_events
FROM anon, authenticated;

-- Revocar incluso SELECT en tablas privadas/sensibles
REVOKE SELECT ON
  public.arena_room_secrets,
  public.arena_participant_secrets,
  public.arena_challenges,
  public.arena_submissions,
  public.arena_room_results
FROM anon, authenticated;

-- Permitir SELECT solo en tablas de estado público en vivo (requerido por Supabase Realtime postgres_changes)
GRANT SELECT ON
  public.arena_rooms,
  public.arena_teams,
  public.arena_participants,
  public.arena_room_events
TO anon, authenticated;

-- Políticas de lectura en tiempo real (acotadas a salas activas/recientes, sin secretos)
DROP POLICY IF EXISTS arena_rooms_realtime_select ON public.arena_rooms;
CREATE POLICY arena_rooms_realtime_select
  ON public.arena_rooms
  FOR SELECT
  TO anon, authenticated
  USING (status IN ('waiting', 'active', 'paused') OR finished_at >= now() - interval '6 hours');

DROP POLICY IF EXISTS arena_teams_realtime_select ON public.arena_teams;
CREATE POLICY arena_teams_realtime_select
  ON public.arena_teams
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.arena_rooms r
      WHERE r.id = arena_teams.room_id
        AND (r.status IN ('waiting', 'active', 'paused') OR r.finished_at >= now() - interval '6 hours')
    )
  );

DROP POLICY IF EXISTS arena_participants_realtime_select ON public.arena_participants;
CREATE POLICY arena_participants_realtime_select
  ON public.arena_participants
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.arena_rooms r
      WHERE r.id = arena_participants.room_id
        AND (r.status IN ('waiting', 'active', 'paused') OR r.finished_at >= now() - interval '6 hours')
    )
  );

DROP POLICY IF EXISTS arena_room_events_realtime_select ON public.arena_room_events;
CREATE POLICY arena_room_events_realtime_select
  ON public.arena_room_events
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.arena_rooms r
      WHERE r.id = arena_room_events.room_id
        AND (r.status IN ('waiting', 'active', 'paused') OR r.finished_at >= now() - interval '6 hours')
    )
  );

-- =============================================================================
-- 4. PUBLICACIÓN DE SUPABASE REALTIME (Idempotente)
-- =============================================================================

ALTER TABLE public.arena_rooms REPLICA IDENTITY FULL;
ALTER TABLE public.arena_teams REPLICA IDENTITY FULL;
ALTER TABLE public.arena_participants REPLICA IDENTITY FULL;
ALTER TABLE public.arena_room_events REPLICA IDENTITY FULL;

DO $$
DECLARE
  v_tbl text;
BEGIN
  FOREACH v_tbl IN ARRAY ARRAY['arena_rooms', 'arena_teams', 'arena_participants', 'arena_room_events']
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
-- 5. FUNCIONES AUXILIARES DE SEGURIDAD Y CÓDIGOS DE SALA
-- =============================================================================

CREATE OR REPLACE FUNCTION public.arena_sha256(p_text text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public, extensions
AS $$
  SELECT encode(digest(convert_to(COALESCE(p_text, ''), 'UTF8'), 'sha256'), 'hex');
$$;

CREATE OR REPLACE FUNCTION public.arena_normalize_name(p_name text)
RETURNS text
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT lower(regexp_replace(trim(COALESCE(p_name, '')), '\s+', ' ', 'g'));
$$;

CREATE OR REPLACE FUNCTION public.arena_generate_room_code(p_game_type text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_prefix text;
  v_num integer;
  v_code text;
  v_try integer := 0;
BEGIN
  v_prefix := CASE p_game_type
    WHEN 'robot_perdido' THEN 'RB'
    WHEN 'desafio_repeticiones' THEN 'RP'
    WHEN 'preguntas_relampago' THEN 'PR'
    ELSE 'AB'
  END;

  LOOP
    v_try := v_try + 1;
    v_num := 1000 + floor(random() * 9000)::integer;
    v_code := v_prefix || '-' || v_num::text;
    EXIT WHEN NOT EXISTS (SELECT 1 FROM public.arena_rooms WHERE code = v_code);
    IF v_try > 40 THEN
      RAISE EXCEPTION 'No se pudo generar un código de sala único';
    END IF;
  END LOOP;

  RETURN v_code;
END;
$$;

CREATE OR REPLACE FUNCTION public.arena_verify_host(p_room_code text, p_host_token text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_room_id uuid;
BEGIN
  IF p_room_code IS NULL OR p_host_token IS NULL OR char_length(trim(p_host_token)) < 16 THEN
    RETURN NULL;
  END IF;

  SELECT r.id INTO v_room_id
  FROM public.arena_rooms r
  JOIN public.arena_room_secrets s ON s.room_id = r.id
  WHERE r.code = upper(trim(p_room_code))
    AND s.host_token_hash = public.arena_sha256(p_host_token);

  RETURN v_room_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.arena_verify_participant(p_room_code text, p_session_token text)
RETURNS TABLE(room_id uuid, participant_id uuid, team_id uuid)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  IF p_room_code IS NULL OR p_session_token IS NULL OR char_length(trim(p_session_token)) < 16 THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT r.id, p.id, p.team_id
  FROM public.arena_rooms r
  JOIN public.arena_participants p ON p.room_id = r.id
  JOIN public.arena_participant_secrets ps ON ps.participant_id = p.id
  WHERE r.code = upper(trim(p_room_code))
    AND ps.session_token_hash = public.arena_sha256(p_session_token);
END;
$$;

-- =============================================================================
-- 6. MOTORES EVALUADORES SERVER-SIDE (Validación real en PostgreSQL)
-- =============================================================================

-- 6.1 Expansor recursivo de bloques para Robot Perdido y Desafío de Repeticiones
CREATE OR REPLACE FUNCTION public.arena_expand_blocks(
  p_blocks jsonb,
  p_depth integer DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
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
    v_type := lower(trim(COALESCE(v_item->>'type', '')));
    v_blocks_count := v_blocks_count + 1;

    IF v_type = 'repeat' THEN
      BEGIN
        v_times := COALESCE((v_item->>'times')::integer, 0);
      EXCEPTION WHEN OTHERS THEN
        v_times := 0;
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

      v_sub := public.arena_expand_blocks(v_children, p_depth + 1);
      IF NOT COALESCE((v_sub->>'ok')::boolean, false) THEN
        RETURN v_sub;
      END IF;

      v_blocks_count := v_blocks_count + COALESCE((v_sub->>'blocks_used')::integer, 0);

      IF v_times >= 2 AND jsonb_array_length(v_sub->'steps') > 0 THEN
        v_used_repeat := true;
        IF p_depth >= 1 OR COALESCE((v_sub->>'used_repeat')::boolean, false) THEN
          v_used_nested := true;
        END IF;
      END IF;
      IF COALESCE((v_sub->>'used_nested_repeat')::boolean, false) THEN
        v_used_nested := true;
      END IF;

      FOR v_i IN 1..v_times LOOP
        v_steps := v_steps || (v_sub->'steps');
        IF jsonb_array_length(v_steps) > 250 THEN
          RETURN jsonb_build_object(
            'ok', false, 'error', 'El programa supera el límite de 250 pasos ejecutados. Revisá tus repeticiones.',
            'steps', '[]'::jsonb, 'blocks_used', v_blocks_count, 'used_repeat', v_used_repeat, 'used_nested_repeat', v_used_nested
          );
        END IF;
      END LOOP;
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

-- 6.2 Evaluador de JUEGO 1: EL ROBOT PERDIDO
CREATE OR REPLACE FUNCTION public.arena_eval_robot_program(
  p_spec jsonb,
  p_payload jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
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
  v_optimal integer := COALESCE((p_spec->>'optimal_blocks')::integer, 999);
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
    'is_efficient', (v_blocks_used <= v_optimal)
  );
END;
$$;

-- 6.3 Evaluador de JUEGO 2: EL DESAFÍO DE LAS REPETICIONES (6 tipos de ejercicios)
CREATE OR REPLACE FUNCTION public.arena_eval_repeat_challenge(
  p_spec jsonb,
  p_payload jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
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
  v_optimal integer := COALESCE((p_spec->>'optimal_blocks')::integer, 999);
  -- Variables para modo grilla (AVANZAR, SALTAR, GIRAR, PINTAR, ESPERAR)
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
  -- MODO A: Identificación / Predicción (Tipos 1 y 3)
  IF v_eval_mode = 'choice_or_value' THEN
    v_answer := lower(trim(COALESCE(p_payload->>'answer', '')));
    IF v_answer = '' THEN
      RETURN jsonb_build_object('is_correct', false, 'feedback', 'Seleccioná o escribí una respuesta antes de enviar.', 'blocks_used', 0, 'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false);
    END IF;

    FOR v_expected IN SELECT lower(trim(jsonb_array_elements_text(COALESCE(p_spec->'accepted_answers', '[]'::jsonb))))
    LOOP
      IF v_answer = v_expected THEN
        RETURN jsonb_build_object(
          'is_correct', true,
          'feedback', COALESCE(p_spec->>'success_feedback', '¡Correcto! Interpretaste el ciclo con precisión.'),
          'blocks_used', 1,
          'used_repeat', true,
          'used_nested_repeat', COALESCE((p_spec->>'is_nested_topic')::boolean, false),
          'is_efficient', true
        );
      END IF;
    END LOOP;

    RETURN jsonb_build_object(
      'is_correct', false,
      'feedback', COALESCE(p_spec->>'error_feedback', 'Esa respuesta no coincide con la ejecución real del ciclo. Contá cuántas veces se repite cada bloque interno.'),
      'blocks_used', 1, 'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false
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

  -- MODO B: Validación de secuencia exacta de acciones ejecutadas (ej. REPETIR 5 VECES { SALTAR }, refactorizaciones, etc.)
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
      'is_efficient', (v_blocks_used <= v_optimal)
    );
  END IF;

  -- MODO C: Simulación en tablero con AVANZAR, SALTAR, GIRAR, PINTAR y ESPERAR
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

  -- Comprobar casillas pintadas objetivo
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
    'is_efficient', (v_blocks_used <= v_optimal)
  );
END;
$$;

-- 6.4 Evaluador de JUEGO 3: PREGUNTAS RELÁMPAGO
CREATE OR REPLACE FUNCTION public.arena_eval_quiz_answer(
  p_spec jsonb,
  p_payload jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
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
        'blocks_used', 1,
        'used_repeat', COALESCE((p_spec->>'is_repeat_topic')::boolean, false),
        'used_nested_repeat', COALESCE((p_spec->>'is_nested_topic')::boolean, false),
        'is_efficient', true
      );
    END IF;
  END LOOP;

  RETURN jsonb_build_object(
    'is_correct', false,
    'feedback', 'Respuesta incorrecta. Revisá la pista y analizá paso a paso qué hace el algoritmo.',
    'blocks_used', 1, 'used_repeat', false, 'used_nested_repeat', false, 'is_efficient', false
  );
END;
$$;

-- =============================================================================
-- 7. FUNCIÓN INTERNA PARA SNAPSHOT DE RESULTADOS FINALES
-- =============================================================================

CREATE OR REPLACE FUNCTION public.arena_build_room_summary(p_room_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_room public.arena_rooms%ROWTYPE;
  v_total_challenges integer;
  v_participants jsonb;
  v_teams jsonb;
  v_challenge_stats jsonb;
  v_total_solved integer;
  v_completed_all integer;
  v_total_correct integer;
  v_total_wrong integer;
BEGIN
  SELECT * INTO v_room FROM public.arena_rooms WHERE id = p_room_id;
  v_total_challenges := COALESCE(jsonb_array_length(v_room.challenge_ids), 0);

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'participant_id', p.id,
      'display_name', p.display_name,
      'team_id', p.team_id,
      'team_name', t.name,
      'team_color', t.color_hex,
      'score', p.score,
      'challenges_completed', p.challenges_completed,
      'total_attempts', p.total_attempts,
      'correct_attempts', p.correct_attempts,
      'wrong_attempts', p.wrong_attempts,
      'total_time_seconds', p.total_time_seconds,
      'badges', p.badges,
      'completed_all', (v_total_challenges > 0 AND p.challenges_completed >= v_total_challenges)
    ) ORDER BY p.score DESC, p.challenges_completed DESC, p.wrong_attempts ASC, p.total_time_seconds ASC
  ), '[]'::jsonb)
  INTO v_participants
  FROM public.arena_participants p
  LEFT JOIN public.arena_teams t ON t.id = p.team_id
  WHERE p.room_id = p_room_id;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'team_id', t.id,
      'slug', t.slug,
      'name', t.name,
      'color_hex', t.color_hex,
      'score', t.score,
      'challenges_completed', t.challenges_completed,
      'member_count', (SELECT count(*) FROM public.arena_participants p2 WHERE p2.team_id = t.id)
    ) ORDER BY t.score DESC, t.challenges_completed DESC
  ), '[]'::jsonb)
  INTO v_teams
  FROM public.arena_teams t
  WHERE t.room_id = p_room_id;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'challenge_id', c.id,
      'title', c.title,
      'topic', c.topic,
      'subtype', c.subtype,
      'total_attempts', COALESCE(st.total_attempts, 0),
      'correct_attempts', COALESCE(st.correct_attempts, 0),
      'wrong_attempts', COALESCE(st.wrong_attempts, 0),
      'unique_solvers', COALESCE(st.unique_solvers, 0),
      'error_rate_pct', CASE
        WHEN COALESCE(st.total_attempts, 0) = 0 THEN 0
        ELSE round((st.wrong_attempts::numeric / st.total_attempts::numeric) * 100, 1)
      END
    ) ORDER BY
      CASE WHEN COALESCE(st.total_attempts, 0) = 0 THEN -1 ELSE (st.wrong_attempts::numeric / st.total_attempts::numeric) END DESC,
      COALESCE(st.wrong_attempts, 0) DESC
  ), '[]'::jsonb)
  INTO v_challenge_stats
  FROM jsonb_array_elements_text(v_room.challenge_ids) WITH ORDINALITY AS cid(id_val, ord)
  JOIN public.arena_challenges c ON c.id = cid.id_val
  LEFT JOIN (
    SELECT
      challenge_id,
      count(*) AS total_attempts,
      count(*) FILTER (WHERE is_correct) AS correct_attempts,
      count(*) FILTER (WHERE NOT is_correct) AS wrong_attempts,
      count(DISTINCT participant_id) FILTER (WHERE is_correct) AS unique_solvers
    FROM public.arena_submissions
    WHERE room_id = p_room_id
    GROUP BY challenge_id
  ) st ON st.challenge_id = c.id;

  SELECT
    COALESCE(sum(challenges_completed), 0),
    count(*) FILTER (WHERE v_total_challenges > 0 AND challenges_completed >= v_total_challenges),
    COALESCE(sum(correct_attempts), 0),
    COALESCE(sum(wrong_attempts), 0)
  INTO v_total_solved, v_completed_all, v_total_correct, v_total_wrong
  FROM public.arena_participants
  WHERE room_id = p_room_id;

  RETURN jsonb_build_object(
    'total_participants', (SELECT count(*) FROM public.arena_participants WHERE room_id = p_room_id),
    'total_challenges_in_room', v_total_challenges,
    'completed_all_count', COALESCE(v_completed_all, 0),
    'total_challenges_solved', COALESCE(v_total_solved, 0),
    'total_correct_attempts', COALESCE(v_total_correct, 0),
    'total_wrong_attempts', COALESCE(v_total_wrong, 0),
    'collaborative_target', v_room.collaborative_target,
    'collaborative_goal_reached', CASE
      WHEN v_room.mode = 'collaborative' THEN (COALESCE(v_total_solved, 0) >= v_room.collaborative_target)
      ELSE NULL
    END,
    'participants', v_participants,
    'teams', v_teams,
    'challenge_difficulty_stats', v_challenge_stats
  );
END;
$$;

-- =============================================================================
-- 8. FUNCIONES RPC SEGURAS PARA DOCENTE Y ESTUDIANTES
-- =============================================================================

-- 8.1 Crear sala (Docente)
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
SET search_path = public, extensions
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
    RAISE EXCEPTION 'No hay desafíos cargados para el juego % y dificultad %. Ejecutá primero 02_arena_bity_challenges_seed.sql.', p_game_type, p_difficulty;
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
  VALUES (v_room.id, 'room_created', jsonb_build_object('code', v_room.code, 'title', v_room.title));

  RETURN jsonb_build_object(
    'ok', true,
    'room', to_jsonb(v_room),
    'host_token', v_host_token,
    'teams', v_teams,
    'server_now', now()
  );
END;
$$;

-- 8.2 Control de partida por el Docente (start, pause, resume, finish)
CREATE OR REPLACE FUNCTION public.arena_teacher_control(
  p_room_code text,
  p_host_token text,
  p_action text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_room_id uuid;
  v_room public.arena_rooms%ROWTYPE;
  v_pause_delta integer;
  v_summary jsonb;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Credencial docente inválida para esta sala.');
  END IF;

  SELECT * INTO v_room FROM public.arena_rooms WHERE id = v_room_id FOR UPDATE;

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

  ELSIF p_action = 'pause' THEN
    IF v_room.status <> 'active' THEN
      RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_STATE', 'message', 'Solo se puede pausar una partida activa.');
    END IF;
    UPDATE public.arena_rooms
    SET status = 'paused',
        paused_at = now()
    WHERE id = v_room_id
    RETURNING * INTO v_room;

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

  ELSIF p_action = 'finish' THEN
    UPDATE public.arena_rooms
    SET status = 'finished',
        paused_at = NULL,
        finished_at = COALESCE(finished_at, now())
    WHERE id = v_room_id
    RETURNING * INTO v_room;

    v_summary := public.arena_build_room_summary(v_room_id);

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
      now()
    )
    ON CONFLICT (room_id) DO UPDATE SET
      total_participants = EXCLUDED.total_participants,
      completed_all_count = EXCLUDED.completed_all_count,
      total_challenges_solved = EXCLUDED.total_challenges_solved,
      total_correct_attempts = EXCLUDED.total_correct_attempts,
      total_wrong_attempts = EXCLUDED.total_wrong_attempts,
      collaborative_goal_reached = EXCLUDED.collaborative_goal_reached,
      summary_json = EXCLUDED.summary_json,
      finalized_at = now();
  ELSE
    RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_ACTION', 'message', 'Acción no válida.');
  END IF;

  INSERT INTO public.arena_room_events (room_id, event_type, payload)
  VALUES (v_room_id, 'room_' || p_action, jsonb_build_object('status', v_room.status, 'ends_at', v_room.ends_at));

  RETURN jsonb_build_object(
    'ok', true,
    'room', to_jsonb(v_room),
    'server_now', now()
  );
END;
$$;

-- 8.3 Asignar equipo manualmente (Docente)
CREATE OR REPLACE FUNCTION public.arena_assign_team(
  p_room_code text,
  p_host_token text,
  p_participant_id uuid,
  p_team_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_room_id uuid;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Credencial docente inválida.');
  END IF;

  IF p_team_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.arena_teams WHERE id = p_team_id AND room_id = v_room_id
  ) THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'TEAM_NOT_FOUND', 'message', 'El equipo indicado no pertenece a esta sala.');
  END IF;

  UPDATE public.arena_participants
  SET team_id = p_team_id
  WHERE id = p_participant_id AND room_id = v_room_id;

  -- Recalcular totales de todos los equipos de la sala
  UPDATE public.arena_teams t
  SET score = COALESCE((SELECT sum(p.score) FROM public.arena_participants p WHERE p.team_id = t.id), 0),
      challenges_completed = COALESCE((SELECT sum(p.challenges_completed) FROM public.arena_participants p WHERE p.team_id = t.id), 0)
  WHERE t.room_id = v_room_id;

  INSERT INTO public.arena_room_events (room_id, event_type, payload)
  VALUES (v_room_id, 'teams_updated', jsonb_build_object('participant_id', p_participant_id, 'team_id', p_team_id));

  RETURN jsonb_build_object('ok', true);
END;
$$;

-- 8.4 Distribución automática balanceada de equipos (Docente)
CREATE OR REPLACE FUNCTION public.arena_auto_balance_teams(
  p_room_code text,
  p_host_token text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_room_id uuid;
  v_team_ids uuid[];
  v_team_count integer;
  v_p record;
  v_idx integer := 0;
BEGIN
  v_room_id := public.arena_verify_host(p_room_code, p_host_token);
  IF v_room_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Credencial docente inválida.');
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

-- 8.5 Ingreso de estudiante a una sala (sin cuenta, validando nombre único y sesión)
CREATE OR REPLACE FUNCTION public.arena_join_room(
  p_room_code text,
  p_display_name text,
  p_existing_token text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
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

  -- Si el estudiante trae un token previo válido para esta misma sala, reconectar sin duplicarlo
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

  -- Validar nombre único en la sala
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

  -- Asignación automática de equipo balanceada si corresponde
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

  INSERT INTO public.arena_participants (
    room_id, team_id, display_name, normalized_name, avatar_color, is_connected, last_seen_at
  )
  VALUES (
    v_room.id, v_assigned_team, v_clean_name, v_norm_name, v_color, true, now()
  )
  RETURNING * INTO v_participant;

  INSERT INTO public.arena_participant_secrets (participant_id, room_id, session_token_hash)
  VALUES (v_participant.id, v_room.id, public.arena_sha256(v_session_token));

  INSERT INTO public.arena_room_events (room_id, event_type, payload)
  VALUES (v_room.id, 'participant_joined', jsonb_build_object('participant_id', v_participant.id, 'display_name', v_participant.display_name));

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

-- 8.6 Heartbeat / Estado de conexión del estudiante
CREATE OR REPLACE FUNCTION public.arena_heartbeat(
  p_room_code text,
  p_session_token text,
  p_is_connected boolean DEFAULT true
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_auth record;
BEGIN
  SELECT * INTO v_auth FROM public.arena_verify_participant(p_room_code, p_session_token);
  IF v_auth.participant_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED');
  END IF;

  UPDATE public.arena_participants
  SET is_connected = COALESCE(p_is_connected, true),
      last_seen_at = now()
  WHERE id = v_auth.participant_id;

  RETURN jsonb_build_object('ok', true, 'server_now', now());
END;
$$;

-- 8.7 Obtener estado sincronizado completo de la sala (respeta privacidad y leaderboard_enabled)
CREATE OR REPLACE FUNCTION public.arena_get_room_state(
  p_room_code text,
  p_session_token text DEFAULT NULL,
  p_host_token text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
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
  v_show_scores boolean;
BEGIN
  SELECT * INTO v_room FROM public.arena_rooms WHERE code = upper(trim(COALESCE(p_room_code, '')));
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'ROOM_NOT_FOUND', 'message', 'Sala no encontrada.');
  END IF;

  IF p_host_token IS NOT NULL AND public.arena_verify_host(v_room.code, p_host_token) = v_room.id THEN
    v_is_host := true;
  END IF;

  IF NOT v_is_host AND p_session_token IS NOT NULL THEN
    SELECT * INTO v_auth FROM public.arena_verify_participant(v_room.code, p_session_token);
    v_my_participant_id := v_auth.participant_id;
  END IF;

  IF NOT v_is_host AND v_my_participant_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNAUTHORIZED', 'message', 'Sesión no autorizada para esta sala.');
  END IF;

  -- Auto-finalizar si el tiempo expiró mientras estaba activa
  IF v_room.status = 'active' AND v_room.ends_at IS NOT NULL AND now() >= v_room.ends_at THEN
    UPDATE public.arena_rooms
    SET status = 'finished', finished_at = now()
    WHERE id = v_room.id
    RETURNING * INTO v_room;

    INSERT INTO public.arena_room_results (
      room_id, room_code, title, game_type, mode, difficulty,
      total_participants, completed_all_count, total_challenges_solved,
      total_correct_attempts, total_wrong_attempts, collaborative_goal_reached,
      summary_json, finalized_at
    )
    SELECT
      v_room.id, v_room.code, v_room.title, v_room.game_type, v_room.mode, v_room.difficulty,
      (s->>'total_participants')::integer,
      (s->>'completed_all_count')::integer,
      (s->>'total_challenges_solved')::integer,
      (s->>'total_correct_attempts')::integer,
      (s->>'total_wrong_attempts')::integer,
      CASE WHEN s->'collaborative_goal_reached' = 'null'::jsonb THEN NULL ELSE (s->>'collaborative_goal_reached')::boolean END,
      s,
      now()
    FROM (SELECT public.arena_build_room_summary(v_room.id) AS s) sub
    ON CONFLICT (room_id) DO NOTHING;
  END IF;

  v_remaining_seconds := CASE
    WHEN v_room.status = 'waiting' THEN v_room.time_limit_seconds
    WHEN v_room.status = 'active' THEN GREATEST(0, floor(EXTRACT(EPOCH FROM (v_room.ends_at - now())))::integer)
    WHEN v_room.status = 'paused' THEN GREATEST(0, floor(EXTRACT(EPOCH FROM (v_room.ends_at - COALESCE(v_room.paused_at, now()))))::integer)
    ELSE 0
  END;

  v_show_scores := v_is_host OR (v_room.scoring_enabled AND v_room.leaderboard_enabled);

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'id', p.id,
      'display_name', p.display_name,
      'team_id', p.team_id,
      'avatar_color', p.avatar_color,
      'is_connected', p.is_connected,
      'last_seen_at', p.last_seen_at,
      'score', CASE WHEN v_show_scores OR p.id = v_my_participant_id THEN p.score ELSE NULL END,
      'challenges_completed', p.challenges_completed,
      'total_attempts', CASE WHEN v_is_host OR p.id = v_my_participant_id THEN p.total_attempts ELSE NULL END,
      'correct_attempts', CASE WHEN v_is_host OR p.id = v_my_participant_id THEN p.correct_attempts ELSE NULL END,
      'wrong_attempts', CASE WHEN v_is_host OR p.id = v_my_participant_id THEN p.wrong_attempts ELSE NULL END,
      'badges', p.badges,
      'is_me', (p.id = v_my_participant_id)
    ) ORDER BY
      CASE WHEN v_show_scores THEN p.score ELSE 0 END DESC,
      p.challenges_completed DESC,
      p.joined_at ASC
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
      'score', CASE WHEN v_show_scores THEN t.score ELSE NULL END,
      'challenges_completed', t.challenges_completed
    ) ORDER BY t.score DESC, t.challenges_completed DESC, t.created_at ASC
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
    'collaborative_solved', v_collab_solved,
    'collaborative_target', v_room.collaborative_target,
    'server_now', now()
  );
END;
$$;

-- 8.8 Obtener desafíos públicos de la sala (NUNCA devuelve validation_spec)
CREATE OR REPLACE FUNCTION public.arena_get_room_challenges(
  p_room_code text,
  p_session_token text DEFAULT NULL,
  p_host_token text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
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

-- 8.9 Enviar intento de resolución (Validación + Puntaje + Insignias 100% server-side)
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
SET search_path = public, extensions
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
  v_base_pts integer := 0;
  v_eff_pts integer := 0;
  v_noerr_pts integer := 0;
  v_rep_pts integer := 0;
  v_total_pts integer := 0;
  v_breakdown jsonb := '{}'::jsonb;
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

  IF v_room.ends_at IS NOT NULL AND now() > v_room.ends_at THEN
    UPDATE public.arena_rooms SET status = 'finished', finished_at = now() WHERE id = v_room.id;
    RETURN jsonb_build_object('ok', false, 'error_code', 'TIME_EXPIRED', 'message', 'Se terminó el tiempo de la partida.');
  END IF;

  IF NOT (v_room.challenge_ids ? p_challenge_id) THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'INVALID_CHALLENGE', 'message', 'Ese desafío no pertenece a esta sala.');
  END IF;

  SELECT * INTO v_challenge FROM public.arena_challenges WHERE id = p_challenge_id;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error_code', 'CHALLENGE_NOT_FOUND', 'message', 'Desafío no encontrado.');
  END IF;

  -- Ejecutar evaluador real según el juego
  IF v_challenge.game_type = 'robot_perdido' THEN
    v_eval := public.arena_eval_robot_program(v_challenge.validation_spec, COALESCE(p_payload, '{}'::jsonb));
  ELSIF v_challenge.game_type = 'desafio_repeticiones' THEN
    v_eval := public.arena_eval_repeat_challenge(v_challenge.validation_spec, COALESCE(p_payload, '{}'::jsonb));
  ELSIF v_challenge.game_type = 'preguntas_relampago' THEN
    v_eval := public.arena_eval_quiz_answer(v_challenge.validation_spec, COALESCE(p_payload, '{}'::jsonb));
  ELSE
    RETURN jsonb_build_object('ok', false, 'error_code', 'UNSUPPORTED_GAME');
  END IF;

  v_is_correct := COALESCE((v_eval->>'is_correct')::boolean, false);
  v_used_repeat := COALESCE((v_eval->>'used_repeat')::boolean, false);
  v_used_nested := COALESCE((v_eval->>'used_nested_repeat')::boolean, false);
  v_blocks_used := COALESCE((v_eval->>'blocks_used')::integer, 0);
  v_is_efficient := COALESCE((v_eval->>'is_efficient')::boolean, false);
  v_feedback := COALESCE(v_eval->>'feedback', '');

  SELECT count(*) + 1, COALESCE(bool_or(is_correct), false)
  INTO v_attempt_num, v_already_solved
  FROM public.arena_submissions
  WHERE room_id = v_room.id
    AND participant_id = v_auth.participant_id
    AND challenge_id = v_challenge.id;

  v_is_first_solve := (v_is_correct AND NOT v_already_solved);

  -- Calcular puntuación segura solo en el primer acierto del desafío (y si scoring_enabled)
  IF v_is_first_solve AND v_room.scoring_enabled THEN
    v_base_pts := v_challenge.base_points;
    IF v_is_efficient THEN v_eff_pts := 30; END IF;
    IF v_attempt_num = 1 THEN v_noerr_pts := 25; END IF;
    IF v_used_nested THEN
      v_rep_pts := 35;
    ELSIF v_used_repeat THEN
      v_rep_pts := 20;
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
    v_blocks_used, v_is_efficient, GREATEST(0, LEAST(7200, COALESCE(p_elapsed_seconds, 0))),
    v_total_pts, v_breakdown, v_feedback
  );

  -- Actualizar estadísticas del participante
  SELECT badges INTO v_old_badges FROM public.arena_participants WHERE id = v_auth.participant_id;

  UPDATE public.arena_participants
  SET score = score + v_total_pts,
      challenges_completed = challenges_completed + CASE WHEN v_is_first_solve THEN 1 ELSE 0 END,
      total_attempts = total_attempts + 1,
      correct_attempts = correct_attempts + CASE WHEN v_is_correct THEN 1 ELSE 0 END,
      wrong_attempts = wrong_attempts + CASE WHEN NOT v_is_correct THEN 1 ELSE 0 END,
      total_time_seconds = total_time_seconds + CASE WHEN v_is_first_solve THEN GREATEST(0, LEAST(7200, COALESCE(p_elapsed_seconds, 0))) ELSE 0 END,
      is_connected = true,
      last_seen_at = now()
  WHERE id = v_auth.participant_id
  RETURNING * INTO v_participant;

  -- Recalcular insignias educativas server-side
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

  -- Actualizar acumulados del equipo si corresponde
  IF v_room.mode = 'teams' AND v_participant.team_id IS NOT NULL AND v_is_first_solve THEN
    UPDATE public.arena_teams
    SET score = score + v_total_pts,
        challenges_completed = challenges_completed + 1
    WHERE id = v_participant.team_id;
  END IF;

  -- Calcular progreso colaborativo y emitir evento en tiempo real
  IF v_is_first_solve THEN
    SELECT COALESCE(sum(challenges_completed), 0) INTO v_collab_solved
    FROM public.arena_participants WHERE room_id = v_room.id;

    INSERT INTO public.arena_room_events (room_id, event_type, payload)
    VALUES (
      v_room.id,
      'challenge_solved',
      jsonb_build_object(
        'participant_id', v_participant.id,
        'display_name', v_participant.display_name,
        'team_id', v_participant.team_id,
        'challenge_id', v_challenge.id,
        'collaborative_solved', v_collab_solved,
        'collaborative_goal_reached', (v_room.mode = 'collaborative' AND v_collab_solved >= v_room.collaborative_target)
      )
    );
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'is_correct', v_is_correct,
    'is_first_solve', v_is_first_solve,
    'attempt_number', v_attempt_num,
    'feedback', CASE WHEN v_is_correct THEN COALESCE(NULLIF(v_challenge.feedback_correct, ''), v_feedback) ELSE v_feedback END,
    'explanation', CASE WHEN v_is_correct OR v_challenge.game_type = 'preguntas_relampago' THEN v_challenge.feedback_explanation ELSE '' END,
    'points_awarded', v_total_pts,
    'points_breakdown', v_breakdown,
    'used_repeat', v_used_repeat,
    'used_nested_repeat', v_used_nested,
    'is_efficient', v_is_efficient,
    'participant', to_jsonb(v_participant)
  );
END;
$$;

-- 8.10 Informe completo de resultados para el Docente
CREATE OR REPLACE FUNCTION public.arena_get_teacher_report(
  p_room_code text,
  p_host_token text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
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
  v_summary := public.arena_build_room_summary(v_room_id);

  RETURN jsonb_build_object(
    'ok', true,
    'room', to_jsonb(v_room),
    'summary', v_summary,
    'server_now', now()
  );
END;
$$;

-- 8.11 Detalle completo de desempeño de un estudiante específico (Docente)
CREATE OR REPLACE FUNCTION public.arena_get_participant_detail(
  p_room_code text,
  p_host_token text,
  p_participant_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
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

-- 8.12 Consultar historial persistido de partidas del docente (autenticado por lista de host_tokens locales)
CREATE OR REPLACE FUNCTION public.arena_list_teacher_history(
  p_host_tokens jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_hashes text[];
  v_results jsonb;
BEGIN
  IF p_host_tokens IS NULL OR jsonb_typeof(p_host_tokens) <> 'array' THEN
    RETURN jsonb_build_object('ok', true, 'history', '[]'::jsonb);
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
-- 9. PERMISOS DE EJECUCIÓN DE RPCs (Solo interfaz pública controlada)
-- =============================================================================

REVOKE ALL ON FUNCTION public.arena_verify_host(text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.arena_verify_participant(text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.arena_build_room_summary(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.arena_generate_room_code(text) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.arena_create_room(text, text, text, text, text, integer, integer, boolean, boolean, text, integer, integer) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_teacher_control(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_assign_team(text, text, uuid, uuid) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_auto_balance_teams(text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_join_room(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_heartbeat(text, text, boolean) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_get_room_state(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_get_room_challenges(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_submit_attempt(text, text, text, jsonb, integer) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_get_teacher_report(text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_get_participant_detail(text, text, uuid) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.arena_list_teacher_history(jsonb) TO anon, authenticated;
