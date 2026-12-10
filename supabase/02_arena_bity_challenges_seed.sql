-- =============================================================================
-- ARENA BITY – SISTEMA DE JUEGOS EDUCATIVOS MULTIJUGADOR
-- Archivo 2 de 3: Banco Oficial de Desafíos (33 desafíos para Secundaria)
-- Idempotente: usa INSERT ... ON CONFLICT (id) DO UPDATE
-- =============================================================================

INSERT INTO public.arena_challenges (
  id, game_type, difficulty, order_index, subtype, topic,
  title, prompt, public_config, hints, validation_spec,
  feedback_correct, feedback_explanation, base_points
)
VALUES

-- =============================================================================
-- JUEGO 1: EL ROBOT PERDIDO — NIVEL INICIAL (3 desafíos)
-- =============================================================================
(
  'rb_ini_1', 'robot_perdido', 'inicial', 1, 'sequence', 'secuencias',
  'Misión 1: Primer rumbo',
  'Bity está en (0, 2) mirando al Este (→). Construí una secuencia de instrucciones para llevarlo hasta el nodo de energía en (4, 2).',
  '{"cols":5,"rows":5,"start":{"x":0,"y":2,"dir":"E"},"goal":{"x":4,"y":2},"obstacles":[[1,1],[3,3]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":2}',
  '["Observá hacia dónde mira Bity: ya está orientado hacia el Este (derecha).","Contá cuántas casillas separan (0,2) de (4,2) en línea recta.","Podés avanzar 4 veces o ahorrar bloques usando REPETIR 4 VECES { AVANZAR }."]',
  '{"cols":5,"rows":5,"start":{"x":0,"y":2,"dir":"E"},"goal":{"x":4,"y":2},"obstacles":[[1,1],[3,3]],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":2}',
  '¡Misión cumplida! Bity alcanzó el nodo de energía siguiendo tu algoritmo.',
  'Cuando el objetivo está en línea recta frente al robot, podés avanzar paso a paso o encapsular los 4 avances en un bloque REPETIR.',
  100
),
(
  'rb_ini_2', 'robot_perdido', 'inicial', 2, 'sequence', 'orientacion_espacial',
  'Misión 2: Giro en esquina',
  'Bity comienza en (0, 0) mirando al Este (→). Debe avanzar hasta la esquina derecha y luego girar para llegar al portal en (3, 3).',
  '{"cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":3,"y":3},"obstacles":[[1,1],[2,1],[1,2],[2,2]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":5}',
  '["Recordá que GIRAR DERECHA cambia la orientación de Bity sin moverlo de casilla.","Si mirás al Este (→) y girás a la derecha, pasás a mirar al Sur (↓).","Avanzá 3 casillas hacia el Este, girá a la derecha y avanzá 3 casillas hacia el Sur."]',
  '{"cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":3,"y":3},"obstacles":[[1,1],[2,1],[1,2],[2,2]],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":5}',
  '¡Excelente orientación espacial! Calculaste el giro en el lugar exacto.',
  'Un giro modifica únicamente la dirección del robot (E → S); luego las instrucciones AVANZAR se aplican sobre la nueva orientación.',
  100
),
(
  'rb_ini_3', 'robot_perdido', 'inicial', 3, 'sequence', 'algoritmos',
  'Misión 3: Ruta en Z',
  'Guiá a Bity desde (0, 3) mirando al Este (→) hasta la antena en (4, 1), combinando un giro a la izquierda y un giro a la derecha para rodear los módulos dañados.',
  '{"cols":5,"rows":5,"start":{"x":0,"y":3,"dir":"E"},"goal":{"x":4,"y":1},"obstacles":[[2,3],[2,2],[0,1]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":7}',
  '["Mirando al Este (→), un giro a la izquierda orienta a Bity hacia el Norte (↑).","Avanzá 1 casilla hasta (1,3) para esquivar el obstáculo de (2,3), girá a la izquierda y subí 2 casillas hasta (1,1).","Desde (1,1), girá a la derecha para mirar nuevamente al Este (→) y avanzá 3 casillas hasta (4,1)."]',
  '{"cols":5,"rows":5,"start":{"x":0,"y":3,"dir":"E"},"goal":{"x":4,"y":1},"obstacles":[[2,3],[2,2],[0,1]],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":7}',
  '¡Gran planificación de ruta! Esquivaste los obstáculos y llegaste a la antena.',
  'En programación de robots, verificar las celdas bloqueadas antes de elegir el primer giro evita colisiones y reduce pasos innecesarios.',
  100
),

-- =============================================================================
-- JUEGO 1: EL ROBOT PERDIDO — NIVEL INTERMEDIO (3 desafíos)
-- =============================================================================
(
  'rb_int_1', 'robot_perdido', 'intermedio', 1, 'obstacles', 'algoritmos',
  'Misión 4: Corredor de servidores',
  'Bity debe atravesar el corredor desde (0, 4) mirando al Este (→) hasta (5, 0), bordeando los racks de servidores bloqueados.',
  '{"cols":6,"rows":5,"start":{"x":0,"y":4,"dir":"E"},"goal":{"x":5,"y":0},"obstacles":[[1,3],[2,3],[3,3],[4,3],[1,1],[2,1],[3,1],[4,1]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":6}',
  '["Observá que las filas 3 y 1 tienen muros horizontales largos que dejan libre la columna 5.","Avanzá 5 casillas en línea recta por la fila 4 hasta llegar a la esquina (5,4).","Desde (5,4), girá a la izquierda para mirar al Norte (↑) y avanzá 4 casillas hasta (5,0)."]',
  '{"cols":6,"rows":5,"start":{"x":0,"y":4,"dir":"E"},"goal":{"x":5,"y":0},"obstacles":[[1,3],[2,3],[3,3],[4,3],[1,1],[2,1],[3,1],[4,1]],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":6}',
  '¡Ruta óptima! Atravesaste el corredor de servidores sin una sola colisión.',
  'Usar dos bloques REPETIR (5 pasos al Este, giro izquierda, 4 pasos al Norte) resuelve un recorrido de 10 acciones en solo 5 bloques.',
  130
),
(
  'rb_int_2', 'robot_perdido', 'intermedio', 2, 'obstacles', 'secuencias',
  'Misión 5: Laberinto en espiral',
  'Bity parte desde (0, 0) mirando al Este (→) y debe llegar al núcleo central en (2, 2) recorriendo la espiral segura.',
  '{"cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":2,"y":2},"obstacles":[[0,1],[1,1],[2,1],[3,1],[3,2],[3,3],[2,3],[1,3]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":9}',
  '["El único pasillo abierto al principio va hacia la derecha hasta la columna 4.","En cada esquina de la espiral debés girar a la derecha (E → S → W → N → E).","Probá este plan: 4 pasos (E), girar derecha, 4 pasos (S), girar derecha, 4 pasos (W), girar derecha, 2 pasos (N), girar derecha, 2 pasos (E)."]',
  '{"cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":2,"y":2},"obstacles":[[0,1],[1,1],[2,1],[3,1],[3,2],[3,3],[2,3],[1,3]],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":9}',
  '¡Excelente navegación! Llegaste al centro de la espiral.',
  'Descomponer un laberinto largo en tramos rectos con REPETIR + giros hace el código mucho más legible y fácil de depurar.',
  130
),
(
  'rb_int_3', 'robot_perdido', 'intermedio', 3, 'obstacles', 'repeticiones',
  'Misión 6: Zigzag de antenas',
  'Bity inicia en (0, 4) mirando al Este (→). Debe cruzar el patio evitando las barreras en zigzag hasta la base (4, 0).',
  '{"cols":5,"rows":5,"start":{"x":0,"y":4,"dir":"E"},"goal":{"x":4,"y":0},"obstacles":[[0,3],[1,2],[2,1],[3,0],[2,4],[3,3],[4,2]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":5}',
  '["Fijate en el patrón diagonal libre: (0,4) → (1,4) → (1,3) → (2,3) → (2,2) → (3,2) → (3,1) → (4,1) → (4,0).","Cada escalón repite exactamente 4 instrucciones: AVANZAR, GIRAR IZQUIERDA, AVANZAR, GIRAR DERECHA.","Si repetís ese bloque de 4 instrucciones 4 veces, llegás directo a (4,0)."]',
  '{"cols":5,"rows":5,"start":{"x":0,"y":4,"dir":"E"},"goal":{"x":4,"y":0},"obstacles":[[0,3],[1,2],[2,1],[3,0],[2,4],[3,3],[4,2]],"require_repeat":false,"require_nested_repeat":false,"optimal_blocks":5}',
  '¡Patrón detectado! Resolviste la diagonal con precisión quirúrgica.',
  'Un patrón en escalera donde el robot recupera su orientación inicial al final de cada iteración es el candidato perfecto para un ciclo REPETIR.',
  130
),

-- =============================================================================
-- JUEGO 1: EL ROBOT PERDIDO — NIVEL AVANZADO (3 desafíos, REPETIR obligatorio)
-- =============================================================================
(
  'rb_ava_1', 'robot_perdido', 'avanzado', 1, 'repeat_required', 'repeticiones',
  'Misión 7: Escalera automatizada',
  'Bity comienza en (0, 5) mirando al Este (→). Llegá hasta (5, 0) utilizando OBLIGATORIAMENTE el bloque REPETIR para modelar el ascenso en escalera.',
  '{"cols":6,"rows":6,"start":{"x":0,"y":5,"dir":"E"},"goal":{"x":5,"y":0},"obstacles":[[0,4],[1,3],[2,2],[3,1],[4,0],[2,5],[3,4],[4,3],[5,2]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":true,"require_nested_repeat":false,"optimal_blocks":5}',
  '["El recorrido sube 5 escalones idénticos desde (0,5) hasta (5,0).","Para un solo escalón mirando al Este: AVANZAR, GIRAR IZQUIERDA, AVANZAR, GIRAR DERECHA.","Colocá esas 4 instrucciones dentro de un único bloque REPETIR 5 VECES."]',
  '{"cols":6,"rows":6,"start":{"x":0,"y":5,"dir":"E"},"goal":{"x":5,"y":0},"obstacles":[[0,4],[1,3],[2,2],[3,1],[4,0],[2,5],[3,4],[4,3],[5,2]],"require_repeat":true,"require_nested_repeat":false,"optimal_blocks":5}',
  '¡Dominio total de ciclos! Resolviste 20 pasos en solo 5 bloques.',
  'Al terminar cada iteración mirando nuevamente al Este, garantizás que la siguiente iteración del ciclo funcione exactamente igual (invariante de ciclo).',
  160
),
(
  'rb_ava_2', 'robot_perdido', 'avanzado', 2, 'repeat_required', 'repeticiones',
  'Misión 8: Perímetro de seguridad',
  'Bity inicia en (0, 0) mirando al Este (→) y debe rodear la muralla central para llegar al muelle en (0, 5), usando obligatoriamente bloques REPETIR.',
  '{"cols":6,"rows":6,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":0,"y":5},"obstacles":[[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[0,3],[1,3],[2,3],[3,3],[4,3],[0,4],[1,4],[2,4],[3,4],[4,4]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":true,"require_nested_repeat":false,"optimal_blocks":8}',
  '["El camino rodea la muralla por tres lados iguales de 5 casillas cada uno (Este, Sur, Oeste).","En cada lado avanzás 5 pasos y girás a la derecha.","Podés usar 3 bloques REPETIR 5 VECES separados por giros, o incluso anidar un ciclo de 3 lados."]',
  '{"cols":6,"rows":6,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":0,"y":5},"obstacles":[[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[0,3],[1,3],[2,3],[3,3],[4,3],[0,4],[1,4],[2,4],[3,4],[4,4]],"require_repeat":true,"require_nested_repeat":false,"optimal_blocks":8}',
  '¡Excelente eficiencia! Recorriste los 3 lados con ciclos limpios.',
  'Cuando tres lados tienen exactamente la misma longitud (5 pasos) y el mismo giro (derecha), hasta un ciclo anidado puede resolverlo en solo 4 bloques.',
  160
),
(
  'rb_ava_3', 'robot_perdido', 'avanzado', 3, 'nested_required', 'repeticiones_anidadas',
  'Misión 9: Circuito modular (Anidado)',
  'Desafío maestro: Bity parte en (0, 0) mirando al Este (→). Debe recorrer los 3 lados de un circuito de 4 pasos por lado hasta llegar a (0, 4) usando OBLIGATORIAMENTE un bloque REPETIR dentro de otro REPETIR.',
  '{"cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":0,"y":4},"obstacles":[[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3]],"allowed_blocks":["forward","turn_right","turn_left","repeat"],"require_repeat":true,"require_nested_repeat":true,"optimal_blocks":4}',
  '["Observá los tres tramos que debe hacer Bity: 4 pasos al Este + girar derecha, 4 pasos al Sur + girar derecha, 4 pasos al Oeste (+ giro final inocuo).","Cada tramo es idéntico: REPETIR 4 VECES { AVANZAR } seguido de GIRAR DERECHA.","Colocá ese patrón adentro de un bloque REPETIR 3 VECES externo. ¡Solo 4 bloques en total!"]',
  '{"cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":0,"y":4},"obstacles":[[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3]],"require_repeat":true,"require_nested_repeat":true,"optimal_blocks":4}',
  '¡Nivel experto alcanzado! Dominaste las repeticiones anidadas en robótica.',
  'Un ciclo externo de 3 iteraciones con un ciclo interno de 4 avances ejecuta 3 × 4 = 12 avances y 3 giros con solo 4 bloques.',
  160
),

-- =============================================================================
-- JUEGO 2: EL DESAFÍO DE LAS REPETICIONES — NIVEL INICIAL (Tipos 1, 2 y 3)
-- =============================================================================
(
  'rp_ini_1', 'desafio_repeticiones', 'inicial', 1, 'identify_repeat', 'repeticiones',
  'Reto 1: ¿Cuándo conviene repetir?',
  'Analizá las siguientes 4 situaciones de programación. ¿En cuál de ellas es realmente útil reemplazar las instrucciones por un bloque REPETIR?',
  '{"exercise_kind":"identify_repeat","options":[{"id":"a","label":"A) AVANZAR → GIRAR DERECHA → PINTAR → ESPERAR"},{"id":"b","label":"B) SALTAR → SALTAR → SALTAR → SALTAR → SALTAR"},{"id":"c","label":"C) GIRAR IZQUIERDA → AVANZAR → SALTAR → GIRAR DERECHA"},{"id":"d","label":"D) PINTAR → ESPERAR → AVANZAR"}]}',
  '["Un bloque REPETIR sirve cuando una misma instrucción o patrón aparece varias veces seguidas sin cambiar.","Compará qué opción repite exactamente la misma acción de forma consecutiva.","Fijate en la opción B: la acción SALTAR se repite 5 veces seguidas."]',
  '{"eval_mode":"choice_or_value","accepted_answers":["b"],"is_nested_topic":false,"success_feedback":"¡Exacto! 5 saltos consecutivos se resumen en REPETIR 5 VECES { SALTAR }.","error_feedback":"Buscá la secuencia donde se repite exactamente la misma acción varias veces seguidas."}',
  '¡Muy bien identificado! Detectaste el patrón repetitivo.',
  'Usar ciclos evita duplicar código y hace que cambiar la cantidad (por ejemplo de 5 a 20 saltos) requiera modificar un solo número.',
  100
),
(
  'rp_ini_2', 'desafio_repeticiones', 'inicial', 2, 'complete_repeat', 'repeticiones',
  'Reto 2: Completá el ciclo de saltos',
  'Bity necesita ejecutar exactamente 5 saltos seguidos para calibrar sus resortes. Armá o completá el bloque REPETIR con la cantidad exacta y la acción SALTAR adentro.',
  '{"exercise_kind":"complete_repeat","eval_mode":"sequence","target_description":"Ejecutar 5 veces seguidas la acción SALTAR usando REPETIR","starter_blocks":[{"type":"repeat","times":0,"children":[{"type":"saltar"}]}],"allowed_blocks":["repeat","avanzar","saltar","girar_der","pintar","esperar"],"max_blocks":2}',
  '["Ya tenés la estructura del bloque REPETIR con SALTAR adentro, pero su contador está en 0.","¿Cuántas veces necesita saltar Bity según la consigna?","Cambiá el contador del bloque REPETIR a 5 y ejecutá el programa."]',
  '{"eval_mode":"sequence","expected_steps":["saltar","saltar","saltar","saltar","saltar"],"require_repeat":true,"require_nested_repeat":false,"max_blocks":2,"optimal_blocks":2,"success_feedback":"¡Perfecto! REPETIR 5 VECES { SALTAR } ejecutó los 5 saltos en solo 2 bloques."}',
  '¡Ciclo completado con éxito!',
  'Un bloque REPETIR con valor 5 y 1 instrucción interna ejecuta exactamente 5 × 1 = 5 acciones.',
  100
),
(
  'rp_ini_3', 'desafio_repeticiones', 'inicial', 3, 'predict_cycle', 'interpretacion_programas',
  'Reto 3: ¿Qué resultado produce este ciclo?',
  'Observá este algoritmo:\n\nREPETIR 4 VECES:\n    AVANZAR\n    PINTAR\n    ESPERAR\n\n¿Cuántas instrucciones individuales ejecutará Bity en total al terminar el programa?',
  '{"exercise_kind":"predict_cycle","code_snippet":"REPETIR 4 VECES:\n    AVANZAR\n    PINTAR\n    ESPERAR","input_type":"number","placeholder":"Escribí el número total"}',
  '["Contá cuántas instrucciones hay adentro del bloque REPETIR (son 3: AVANZAR, PINTAR y ESPERAR).","En cada una de las 4 vueltas se ejecutan esas 3 instrucciones.","Multiplicá la cantidad de repeticiones por la cantidad de instrucciones internas: 4 × 3."]',
  '{"eval_mode":"choice_or_value","accepted_answers":["12"],"is_nested_topic":false,"success_feedback":"¡Correcto! 4 vueltas × 3 instrucciones por vuelta = 12 instrucciones totales.","error_feedback":"No es 4 + 3. En cada vuelta se ejecutan las 3 instrucciones completas; debés multiplicar 4 × 3."}',
  '¡Cálculo exacto! Comprendiste cómo se expande un ciclo.',
  'En un ciclo simple, el total de instrucciones ejecutadas es siempre: (cantidad de repeticiones) × (instrucciones dentro del ciclo).',
  100
),

-- =============================================================================
-- JUEGO 2: EL DESAFÍO DE LAS REPETICIONES — NIVEL INTERMEDIO (Tipos 4 y 5)
-- =============================================================================
(
  'rp_int_1', 'desafio_repeticiones', 'intermedio', 1, 'refactor_repeat', 'repeticiones',
  'Reto 4: Reducí el algoritmo repetido',
  'Un compañero escribió este programa de 8 bloques:\nAVANZAR, PINTAR, AVANZAR, PINTAR, AVANZAR, PINTAR, AVANZAR, PINTAR.\n\nReescribilo usando un máximo de 3 bloques para lograr exactamente la misma secuencia.',
  '{"exercise_kind":"refactor_repeat","eval_mode":"sequence","original_code":"AVANZAR\nPINTAR\nAVANZAR\nPINTAR\nAVANZAR\nPINTAR\nAVANZAR\nPINTAR","allowed_blocks":["repeat","avanzar","saltar","girar_der","pintar","esperar"],"max_blocks":3}',
  '["Identificá el patrón mínimo que se repite: AVANZAR seguido de PINTAR.","Contá cuántas veces aparece ese par en el programa original (4 veces).","Colocá AVANZAR y PINTAR adentro de un bloque REPETIR 4 VECES (3 bloques en total)."]',
  '{"eval_mode":"sequence","expected_steps":["forward","pintar","forward","pintar","forward","pintar","forward","pintar"],"require_repeat":true,"require_nested_repeat":false,"max_blocks":3,"optimal_blocks":3,"success_feedback":"¡Gran refactorización! Redujiste 8 bloques a solo 3 manteniendo el mismo resultado."}',
  '¡Código optimizado con ciclos!',
  'Refactorizar código repetitivo en ciclos reduce errores y hace que los algoritmos sean más cortos, claros y fáciles de mantener.',
  130
),
(
  'rp_int_2', 'desafio_repeticiones', 'intermedio', 2, 'build_repeat', 'algoritmos',
  'Reto 5: Carrera con obstáculos y balizas',
  'Bity inicia en (0, 1) mirando al Este (→). Debe saltar sobre las 3 vallas en (1,1), (3,1) y (5,1), pintando cada zona de aterrizaje en (2,1), (4,1) y (6,1) y esperando 1 turno en cada una. Usá REPETIR.',
  '{"exercise_kind":"build_repeat","eval_mode":"grid","cols":7,"rows":3,"start":{"x":0,"y":1,"dir":"E"},"goal":{"x":6,"y":1},"obstacles":[[1,1],[3,1],[5,1]],"target_paint":["2,1","4,1","6,1"],"allowed_blocks":["repeat","avanzar","saltar","girar_der","pintar","esperar"],"max_blocks":5,"note":"SALTAR avanza 2 casillas pasando por encima de un obstáculo."}',
  '["Recordá que la instrucción SALTAR hace que Bity avance 2 casillas y pase por encima de la valla.","Después de aterrizar en (2,1), Bity debe PINTAR y ESPERAR antes del siguiente salto.","Colocá SALTAR, PINTAR y ESPERAR dentro de un bloque REPETIR 3 VECES."]',
  '{"eval_mode":"grid","cols":7,"rows":3,"start":{"x":0,"y":1,"dir":"E"},"goal":{"x":6,"y":1},"require_goal":true,"obstacles":[[1,1],[3,1],[5,1]],"target_paint":["2,1","4,1","6,1"],"min_jumps":3,"min_waits":3,"require_repeat":true,"require_nested_repeat":false,"max_blocks":5,"optimal_blocks":4,"success_feedback":"¡Impecable! Saltaste las 3 vallas, pintaste las 3 balizas y respetaste cada pausa."}',
  '¡Excelente uso de SALTAR, PINTAR y ESPERAR dentro de un ciclo!',
  'Combinar múltiples acciones dentro de un mismo bloque REPETIR permite modelar comportamientos complejos de forma compacta.',
  130
),
(
  'rp_int_3', 'desafio_repeticiones', 'intermedio', 3, 'build_repeat', 'repeticiones',
  'Reto 6: Sendero pintado en L',
  'Bity empieza en (0, 0) mirando al Este (→). Pintá las casillas (0,0), (1,0), (2,0), (3,0) y luego girá a la derecha para pintar (3,1), (3,2) y (3,3) utilizando bloques REPETIR.',
  '{"exercise_kind":"build_repeat","eval_mode":"grid","cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":3,"y":3},"obstacles":[[1,2],[2,2]],"target_paint":["0,0","1,0","2,0","3,0","3,1","3,2","3,3"],"allowed_blocks":["repeat","avanzar","saltar","girar_der","girar_izq","pintar","esperar"],"max_blocks":9}',
  '["Para pintar (0,0), (1,0) y (2,0) avanzando hasta (3,0), usá REPETIR 3 VECES { PINTAR, AVANZAR }.","Al llegar a (3,0), pintá esa esquina o girá primero a la derecha y repetí 3 veces { PINTAR, AVANZAR } + un PINTAR final en (3,3).","Verificá que las 7 casillas de la L queden pintadas sin pintar casillas extra."]',
  '{"eval_mode":"grid","cols":5,"rows":5,"start":{"x":0,"y":0,"dir":"E"},"goal":{"x":3,"y":3},"require_goal":false,"obstacles":[[1,2],[2,2]],"target_paint":["0,0","1,0","2,0","3,0","3,1","3,2","3,3"],"require_repeat":true,"require_nested_repeat":false,"max_blocks":9,"optimal_blocks":8,"success_feedback":"¡Precisión total! Pintaste exactamente las 7 casillas del sendero en L."}',
  '¡Sendero en L completado!',
  'El orden entre PINTAR y AVANZAR determina si se pinta la casilla de partida o la casilla de destino: controlar ese orden evita errores de borde.',
  130
),

-- =============================================================================
-- JUEGO 2: EL DESAFÍO DE LAS REPETICIONES — NIVEL AVANZADO (Tipo 3 avanzado y Tipo 6 anidado)
-- =============================================================================
(
  'rp_ava_1', 'desafio_repeticiones', 'avanzado', 1, 'predict_cycle', 'repeticiones_anidadas',
  'Reto 7: Trazado de ciclo anidado',
  'Analizá este programa con repeticiones anidadas:\n\nREPETIR 3 VECES:\n    REPETIR 4 VECES:\n        AVANZAR\n    PINTAR\n    GIRAR DERECHA\n\n¿Cuántas veces se ejecuta la instrucción AVANZAR y cuántas veces se ejecuta PINTAR? (Escribí formato: avances-pintadas, ej: 12-3)',
  '{"exercise_kind":"predict_cycle","code_snippet":"REPETIR 3 VECES:\n    REPETIR 4 VECES:\n        AVANZAR\n    PINTAR\n    GIRAR DERECHA","input_type":"text","placeholder":"Ej: 12-3"}',
  '["AVANZAR está dentro de ambos ciclos: se ejecuta 3 veces el ciclo externo × 4 veces el interno.","PINTAR está solo dentro del ciclo externo (no dentro del ciclo de 4).","Entonces AVANZAR se ejecuta 12 veces y PINTAR 3 veces → 12-3."]',
  '{"eval_mode":"choice_or_value","accepted_answers":["12-3","12 y 3","12,3","12, 3"],"is_nested_topic":true,"success_feedback":"¡Exacto! AVANZAR se ejecuta 3×4 = 12 veces y PINTAR solo 3 veces (una por cada vuelta externa).","error_feedback":"Revisá qué instrucciones están dentro del ciclo interno (3×4) y cuáles solo dentro del externo (3)."}',
  '¡Excelente lectura de ciclos anidados!',
  'Comprender el alcance (bloque) de cada ciclo es esencial en programación para distinguir cuántas veces se ejecuta cada línea.',
  160
),
(
  'rp_ava_2', 'desafio_repeticiones', 'avanzado', 2, 'nested_repeat', 'repeticiones_anidadas',
  'Reto 8: Pulso modular con ciclo anidado',
  'Construí un algoritmo usando OBLIGATORIAMENTE un bloque REPETIR dentro de otro para generar 3 módulos idénticos. Cada módulo debe ejecutar: 2 veces AVANZAR, luego PINTAR y luego ESPERAR.',
  '{"exercise_kind":"nested_repeat","eval_mode":"sequence","target_description":"3 módulos de: [AVANZAR, AVANZAR, PINTAR, ESPERAR] usando REPETIR anidado","allowed_blocks":["repeat","avanzar","saltar","girar_der","pintar","esperar"],"max_blocks":6}',
  '["Primero pensá un solo módulo: REPETIR 2 VECES { AVANZAR }, seguido de PINTAR y ESPERAR.","Como el módulo completo se repite 3 veces, envolvelo adentro de un bloque REPETIR 3 VECES externo.","En total necesitarás solo 5 bloques para generar 12 instrucciones."]',
  '{"eval_mode":"sequence","expected_steps":["forward","forward","pintar","esperar","forward","forward","pintar","esperar","forward","forward","pintar","esperar"],"require_repeat":true,"require_nested_repeat":true,"max_blocks":6,"optimal_blocks":5,"success_feedback":"¡Brillante! Modelaste un patrón modular con repeticiones anidadas en solo 5 bloques."}',
  '¡Repetición anidada construida a la perfección!',
  'Las repeticiones anidadas permiten expresar patrones compuestos (como filas y columnas o ráfagas periódicas) de manera elegante y escalable.',
  160
),
(
  'rp_ava_3', 'desafio_repeticiones', 'avanzado', 3, 'nested_repeat', 'repeticiones_anidadas',
  'Reto 9: Cuadrado perfecto con ciclos anidados',
  'Desafío final de ciclos: Bity empieza en (1, 1) mirando al Este (→). Pintá exactamente el contorno de un cuadrado 4 × 4 (12 casillas) usando OBLIGATORIAMENTE un bloque REPETIR anidado (máximo 6 bloques).',
  '{"exercise_kind":"nested_repeat","eval_mode":"grid","cols":6,"rows":6,"start":{"x":1,"y":1,"dir":"E"},"obstacles":[],"target_paint":["1,1","2,1","3,1","4,1","4,2","4,3","4,4","3,4","2,4","1,4","1,3","1,2"],"allowed_blocks":["repeat","avanzar","girar_der","girar_izq","pintar"],"max_blocks":6}',
  '["Un cuadrado tiene 4 lados idénticos: ese será tu bloque REPETIR 4 VECES externo.","En cada lado debés pintar y avanzar 3 veces usando un REPETIR 3 VECES interno: { PINTAR, AVANZAR }.","Al terminar cada lado, agregá GIRAR DERECHA dentro del ciclo externo para quedar listo para el siguiente lado."]',
  '{"eval_mode":"grid","cols":6,"rows":6,"start":{"x":1,"y":1,"dir":"E"},"require_goal":false,"obstacles":[],"target_paint":["1,1","2,1","3,1","4,1","4,2","4,3","4,4","3,4","2,4","1,4","1,3","1,2"],"require_repeat":true,"require_nested_repeat":true,"max_blocks":6,"optimal_blocks":5,"success_feedback":"¡Obra maestra algorítmica! Dibujaste las 12 casillas del cuadrado 4×4 con solo 5 bloques anidados."}',
  '¡Maestro de las repeticiones anidadas!',
  'Un ciclo externo de 4 lados × un ciclo interno de 3 pasos (PINTAR + AVANZAR) + GIRAR DERECHA dibuja cualquier cuadrado cambiando un único parámetro.',
  160
),

-- =============================================================================
-- JUEGO 3: PREGUNTAS RELÁMPAGO — NIVEL INICIAL (5 preguntas, 5 tipos)
-- =============================================================================
(
  'pr_ini_1', 'preguntas_relampago', 'inicial', 1, 'multiple_choice', 'algoritmos',
  'Pregunta 1: ¿Qué es un algoritmo?',
  '¿Cuál de las siguientes definiciones describe mejor qué es un algoritmo en informática?',
  '{"question_type":"multiple_choice","options":[{"id":"a","label":"Una computadora muy rápida conectada a internet."},{"id":"b","label":"Una secuencia ordenada y finita de pasos precisos para resolver un problema."},{"id":"c","label":"Un conjunto de instrucciones elegidas al azar sin importar el orden."},{"id":"d","label":"El teclado y el monitor de un dispositivo."}]}',
  '["Pensá en una receta o en las indicaciones para llegar a un lugar: el orden importa.","Un algoritmo siempre debe terminar en una cantidad finita de pasos claros."]',
  '{"accepted_answers":["b"],"is_repeat_topic":false,"is_nested_topic":false}',
  '¡Correcto! Un algoritmo es una secuencia ordenada y finita de instrucciones precisas.',
  'Todo programa nace de un algoritmo bien definido: pasos claros, ordenados y sin ambigüedad que llevan de un estado inicial a una solución.',
  100
),
(
  'pr_ini_2', 'preguntas_relampago', 'inicial', 2, 'true_false', 'secuencias',
  'Pregunta 2: El orden de las instrucciones',
  'Verdadero o Falso: "En una secuencia de instrucciones para un robot, cambiar el orden de dos comandos (como AVANZAR y GIRAR DERECHA) siempre produce exactamente el mismo resultado final."',
  '{"question_type":"true_false","options":[{"id":"verdadero","label":"Verdadero"},{"id":"falso","label":"Falso"}]}',
  '["Probá imaginarlo: avanzar 1 paso al Este y luego girar al Sur te deja en (1,0), pero girar primero al Sur y luego avanzar te deja en (0,1)."]',
  '{"accepted_answers":["falso"],"is_repeat_topic":false,"is_nested_topic":false}',
  '¡Correcto! Es Falso: el orden altera la posición final.',
  'Las instrucciones secuenciales NO son conmutativas en general: el estado que deja una instrucción condiciona el efecto de la siguiente.',
  100
),
(
  'pr_ini_3', 'preguntas_relampago', 'inicial', 3, 'multiple_choice', 'repeticiones',
  'Pregunta 3: Movimientos totales en un ciclo',
  'Si tenemos una repetición que se ejecuta 4 veces y dentro contiene 3 movimientos, ¿cuántos movimientos se realizan en total?',
  '{"question_type":"multiple_choice","options":[{"id":"4","label":"4"},{"id":"7","label":"7"},{"id":"12","label":"12"}]}',
  '["En cada una de las 4 repeticiones se realizan los 3 movimientos completos.","Recordá multiplicar: 4 × 3."]',
  '{"accepted_answers":["12"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Exacto! Se realizan 12 movimientos en total.',
  'Una repetición multiplica la cantidad de vueltas por la cantidad de instrucciones que contiene adentro: 4 × 3 = 12.',
  100
),
(
  'pr_ini_4', 'preguntas_relampago', 'inicial', 4, 'complete_code', 'instrucciones',
  'Pregunta 4: Completá el valor del ciclo',
  'Bity está en la casilla 0 de una recta y debe llegar exactamente a la casilla 6 dando 1 paso por avance. Completá el número que falta:\n\nREPETIR [ ___ ] VECES:\n    AVANZAR',
  '{"question_type":"complete_code","code_snippet":"REPETIR [ ___ ] VECES:\n    AVANZAR","input_type":"number","placeholder":"Número de repeticiones"}',
  '["Cada AVANZAR suma 1 casilla a la posición de Bity.","Para ir desde la casilla 0 hasta la casilla 6 se necesitan 6 avances."]',
  '{"accepted_answers":["6"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Muy bien! El valor correcto es 6.',
  'Ajustar con exactitud la condición o cantidad de iteraciones evita errores de tipo "uno de más / uno de menos" (off-by-one).',
  100
),
(
  'pr_ini_5', 'preguntas_relampago', 'inicial', 5, 'identify_correct', 'pensamiento_logico',
  'Pregunta 5: Elegí el algoritmo correcto',
  'Bity mira al Norte (↑) y el objetivo está 2 casillas hacia el Este (→). ¿Cuál secuencia logra el objetivo correctamente?',
  '{"question_type":"identify_correct","options":[{"id":"a","label":"AVANZAR → AVANZAR → GIRAR DERECHA"},{"id":"b","label":"GIRAR DERECHA → AVANZAR → AVANZAR"},{"id":"c","label":"GIRAR IZQUIERDA → AVANZAR → AVANZAR"},{"id":"d","label":"AVANZAR → GIRAR IZQUIERDA → AVANZAR"}]}',
  '["Si mirás al Norte (↑), el Este (→) queda a tu derecha.","Primero debés orientarte hacia el Este y recién después avanzar 2 casillas."]',
  '{"accepted_answers":["b"],"is_repeat_topic":false,"is_nested_topic":false}',
  '¡Correcto! Primero gira a la derecha (hacia el Este) y luego avanza 2 veces.',
  'Girar antes de avanzar cambia el vector de desplazamiento del robot desde el primer paso.',
  100
),

-- =============================================================================
-- JUEGO 3: PREGUNTAS RELÁMPAGO — NIVEL INTERMEDIO (5 preguntas)
-- =============================================================================
(
  'pr_int_1', 'preguntas_relampago', 'intermedio', 1, 'trace_output', 'interpretacion_programas',
  'Pregunta 6: Interpretar posición final',
  'Bity empieza en (0, 0) mirando al Este (→). Ejecuta:\n\nREPETIR 3 VECES:\n    AVANZAR\nGIRAR DERECHA\nREPETIR 2 VECES:\n    AVANZAR\n\n¿En qué coordenada (x,y) termina Bity? (El Este suma a x, el Sur suma a y)',
  '{"question_type":"trace_output","options":[{"id":"a","label":"(2, 3)"},{"id":"b","label":"(3, 2)"},{"id":"c","label":"(3, 0)"},{"id":"d","label":"(5, 0)"}]}',
  '["Al avanzar 3 veces al Este desde (0,0) llegás a (3,0).","Girar a la derecha desde el Este te deja mirando al Sur (+y); avanzar 2 veces te lleva a (3,2)."]',
  '{"accepted_answers":["b"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Excelente trazado! Bity termina en (3, 2).',
  'Simular mentalmente o en papel las variables de estado (x, y, dirección) se llama prueba de escritorio y es fundamental para depurar programas.',
  130
),
(
  'pr_int_2', 'preguntas_relampago', 'intermedio', 2, 'identify_correct', 'deteccion_errores',
  'Pregunta 7: Detectá el error del cuadrado',
  'Un estudiante quiso que Bity recorra los 4 lados de un cuadrado (de 3 pasos por lado), pero escribió:\n\nREPETIR 4 VECES:\n    AVANZAR\n    AVANZAR\n    AVANZAR\n\n¿Qué error tiene este programa?',
  '{"question_type":"identify_correct","options":[{"id":"a","label":"Falta agregar una instrucción GIRAR al final de cada lado dentro del ciclo."},{"id":"b","label":"El número 4 debe cambiarse por 2."},{"id":"c","label":"No se pueden poner varios AVANZAR dentro de REPETIR."},{"id":"d","label":"No tiene ningún error, dibuja un cuadrado."}]}',
  '["Sin ninguna instrucción de giro, Bity siempre mira hacia la misma dirección.","Avanzará 12 casillas en línea recta en lugar de doblar en las esquinas."]',
  '{"accepted_answers":["a"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Buen ojo de detective! Falta el giro en cada esquina.',
  'Detectar por qué un programa produce una línea recta en lugar de un polígono es un ejemplo clásico de depuración lógica (bug de lógica, no de sintaxis).',
  130
),
(
  'pr_int_3', 'preguntas_relampago', 'intermedio', 3, 'true_false', 'repeticiones',
  'Pregunta 8: Ciclos con valor 0',
  'Verdadero o Falso: "Si un bloque REPETIR tiene configurado el valor 0 veces, las instrucciones que están dentro de ese bloque se ejecutan una sola vez antes de detenerse."',
  '{"question_type":"true_false","options":[{"id":"verdadero","label":"Verdadero"},{"id":"falso","label":"Falso"}]}',
  '["Pensá literalmente qué significa repetir 0 veces una acción: no realizarla ninguna vez."]',
  '{"accepted_answers":["falso"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Correcto! Es Falso: un ciclo de 0 repeticiones ejecuta 0 veces su cuerpo.',
  'En programación, un ciclo cuya condición inicial es 0 (como for i in range(0)) no ejecuta su cuerpo ni una sola vez y continúa con la instrucción siguiente.',
  130
),
(
  'pr_int_4', 'preguntas_relampago', 'intermedio', 4, 'complete_code', 'pensamiento_logico',
  'Pregunta 9: Giro completo de 360°',
  'Si Bity gira 90° cada vez que ejecuta GIRAR DERECHA, ¿cuántas veces debe repetirse GIRAR DERECHA para dar una vuelta completa (360°) y quedar mirando exactamente en la misma dirección inicial?\n\nREPETIR [ ___ ] VECES:\n    GIRAR DERECHA',
  '{"question_type":"complete_code","code_snippet":"REPETIR [ ___ ] VECES:\n    GIRAR DERECHA","input_type":"number","placeholder":"Cantidad de giros de 90°"}',
  '["Dividí 360° entre 90° por cada giro: 360 ÷ 90."]',
  '{"accepted_answers":["4"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Exacto! 4 giros de 90° completan 360°.',
  'Comprender ángulos y simetrías es la base de la geometría computacional (como en gráficos tortuga y robótica móvil).',
  130
),
(
  'pr_int_5', 'preguntas_relampago', 'intermedio', 5, 'trace_output', 'deteccion_errores',
  'Pregunta 10: Detección de casillas pintadas',
  'Bity empieza en una fila vacía mirando al Este y ejecuta:\n\nREPETIR 5 VECES:\n    PINTAR\n    AVANZAR\nPINTAR\n\n¿Cuántas casillas distintas quedarán pintadas al finalizar?',
  '{"question_type":"trace_output","options":[{"id":"5","label":"5 casillas"},{"id":"6","label":"6 casillas"},{"id":"10","label":"10 casillas"},{"id":"4","label":"4 casillas"}]}',
  '["Dentro del ciclo se pintan 5 casillas (0, 1, 2, 3 y 4) y Bity queda parado en la casilla 5.","El último PINTAR fuera del ciclo pinta también la casilla 5."]',
  '{"accepted_answers":["6"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Correcto! Quedan 6 casillas pintadas.',
  'El patrón "ciclo de N pasos + 1 acción de cierre" (problema del poste y la valla o fencepost problem) aparece constantemente en algoritmos.',
  130
),

-- =============================================================================
-- JUEGO 3: PREGUNTAS RELÁMPAGO — NIVEL AVANZADO (5 preguntas)
-- =============================================================================
(
  'pr_ava_1', 'preguntas_relampago', 'avanzado', 1, 'trace_output', 'repeticiones_anidadas',
  'Pregunta 11: Conteo en ciclos anidados',
  'Analizá el siguiente algoritmo:\n\nREPETIR 3 VECES:\n    REPETIR 4 VECES:\n        AVANZAR\n    GIRAR DERECHA\n\n¿Cuántas veces se ejecuta AVANZAR y cuántas veces GIRAR DERECHA?',
  '{"question_type":"trace_output","options":[{"id":"a","label":"7 avances y 3 giros"},{"id":"b","label":"12 avances y 3 giros"},{"id":"c","label":"12 avances y 12 giros"},{"id":"d","label":"4 avances y 3 giros"}]}',
  '["AVANZAR está dentro de ambos ciclos (3 × 4 = 12).","GIRAR DERECHA está solo dentro del ciclo externo (3 veces)."]',
  '{"accepted_answers":["b"],"is_repeat_topic":true,"is_nested_topic":true}',
  '¡Exacto! 12 avances y 3 giros.',
  'En ciclos anidados, las instrucciones internas se multiplican por ambos contadores, mientras que las externas al ciclo interno solo dependen del contador exterior.',
  160
),
(
  'pr_ava_2', 'preguntas_relampago', 'avanzado', 2, 'identify_correct', 'deteccion_errores',
  'Pregunta 12: Bug sutil en repetición anidada',
  'Se quiere que Bity pinte 3 filas de 4 casillas cada una. Un estudiante escribió:\n\nREPETIR 3 VECES:\n    REPETIR 4 VECES:\n        PINTAR\n        AVANZAR\n        GIRAR DERECHA\n\n¿Por qué NO pinta 3 filas rectas de 4 casillas?',
  '{"question_type":"identify_correct","options":[{"id":"a","label":"Porque GIRAR DERECHA quedó adentro del ciclo interno y hace girar a Bity después de cada casilla."},{"id":"b","label":"Porque falta un tercer ciclo anidado."},{"id":"c","label":"Porque PINTAR no puede ir antes de AVANZAR."},{"id":"d","label":"Porque 3 y 4 no son múltiplos entre sí."}]}',
  '["Fijate en la indentación: GIRAR DERECHA está adentro del REPETIR 4 VECES.","En lugar de avanzar en línea recta, Bity gira 90° en cada paso y termina dando vueltas en un cuadrado 2×2."]',
  '{"accepted_answers":["a"],"is_repeat_topic":true,"is_nested_topic":true}',
  '¡Excelente diagnóstico! La indentación/alcance de GIRAR DERECHA causaba el bug.',
  'Colocar una instrucción dentro del nivel equivocado de un ciclo anidado es uno de los errores más frecuentes al programar en bloques o en Python.',
  160
),
(
  'pr_ava_3', 'preguntas_relampago', 'avanzado', 3, 'complete_code', 'repeticiones_anidadas',
  'Pregunta 13: Total de operaciones',
  '¿Cuántas veces en total se ejecutará la instrucción PINTAR en este algoritmo?\n\nREPETIR 2 VECES:\n    REPETIR 3 VECES:\n        PINTAR\n        PINTAR',
  '{"question_type":"complete_code","code_snippet":"REPETIR 2 VECES:\n    REPETIR 3 VECES:\n        PINTAR\n        PINTAR","input_type":"number","placeholder":"Total de PINTAR"}',
  '["El bloque más interno tiene 2 instrucciones PINTAR.","El ciclo interno se ejecuta 3 veces → 3 × 2 = 6 pintadas por cada vuelta externa.","El ciclo externo se ejecuta 2 veces → 2 × 6 = 12."]',
  '{"accepted_answers":["12"],"is_repeat_topic":true,"is_nested_topic":true}',
  '¡Cálculo impecable! 2 × 3 × 2 = 12 ejecuciones de PINTAR.',
  'Al analizar la complejidad de un algoritmo, multiplicamos las iteraciones de los ciclos anidados por las operaciones de su cuerpo.',
  160
),
(
  'pr_ava_4', 'preguntas_relampago', 'avanzado', 4, 'true_false', 'algoritmos',
  'Pregunta 14: Equivalencia algorítmica',
  'Verdadero o Falso: "Dos algoritmos diferentes con distinta cantidad de bloques pueden resolver exactamente el mismo problema y producir el mismo estado final, pero uno puede ser más eficiente y legible que el otro."',
  '{"question_type":"true_false","options":[{"id":"verdadero","label":"Verdadero"},{"id":"falso","label":"Falso"}]}',
  '["Por ejemplo, 8 bloques AVANZAR sueltos y REPETIR 8 VECES { AVANZAR } producen exactamente el mismo desplazamiento."]',
  '{"accepted_answers":["verdadero"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Correcto! Es Verdadero.',
  'En ciencias de la computación, un mismo problema admite múltiples soluciones válidas; evaluamos no solo la corrección, sino también la claridad y eficiencia.',
  160
),
(
  'pr_ava_5', 'preguntas_relampago', 'avanzado', 5, 'trace_output', 'pensamiento_logico',
  'Pregunta 15: Orientación tras giros combinados',
  'Bity comienza mirando al Norte (↑) y ejecuta:\n\nREPETIR 3 VECES:\n    GIRAR DERECHA\nREPETIR 2 VECES:\n    GIRAR IZQUIERDA\n\n¿Hacia qué punto cardinal termina mirando Bity?',
  '{"question_type":"trace_output","options":[{"id":"norte","label":"Norte (↑)"},{"id":"este","label":"Este (→)"},{"id":"sur","label":"Sur (↓)"},{"id":"oeste","label":"Oeste (←)"}]}',
  '["3 giros a la derecha desde el Norte: Este → Sur → Oeste.","Desde el Oeste, 2 giros a la izquierda: Sur → Este. (También: 3 derechas − 2 izquierdas = 1 giro neto a la derecha desde Norte = Este)."]',
  '{"accepted_answers":["este"],"is_repeat_topic":true,"is_nested_topic":false}',
  '¡Razonamiento brillante! Bity termina mirando al Este (→).',
  'Simplificar operaciones opuestas (+3 giros a la derecha − 2 giros a la izquierda = +1 giro a la derecha) es una estrategia poderosa del pensamiento computacional.',
  160
)
ON CONFLICT (id) DO UPDATE SET
  game_type = EXCLUDED.game_type,
  difficulty = EXCLUDED.difficulty,
  order_index = EXCLUDED.order_index,
  subtype = EXCLUDED.subtype,
  topic = EXCLUDED.topic,
  title = EXCLUDED.title,
  prompt = EXCLUDED.prompt,
  public_config = EXCLUDED.public_config,
  hints = EXCLUDED.hints,
  validation_spec = EXCLUDED.validation_spec,
  feedback_correct = EXCLUDED.feedback_correct,
  feedback_explanation = EXCLUDED.feedback_explanation,
  base_points = EXCLUDED.base_points,
  is_active = true;
