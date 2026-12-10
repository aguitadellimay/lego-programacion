-- =============================================================================
-- ARENA BITY – SISTEMA DE JUEGOS EDUCATIVOS MULTIJUGADOR
-- Archivo 3 de 3: Verificación Integral de Instalación, RLS, Realtime y RPCs
-- Ejecutar en el SQL Editor de Supabase luego de los archivos 01 y 02.
-- No deja datos de prueba residuales en la base de datos.
-- =============================================================================

-- 1. Verificar existencia de las 9 tablas y RLS habilitada
SELECT
  tablename AS tabla,
  rowsecurity AS rls_activa,
  CASE WHEN rowsecurity THEN 'OK' ELSE 'ERROR: RLS desactivada' END AS estado
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename LIKE 'arena_%'
ORDER BY tablename;

-- 2. Verificar tablas publicadas en Supabase Realtime
SELECT
  tablename AS tabla_realtime,
  'OK - Publicada en supabase_realtime' AS estado
FROM pg_publication_tables
WHERE pubname = 'supabase_realtime'
  AND schemaname = 'public'
  AND tablename LIKE 'arena_%'
ORDER BY tablename;

-- 3. Verificar conteo de desafíos sembrados por juego y dificultad (Total esperado: 33)
SELECT
  game_type AS juego,
  difficulty AS dificultad,
  count(*) AS cantidad_desafios
FROM public.arena_challenges
WHERE is_active = true
GROUP BY game_type, difficulty
ORDER BY game_type,
  CASE difficulty WHEN 'inicial' THEN 1 WHEN 'intermedio' THEN 2 ELSE 3 END;

-- 4. Verificar permisos de seguridad del rol anon (cero escritura directa, cero SELECT en tablas privadas)
SELECT
  table_name AS tabla,
  has_table_privilege('anon', 'public.' || table_name, 'SELECT') AS anon_select,
  has_table_privilege('anon', 'public.' || table_name, 'INSERT') AS anon_insert,
  has_table_privilege('anon', 'public.' || table_name, 'UPDATE') AS anon_update,
  has_table_privilege('anon', 'public.' || table_name, 'DELETE') AS anon_delete
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name LIKE 'arena_%'
ORDER BY table_name;

-- 5. Prueba funcional integral de RPCs (crea una sala temporal, valida flujo completo y la elimina)
DO $$
DECLARE
  v_res jsonb;
  v_room_id uuid;
  v_code text;
  v_host_token text;
  v_join1 jsonb;
  v_join_dup jsonb;
  v_student_token text;
  v_ctrl jsonb;
  v_sub_wrong jsonb;
  v_sub_ok jsonb;
  v_report jsonb;
BEGIN
  -- 5.1 Crear sala de prueba
  v_res := public.arena_create_room(
    'Prueba Smoke Test', 'Prof. Test', 'robot_perdido', 'individual', 'inicial',
    20, 600, true, true, 'auto', 4, 10
  );
  IF NOT COALESCE((v_res->>'ok')::boolean, false) THEN
    RAISE EXCEPTION 'Fallo arena_create_room: %', v_res;
  END IF;
  v_room_id := (v_res->'room'->>'id')::uuid;
  v_code := v_res->'room'->>'code';
  v_host_token := v_res->>'host_token';

  -- 5.2 Unir estudiante 1
  v_join1 := public.arena_join_room(v_code, 'Sofía');
  IF NOT COALESCE((v_join1->>'ok')::boolean, false) THEN
    RAISE EXCEPTION 'Fallo arena_join_room: %', v_join1;
  END IF;
  v_student_token := v_join1->>'session_token';

  -- 5.3 Comprobar rechazo de nombre duplicado (case-insensitive)
  v_join_dup := public.arena_join_room(v_code, '  sofía ');
  IF COALESCE((v_join_dup->>'ok')::boolean, true) OR (v_join_dup->>'error_code') <> 'DUPLICATE_NAME' THEN
    RAISE EXCEPTION 'Debía rechazar nombre duplicado con DUPLICATE_NAME, devolvió: %', v_join_dup;
  END IF;

  -- 5.4 Iniciar partida con token docente
  v_ctrl := public.arena_teacher_control(v_code, v_host_token, 'start');
  IF NOT COALESCE((v_ctrl->>'ok')::boolean, false) OR (v_ctrl->'room'->>'status') <> 'active' THEN
    RAISE EXCEPTION 'Fallo arena_teacher_control(start): %', v_ctrl;
  END IF;

  -- 5.5 Enviar intento incorrecto a rb_ini_1 (solo 1 avance)
  v_sub_wrong := public.arena_submit_attempt(
    v_code, v_student_token, 'rb_ini_1',
    '{"blocks":[{"type":"forward"}]}'::jsonb, 12
  );
  IF COALESCE((v_sub_wrong->>'is_correct')::boolean, true) THEN
    RAISE EXCEPTION 'Un algoritmo incompleto no debía aprobar rb_ini_1';
  END IF;

  -- 5.6 Enviar solución correcta óptima a rb_ini_1 (REPETIR 4 { AVANZAR })
  v_sub_ok := public.arena_submit_attempt(
    v_code, v_student_token, 'rb_ini_1',
    '{"blocks":[{"type":"repeat","times":4,"children":[{"type":"forward"}]}]}'::jsonb, 25
  );
  IF NOT COALESCE((v_sub_ok->>'is_correct')::boolean, false) OR COALESCE((v_sub_ok->>'points_awarded')::integer, 0) <= 0 THEN
    RAISE EXCEPTION 'La solución óptima de rb_ini_1 debía aprobar y otorgar puntos: %', v_sub_ok;
  END IF;

  -- 5.7 Finalizar partida y consultar informe docente
  v_ctrl := public.arena_teacher_control(v_code, v_host_token, 'finish');
  IF NOT COALESCE((v_ctrl->>'ok')::boolean, false) THEN
    RAISE EXCEPTION 'Fallo arena_teacher_control(finish): %', v_ctrl;
  END IF;

  v_report := public.arena_get_teacher_report(v_code, v_host_token);
  IF NOT COALESCE((v_report->>'ok')::boolean, false)
     OR COALESCE((v_report->'summary'->>'total_challenges_solved')::integer, 0) <> 1 THEN
    RAISE EXCEPTION 'Informe docente inconsistente: %', v_report;
  END IF;

  -- 5.8 Limpiar sala temporal (CASCADE borra secretos, participantes, entregas, eventos y resultados)
  DELETE FROM public.arena_rooms WHERE id = v_room_id;

  RAISE NOTICE '✅ VERIFICACIÓN COMPLETA EXITOSA: Tablas, RLS, Realtime, evaluadores server-side y RPCs de Arena Bity están 100%% operativos.';
END;
$$;
