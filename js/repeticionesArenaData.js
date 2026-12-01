/**
 * repeticionesArenaData.js
 * Catálogo completo de los 20 desafíos jugables de la sección:
 * ARENA DE EJERCICIOS – PRÁCTICA DEL BLOQUE REPETIR (dentro del módulo REPETICIONES)
 *
 * Estructura:
 * - Ejercicios 1 al 10: Nivel Inicial (escaleras, caminos de pintura, cuadrados de contorno, búsqueda de obsequio y dibujo inicial).
 * - Ejercicios 11 al 20: Nivel Avanzado (escalera doble, cuadrado 5x5, tablero alternado, giros, figura secreta con referencia externa,
 *   recolección múltiple de obsequios, tablero navideño, laberinto combinado, repeticiones anidadas y Gran Desafío Final).
 */

(function (global) {
  'use strict';

  function makeEmptyGrid(cols, rows) {
    return Array.from({ length: rows }, () => Array(cols).fill(0));
  }

  function makePaintMap(entries) {
    const map = {};
    entries.forEach(([x, y, color]) => {
      map[`${x},${y}`] = color;
    });
    return map;
  }

  function makeSquareBorderEntries(x0, y0, size, color) {
    const out = [];
    for (let x = x0; x < x0 + size; x++) out.push([x, y0, color]);
    for (let y = y0 + 1; y < y0 + size; y++) out.push([x0 + size - 1, y, color]);
    for (let x = x0 + size - 2; x >= x0; x--) out.push([x, y0 + size - 1, color]);
    for (let y = y0 + size - 2; y > y0; y--) out.push([x0, y, color]);
    return out;
  }

  const REPETICIONES_ARENA_EXERCISES = [
    // =========================================================================
    // NIVEL INICIAL (EJERCICIOS 1 AL 10)
    // =========================================================================
    {
      id: 1,
      number: 1,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 1 – ESCALERA NEGRA ASCENDENTE',
      shortTitle: 'Escalera negra ascendente',
      badgeIcon: '⬛',
      prompt: 'Ayudá a Bity a pintar de negro una escalera que sube. Descubrí qué secuencia se repite para pintar los 4 escalones usando el bloque REPETIR.',
      objectiveSummary: 'Pintar de negro los 4 escalones ascendentes',
      cols: 5,
      rows: 5,
      start: { x: 0, y: 4 },
      grid: makeEmptyGrid(5, 5),
      targetPaint: makePaintMap([
        [0, 4, 'black'],
        [1, 3, 'black'],
        [2, 2, 'black'],
        [3, 1, 'black']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 8,
      allowNestedRepeat: true,
      victoryMsg: '¡EXCELENTE! ¡BITY PINTÓ TODA LA ESCALERA NEGRA ASCENDENTE CON REPETIR!',
      hints: [
        '¿Qué forma tienen las casillas que necesitás pintar? Observá que cada escalón sube y avanza hacia la derecha.',
        'Combiná PINTAR NEGRO con un movimiento hacia la derecha y un movimiento hacia arriba.',
        'Contá cuántos escalones negros hay en total (4) y colocá esa secuencia dentro de un bloque REPETIR.'
      ]
    },
    {
      id: 2,
      number: 2,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 2 – ESCALERA ROJA DESCENDENTE',
      shortTitle: 'Escalera roja descendente',
      badgeIcon: '🟥',
      prompt: 'Pintá de rojo todas las casillas de la escalera descendente. Observá cómo baja cada escalón y repetí el patrón con REPETIR.',
      objectiveSummary: 'Pintar de rojo los 4 escalones descendentes',
      cols: 5,
      rows: 5,
      start: { x: 0, y: 0 },
      grid: makeEmptyGrid(5, 5),
      targetPaint: makePaintMap([
        [0, 0, 'red'],
        [1, 1, 'red'],
        [2, 2, 'red'],
        [3, 3, 'red']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 8,
      allowNestedRepeat: true,
      victoryMsg: '¡GENIAL! ¡LA ESCALERA ROJA DESCENDENTE QUEDÓ PERFECTA!',
      hints: [
        'Mirá el recorrido desde arriba a la izquierda hacia abajo a la derecha: todos los escalones siguen la misma diagonal.',
        'En cada escalón Bity tiene que ejecutar PINTAR ROJO, moverse hacia la derecha y moverse hacia abajo.',
        '¿Cuántos escalones rojos ves marcados? Repetí esa secuencia exacta esa cantidad de veces.'
      ]
    },
    {
      id: 3,
      number: 3,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 3 – CAMINO DE CASILLAS ROJAS',
      shortTitle: 'Camino de casillas rojas',
      badgeIcon: '🟥',
      prompt: 'Bity debe recorrer el camino recto y pintar de rojo las 5 casillas señaladas. Utilizá el bloque REPETIR para repetir el mismo patrón de pintura y avance.',
      objectiveSummary: 'Pintar de rojo las 5 casillas del camino recto',
      cols: 6,
      rows: 3,
      start: { x: 0, y: 1 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 0, 0],
        [1, 1, 1, 1, 1, 1]
      ],
      targetPaint: makePaintMap([
        [0, 1, 'red'],
        [1, 1, 'red'],
        [2, 1, 'red'],
        [3, 1, 'red'],
        [4, 1, 'red']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 8,
      allowNestedRepeat: true,
      victoryMsg: '¡MUY BIEN! ¡PINTASTE TODO EL CAMINO ROJO CON UN SOLO BLOQUE REPETIR!',
      hints: [
        'Observá el sendero central: todas las casillas señaladas de rojo están una al lado de la otra en línea recta.',
        'En cada paso Bity debe pintar primero con PINTAR ROJO y después dar un paso con MOVER HACIA LA DERECHA.',
        'Contá cuántas casillas rojas tiene el camino (5) y elegí ese número en tu bloque REPETIR.'
      ]
    },
    {
      id: 4,
      number: 4,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 4 – CAMINO DE CASILLAS NEGRAS',
      shortTitle: 'Camino de casillas negras',
      badgeIcon: '⭐',
      prompt: 'Pintá de negro todas las casillas del camino hasta llegar a la estrella navideña. ¡Cuidado: la casilla de la estrella queda sin pintar!',
      objectiveSummary: 'Pintar 5 casillas negras y llegar a la estrella ⭐',
      cols: 6,
      rows: 3,
      start: { x: 0, y: 1 },
      goal: { x: 5, y: 1 },
      goalIcon: '⭐',
      goalName: 'la estrella navideña',
      grid: [
        [1, 0, 1, 0, 1, 1],
        [0, 0, 0, 0, 0, 0],
        [1, 1, 0, 1, 0, 1]
      ],
      targetPaint: makePaintMap([
        [0, 1, 'black'],
        [1, 1, 'black'],
        [2, 1, 'black'],
        [3, 1, 'black'],
        [4, 1, 'black']
      ]),
      gifts: [],
      requireGoal: true,
      requireRepeat: true,
      minRepeatExecSteps: 8,
      allowNestedRepeat: true,
      victoryMsg: '¡BRILLANTE! ¡PINTASTE EL CAMINO NEGRO Y LLEGASTE HASTA LA ESTRELLA!',
      hints: [
        'Fijate que hay 5 casillas marcadas para pintar de negro y la sexta casilla es donde espera la estrella ⭐.',
        'Combiná PINTAR NEGRO y MOVER HACIA LA DERECHA dentro de un bloque REPETIR.',
        'Si repetís 5 veces PINTAR NEGRO + MOVER HACIA LA DERECHA, Bity pintará las 5 casillas y terminará justo sobre la estrella.'
      ]
    },
    {
      id: 5,
      number: 5,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 5 – EL CUADRADO ROJO',
      shortTitle: 'El cuadrado rojo (3×3)',
      badgeIcon: '🟥',
      prompt: 'Dibujá solamente el contorno de un cuadrado de 3 × 3 casillas utilizando PINTAR ROJO. La casilla del centro debe quedar sin pintar.',
      objectiveSummary: 'Pintar el contorno rojo de 3×3 (8 casillas)',
      cols: 5,
      rows: 5,
      start: { x: 1, y: 1 },
      grid: makeEmptyGrid(5, 5),
      targetPaint: makePaintMap(makeSquareBorderEntries(1, 1, 3, 'red')),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 12,
      allowNestedRepeat: true,
      victoryMsg: '¡FANTÁSTICO! ¡DIBUJASTE EL CONTORNO DEL CUADRADO ROJO DE 3 × 3!',
      hints: [
        'El cuadrado tiene 4 lados iguales: primero avanzás hacia la derecha, luego bajás, luego vas a la izquierda y por último subís.',
        'En cada lado podés pintar y moverte 2 veces usando un bloque REPETIR con PINTAR ROJO y la dirección correspondiente.',
        'Usá 4 bloques REPETIR de 2 veces cada uno (Derecha, Abajo, Izquierda y Arriba) para completar las 8 casillas del contorno sin tocar el centro.'
      ]
    },
    {
      id: 6,
      number: 6,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 6 – EL CUADRADO NEGRO',
      shortTitle: 'El cuadrado negro (4×4)',
      badgeIcon: '⬛',
      prompt: 'Dibujá solamente el contorno de un cuadrado más grande de 4 × 4 casillas utilizando PINTAR NEGRO. Las casillas del interior deben quedar vacías.',
      objectiveSummary: 'Pintar el contorno negro de 4×4 (12 casillas)',
      cols: 6,
      rows: 6,
      start: { x: 1, y: 1 },
      grid: makeEmptyGrid(6, 6),
      targetPaint: makePaintMap(makeSquareBorderEntries(1, 1, 4, 'black')),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 16,
      allowNestedRepeat: true,
      victoryMsg: '¡EXCELENTE! ¡DIBUJASTE EL CONTORNO DEL CUADRADO NEGRO DE 4 × 4!',
      hints: [
        'Este cuadrado funciona igual que el de 3 × 3, pero cada lado tiene una casilla más de recorrido.',
        'Combiná PINTAR NEGRO con cada una de las 4 direcciones (Derecha, Abajo, Izquierda, Arriba) en bloques REPETIR separados.',
        '¿Cuántas veces tenés que repetir en cada lado para recorrer un cuadrado de 4 × 4? Son 3 veces por cada lado.'
      ]
    },
    {
      id: 7,
      number: 7,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 7 – EL CAMINO DE DOS COLORES',
      shortTitle: 'El camino de dos colores',
      badgeIcon: '🎨',
      prompt: 'Bity debe pintar la primera mitad del camino de rojo (3 casillas) y la segunda mitad de negro (3 casillas). Combiná dos bloques REPETIR.',
      objectiveSummary: 'Pintar 3 casillas rojas y luego 3 casillas negras',
      cols: 7,
      rows: 3,
      start: { x: 0, y: 1 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 0, 0, 0],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      targetPaint: makePaintMap([
        [0, 1, 'red'],
        [1, 1, 'red'],
        [2, 1, 'red'],
        [3, 1, 'black'],
        [4, 1, 'black'],
        [5, 1, 'black']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 10,
      allowNestedRepeat: true,
      victoryMsg: '¡MUY BIEN! ¡COMBINASTE ROJO Y NEGRO CON DOS BLOQUES REPETIR!',
      hints: [
        'Dividí el camino en dos tramos: las primeras 3 casillas van de rojo y las siguientes 3 van de negro.',
        'Para el primer tramo combiná PINTAR ROJO + MOVER HACIA LA DERECHA; para el segundo, PINTAR NEGRO + MOVER HACIA LA DERECHA.',
        'Usá un bloque REPETIR 3 VECES para el tramo rojo y debajo otro bloque REPETIR 3 VECES para el tramo negro.'
      ]
    },
    {
      id: 8,
      number: 8,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 8 – BUSCANDO EL OBSEQUIO',
      shortTitle: 'Buscando el obsequio',
      badgeIcon: '🎁',
      prompt: '¡Papá Noel dejó un obsequio para Bity! Usá REPETIR para avanzar por el camino hasta la casilla del regalo y luego ejecutá AGARRAR OBSEQUIO.',
      objectiveSummary: 'Llegar al regalo y recogerlo con AGARRAR OBSEQUIO',
      cols: 6,
      rows: 3,
      start: { x: 0, y: 1 },
      grid: [
        [1, 1, 0, 1, 1, 1],
        [0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1]
      ],
      targetPaint: {},
      gifts: [
        { x: 4, y: 1, icon: '🎁', name: 'Obsequio de Papá Noel' }
      ],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 4,
      allowNestedRepeat: true,
      victoryMsg: '¡GENIAL! ¡BITY LLEGÓ HASTA EL OBSEQUIO Y LO RECOGIÓ CORRECTAMENTE!',
      hints: [
        '¿Dónde se encuentra el regalo 🎁? Mirá cuántos casilleros hay hacia la derecha desde Bity hasta el obsequio.',
        'Usá un bloque REPETIR con MOVER HACIA LA DERECHA para llegar justo a la casilla del regalo.',
        'Cuando Bity esté sobre el regalo (después de repetir 4 pasos a la derecha), agregá el bloque AGARRAR OBSEQUIO afuera del REPETIR.'
      ]
    },
    {
      id: 9,
      number: 9,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 9 – LA ESCALERA DE NAVIDAD',
      shortTitle: 'La escalera de Navidad',
      badgeIcon: '🎄',
      prompt: 'Pintá la escalera de Navidad respetando el patrón de dos colores: cada escalón tiene una casilla roja y una casilla negra a su derecha.',
      objectiveSummary: 'Pintar los 4 escalones alternando rojo y negro',
      cols: 6,
      rows: 6,
      start: { x: 0, y: 5 },
      grid: makeEmptyGrid(6, 6),
      targetPaint: makePaintMap([
        [0, 5, 'red'], [1, 5, 'black'],
        [1, 4, 'red'], [2, 4, 'black'],
        [2, 3, 'red'], [3, 3, 'black'],
        [3, 2, 'red'], [4, 2, 'black']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 12,
      allowNestedRepeat: true,
      victoryMsg: '¡INCREÍBLE! ¡PINTASTE TODA LA ESCALERA NAVIDEÑA CON UN PATRÓN DE DOS COLORES!',
      hints: [
        'Observá cada escalón desde abajo: empieza en una casilla roja, sigue una negra a la derecha y después sube al siguiente escalón.',
        'Probá esta secuencia para un solo escalón: PINTAR ROJO, MOVER HACIA LA DERECHA, PINTAR NEGRO y MOVER HACIA ARRIBA.',
        '¿Cuántos escalones completos de dos colores ves en el mapa? Repetí esas 4 instrucciones 4 veces dentro de un bloque REPETIR.'
      ]
    },
    {
      id: 10,
      number: 10,
      level: 'inicial',
      levelLabel: 'Nivel Inicial',
      title: 'EJERCICIO 10 – EL GRAN DIBUJO DE BITY',
      shortTitle: 'El gran dibujo de Bity',
      badgeIcon: '🏆',
      prompt: '¡Cierre del Nivel Inicial! Ayudá a Bity a completar las dos bandas alternadas de rojo y negro usando bloques REPETIR.',
      objectiveSummary: 'Completar las 2 bandas alternadas (12 casillas)',
      cols: 7,
      rows: 5,
      start: { x: 0, y: 1 },
      grid: makeEmptyGrid(7, 5),
      targetPaint: makePaintMap([
        [0, 1, 'red'], [1, 1, 'black'], [2, 1, 'red'], [3, 1, 'black'], [4, 1, 'red'], [5, 1, 'black'],
        [5, 3, 'red'], [4, 3, 'black'], [3, 3, 'red'], [2, 3, 'black'], [1, 3, 'red'], [0, 3, 'black']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 16,
      allowNestedRepeat: true,
      victoryMsg: '¡FELICITACIONES! ¡COMPLETASTE EL GRAN DIBUJO DE BITY Y TERMINASTE EL NIVEL INICIAL!',
      hints: [
        'El dibujo tiene dos bandas horizontales separadas por una fila vacía: arriba se pinta yendo hacia la derecha y abajo volviendo hacia la izquierda.',
        'En la banda superior podés repetir 3 veces el par: PINTAR ROJO, MOVER DERECHA, PINTAR NEGRO, MOVER DERECHA. Luego bajá 2 casillas.',
        'Al bajar 2 casillas quedás a la derecha de la segunda banda: repetí 3 veces MOVER IZQUIERDA, PINTAR ROJO, MOVER IZQUIERDA, PINTAR NEGRO.'
      ]
    },

    // =========================================================================
    // NIVEL AVANZADO (EJERCICIOS 11 AL 20)
    // =========================================================================
    {
      id: 11,
      number: 11,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 11 – ESCALERA DOBLE',
      shortTitle: 'Escalera doble',
      badgeIcon: '⛰️',
      prompt: '¡Bienvenido al Nivel Avanzado! Pintá primero una escalera ascendente de color negro y luego una escalera descendente de color rojo.',
      objectiveSummary: 'Subir pintando 3 escalones negros y bajar pintando 3 rojos',
      cols: 7,
      rows: 5,
      start: { x: 0, y: 4 },
      grid: makeEmptyGrid(7, 5),
      targetPaint: makePaintMap([
        [0, 4, 'black'], [1, 3, 'black'], [2, 2, 'black'],
        [3, 1, 'red'], [4, 2, 'red'], [5, 3, 'red']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 12,
      allowNestedRepeat: true,
      victoryMsg: '¡EXCELENTE! ¡ARMASTE LA ESCALERA DOBLE DE SUBIDA Y BAJADA!',
      hints: [
        'Observá que la figura tiene dos mitades: una escalera que sube de color negro y otra que baja de color rojo.',
        'Para la primera mitad combiná PINTAR NEGRO, MOVER DERECHA y MOVER ARRIBA; para la segunda, PINTAR ROJO, MOVER DERECHA y MOVER ABAJO.',
        'Cada mitad tiene exactamente 3 escalones: usá dos bloques REPETIR de 3 veces uno debajo del otro.'
      ]
    },
    {
      id: 12,
      number: 12,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 12 – CUADRADO DE 5 × 5',
      shortTitle: 'Cuadrado de 5×5',
      badgeIcon: '🟥',
      prompt: 'Dibujá el contorno completo de un gran cuadrado de 5 × 5 casillas de color rojo utilizando bloques REPETIR. El interior debe permanecer vacío.',
      objectiveSummary: 'Pintar el contorno rojo de 5×5 (16 casillas)',
      cols: 7,
      rows: 7,
      start: { x: 1, y: 1 },
      grid: makeEmptyGrid(7, 7),
      targetPaint: makePaintMap(makeSquareBorderEntries(1, 1, 5, 'red')),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 24,
      allowNestedRepeat: true,
      victoryMsg: '¡MAGNÍFICO! ¡COMPLETASTE EL GRAN CUADRADO ROJO DE 5 × 5!',
      hints: [
        'Un cuadrado de 5 × 5 tiene 4 lados iguales con 4 avances por lado para recorrer las 16 casillas del borde.',
        'En cada lado combiná PINTAR ROJO con la dirección correspondiente (Derecha, Abajo, Izquierda y Arriba).',
        'Armá 4 bloques REPETIR de 4 veces cada uno para completar el contorno sin pintar ninguna casilla del interior.'
      ]
    },
    {
      id: 13,
      number: 13,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 13 – EL TABLERO DE COLORES',
      shortTitle: 'El tablero de colores',
      badgeIcon: '♟️',
      prompt: 'Completá el tablero navideño de 4 × 3 siguiendo el patrón alternado de casillas rojas y negras (como un tablero de ajedrez).',
      objectiveSummary: 'Completar las 12 casillas alternadas del tablero',
      cols: 7,
      rows: 5,
      start: { x: 1, y: 1 },
      grid: makeEmptyGrid(7, 5),
      targetPaint: makePaintMap([
        [1, 1, 'red'], [2, 1, 'black'], [3, 1, 'red'], [4, 1, 'black'],
        [1, 2, 'black'], [2, 2, 'red'], [3, 2, 'black'], [4, 2, 'red'],
        [1, 3, 'red'], [2, 3, 'black'], [3, 3, 'red'], [4, 3, 'black']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 16,
      allowNestedRepeat: true,
      victoryMsg: '¡ASOMBROSO! ¡COMPLETASTE TODO EL TABLERO DE COLORES SIN UN SOLO ERROR!',
      hints: [
        'Mirá las tres filas del tablero: podés recorrer la fila 1 hacia la derecha, bajar y recorrer la fila 2 hacia la izquierda, y volver hacia la derecha en la fila 3.',
        'En la fila 1 (y en la fila 3) repetí 2 veces: PINTAR ROJO, MOVER DERECHA, PINTAR NEGRO, MOVER DERECHA. Al terminar, bajá 1 paso.',
        'En la fila 2 (volviendo desde la derecha) repetí 2 veces: MOVER IZQUIERDA, PINTAR ROJO, MOVER IZQUIERDA, PINTAR NEGRO. Luego bajá 1 paso para la fila 3.'
      ]
    },
    {
      id: 14,
      number: 14,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 14 – EL CAMINO CON GIROS',
      shortTitle: 'El camino con giros',
      badgeIcon: '🧭',
      prompt: 'Bity debe atravesar este corredor con obstáculos y cambios de dirección, pintando cada tramo del color indicado (rojo, negro y rojo).',
      objectiveSummary: 'Pintar los 3 tramos del corredor con giros (11 casillas)',
      cols: 7,
      rows: 6,
      start: { x: 0, y: 1 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 0, 1, 1],
        [0, 0, 0, 0, 0, 1, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      targetPaint: makePaintMap([
        [0, 1, 'red'], [1, 1, 'red'], [2, 1, 'red'], [3, 1, 'red'],
        [4, 1, 'black'], [4, 2, 'black'], [4, 3, 'black'],
        [4, 4, 'red'], [3, 4, 'red'], [2, 4, 'red'], [1, 4, 'red']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 16,
      allowNestedRepeat: true,
      victoryMsg: '¡EXCELENTE NAVEGACIÓN! ¡PINTASTE TODOS LOS TRAMOS DEL CAMINO CON GIROS!',
      hints: [
        'Observá los tres tramos del camino entre los obstáculos: primero a la derecha (rojo), luego hacia abajo (negro) y por último hacia la izquierda (rojo).',
        'Cada tramo se resuelve con su propio bloque REPETIR combinando la instrucción de pintura y la dirección de avance.',
        'Contá las casillas de cada tramo: 4 rojas hacia la derecha, 3 negras hacia abajo y 4 rojas hacia la izquierda.'
      ]
    },
    {
      id: 15,
      number: 15,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 15 – LA FIGURA SECRETA',
      shortTitle: 'La figura secreta',
      badgeIcon: '🔍',
      prompt: '¡Desafío de observación! Mirá el cuadro de REFERENCIA y reproducí exactamente la misma figura secreta sobre la cuadrícula vacía utilizando movimientos, pintura y REPETIR.',
      objectiveSummary: 'Reproducir la figura secreta de referencia (12 casillas)',
      cols: 6,
      rows: 6,
      start: { x: 1, y: 1 },
      grid: makeEmptyGrid(6, 6),
      hideTargetOverlays: true,
      showReferenceBoard: true,
      targetPaint: makePaintMap([
        [1, 1, 'red'], [2, 1, 'red'], [3, 1, 'red'],
        [4, 1, 'black'], [4, 2, 'black'], [4, 3, 'black'],
        [4, 4, 'red'], [3, 4, 'red'], [2, 4, 'red'],
        [1, 4, 'black'], [1, 3, 'black'], [1, 2, 'black']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 16,
      allowNestedRepeat: true,
      victoryMsg: '¡DETECTIVE GENIAL! ¡REPRODUJISTE LA FIGURA SECRETA CON TOTAL PRECISIÓN!',
      hints: [
        'Observá el cuadro de REFERENCIA: la figura es el contorno de un cuadrado de 4 × 4 donde los lados horizontales son rojos y los verticales son negros.',
        'Empezando desde la esquina superior izquierda donde está Bity, combiná 4 bloques REPETIR alternando PINTAR ROJO y PINTAR NEGRO.',
        'Cada lado tiene 3 repeticiones: 3 rojas a la derecha, 3 negras hacia abajo, 3 rojas a la izquierda y 3 negras hacia arriba.'
      ]
    },
    {
      id: 16,
      number: 16,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 16 – RECOLECTAMOS LOS OBSEQUIOS',
      shortTitle: 'Recolectamos los obsequios',
      badgeIcon: '🎁',
      prompt: 'Papá Noel dejó 5 obsequios repartidos a distancias regulares por el mapa. Usá bloques REPETIR con movimientos y AGARRAR OBSEQUIO para recogerlos todos.',
      objectiveSummary: 'Recoger los 5 obsequios usando REPETIR y AGARRAR OBSEQUIO',
      cols: 7,
      rows: 6,
      start: { x: 0, y: 1 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 0, 0, 0],
        [1, 1, 1, 1, 1, 1, 0],
        [1, 0, 1, 1, 0, 1, 0],
        [1, 1, 1, 0, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 0]
      ],
      targetPaint: {},
      gifts: [
        { x: 2, y: 1, icon: '🎁', name: 'Obsequio 1' },
        { x: 4, y: 1, icon: '🎁', name: 'Obsequio 2' },
        { x: 6, y: 1, icon: '🎁', name: 'Obsequio 3' },
        { x: 6, y: 3, icon: '🎁', name: 'Obsequio 4' },
        { x: 6, y: 5, icon: '🎁', name: 'Obsequio 5' }
      ],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 10,
      allowNestedRepeat: true,
      victoryMsg: '¡FELICITACIONES! ¡BITY RECOGIÓ TODOS LOS OBSEQUIOS DE PAPÁ NOEL!',
      hints: [
        'Mirá la distancia entre un regalo 🎁 y el siguiente: siempre hay exactamente 2 casilleros de separación.',
        'En el tramo horizontal podés poner dentro de REPETIR: MOVER DERECHA, MOVER DERECHA y AGARRAR OBSEQUIO.',
        'Repetí ese patrón 3 veces hacia la derecha para los primeros 3 obsequios y luego 2 veces hacia abajo (dos pasos abajo + AGARRAR OBSEQUIO) para los últimos 2.'
      ]
    },
    {
      id: 17,
      number: 17,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 17 – EL TABLERO NAVIDEÑO',
      shortTitle: 'El tablero navideño',
      badgeIcon: '🎄',
      prompt: 'Completá el gran diseño navideño de tres franjas paralelas (roja, negra y roja) planificando los desplazamientos entre filas con bloques REPETIR.',
      objectiveSummary: 'Pintar las 3 franjas navideñas (12 casillas)',
      cols: 7,
      rows: 6,
      start: { x: 1, y: 1 },
      grid: makeEmptyGrid(7, 6),
      targetPaint: makePaintMap([
        [1, 1, 'red'], [2, 1, 'red'], [3, 1, 'red'], [4, 1, 'red'],
        [4, 3, 'black'], [3, 3, 'black'], [2, 3, 'black'], [1, 3, 'black'],
        [1, 5, 'red'], [2, 5, 'red'], [3, 5, 'red'], [4, 5, 'red']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 20,
      allowNestedRepeat: true,
      victoryMsg: '¡HERMOSO DISEÑO! ¡COMPLETASTE LAS TRES FRANJAS DEL TABLERO NAVIDEÑO!',
      hints: [
        'El tablero tiene 3 franjas horizontales de 4 casillas cada una, separadas por una fila libre entre sí.',
        'Pintá la primera franja yendo a la derecha (rojo), bajá 2 casillas, pintá la franja central volviendo a la izquierda (negro), bajá 2 casillas y pintá la última franja hacia la derecha (rojo).',
        'Acordate de que al bajar desde la derecha a la franja negra primero tenés que dar un paso a la izquierda antes de pintar: REPETIR 4 VECES { MOVER IZQUIERDA, PINTAR NEGRO }.'
      ]
    },
    {
      id: 18,
      number: 18,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 18 – EL LABERINTO DE LOS OBSEQUIOS',
      shortTitle: 'El laberinto de los obsequios',
      badgeIcon: '🧭',
      prompt: 'Atravesá el laberinto esquivando los obstáculos, pintá de rojo y negro los pasillos señalados y recogé los 2 obsequios con AGARRAR OBSEQUIO.',
      objectiveSummary: 'Pintar 6 casillas (3 rojas, 3 negras) y recoger 2 obsequios',
      cols: 7,
      rows: 5,
      start: { x: 0, y: 0 },
      grid: [
        [0, 0, 0, 0, 1, 1, 1],
        [1, 1, 1, 0, 1, 0, 1],
        [1, 0, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 0],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      targetPaint: makePaintMap([
        [0, 0, 'red'], [1, 0, 'red'], [2, 0, 'red'],
        [3, 1, 'black'], [3, 2, 'black'], [3, 3, 'black']
      ]),
      gifts: [
        { x: 3, y: 0, icon: '🎁', name: 'Primer obsequio del laberinto' },
        { x: 6, y: 3, icon: '🎁', name: 'Segundo obsequio del laberinto' }
      ],
      requireGoal: false,
      requireRepeat: true,
      minRepeatExecSteps: 12,
      allowNestedRepeat: true,
      victoryMsg: '¡MAESTRO DEL LABERINTO! ¡PINTASTE LOS PASILLOS Y RECOGISTE AMBOS OBSEQUIOS!',
      hints: [
        'Dividí el laberinto en 3 etapas: primer pasillo rojo hasta el regalo 1, bajada pintando de negro y último pasillo hacia el regalo 2.',
        'Etapa 1: REPETIR 3 VECES { PINTAR ROJO, MOVER DERECHA } y luego AGARRAR OBSEQUIO. Etapa 2: REPETIR 3 VECES { MOVER ABAJO, PINTAR NEGRO }.',
        'Para la Etapa 3 solo falta avanzar 3 casillas hacia la derecha con REPETIR y ejecutar AGARRAR OBSEQUIO al llegar al segundo regalo.'
      ]
    },
    {
      id: 19,
      number: 19,
      level: 'avanzado',
      levelLabel: 'Nivel Avanzado',
      title: 'EJERCICIO 19 – EL DIBUJO MÁS DIFÍCIL',
      shortTitle: 'El dibujo más difícil (Anidado)',
      badgeIcon: '🔁',
      prompt: 'Reproducí esta gran figura de 3 columnas escalonadas utilizando un bloque REPETIR dentro de otro bloque REPETIR. En cada columna se pinta 1 casilla roja arriba y 2 negras debajo.',
      specialRuleBanner: '🔁 DESAFÍO DE REPETICIONES ANIDADAS: Colocá un bloque REPETIR interno dentro de un bloque REPETIR externo para dibujar las 3 columnas.',
      nestedGuideExample: 'REPETIR 3 VECES {\n   MOVER HACIA LA DERECHA →\n   PINTAR ROJO 🟥\n   REPETIR 2 VECES {\n      MOVER HACIA ABAJO ↓\n      PINTAR NEGRO ⬛\n   }\n}',
      objectiveSummary: 'Dibujar las 3 columnas (3 rojas + 6 negras) usando REPETIR anidado',
      cols: 6,
      rows: 7,
      start: { x: 0, y: 0 },
      grid: makeEmptyGrid(6, 7),
      targetPaint: makePaintMap([
        [1, 0, 'red'], [1, 1, 'black'], [1, 2, 'black'],
        [2, 2, 'red'], [2, 3, 'black'], [2, 4, 'black'],
        [3, 4, 'red'], [3, 5, 'black'], [3, 6, 'black']
      ]),
      gifts: [],
      requireGoal: false,
      requireRepeat: true,
      requireNestedRepeat: true,
      minRepeatExecSteps: 15,
      allowNestedRepeat: true,
      victoryMsg: '¡ASOMBROSO! ¡DOMINASTE LAS REPETICIONES ANIDADAS EN EL DIBUJO MÁS DIFÍCIL!',
      hints: [
        'Observá que el mismo dibujo de columna (1 casilla roja + 2 casillas negras hacia abajo) se repite exactamente 3 veces en diagonal.',
        'Dentro de un bloque REPETIR externo de 3 veces, hacé que Bity avance a la derecha, pinte de rojo y luego use un REPETIR interno para bajar y pintar de negro.',
        'Tocá «+ REPETIR INTERNO» dentro del bloque REPETIR 3 VECES, ponelo en 2 veces y agregá adentro MOVER HACIA ABAJO y PINTAR NEGRO.'
      ]
    },
    {
      id: 20,
      number: 20,
      level: 'avanzado',
      levelLabel: 'Gran Desafío Final',
      title: 'EJERCICIO 20 – EL GRAN DESAFÍO DE LA ARENA',
      shortTitle: 'El gran desafío de la Arena',
      badgeIcon: '🏆',
      prompt: '¡Llegó el momento de demostrar todo lo que aprendiste! Combiná repeticiones anidadas, PINTAR ROJO, PINTAR NEGRO, cambios de dirección y AGARRAR OBSEQUIO para completar la misión final.',
      specialRuleBanner: '🏆 GRAN MISIÓN FINAL: Usá repeticiones anidadas para las 3 columnas con obsequios y luego otro bloque REPETIR hacia la derecha para pintar la recta roja y tomar el último obsequio.',
      nestedGuideExample: 'REPETIR 3 VECES {\n   MOVER DERECHA →  +  PINTAR ROJO 🟥\n   REPETIR 2 VECES { MOVER ABAJO ↓  +  PINTAR NEGRO ⬛ }\n   AGARRAR OBSEQUIO 🎁\n}\n+ Tramo final rojo hacia el 4.º obsequio',
      objectiveSummary: 'Pintar 6 rojas + 6 negras, recoger 4 obsequios y usar REPETIR anidado',
      cols: 8,
      rows: 7,
      start: { x: 0, y: 0 },
      grid: [
        [0, 0, 1, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 1],
        [1, 1, 0, 0, 1, 1, 1, 1],
        [1, 1, 1, 0, 1, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 0, 0]
      ],
      targetPaint: makePaintMap([
        [1, 0, 'red'], [1, 1, 'black'], [1, 2, 'black'],
        [2, 2, 'red'], [2, 3, 'black'], [2, 4, 'black'],
        [3, 4, 'red'], [3, 5, 'black'], [3, 6, 'black'],
        [4, 6, 'red'], [5, 6, 'red'], [6, 6, 'red']
      ]),
      gifts: [
        { x: 1, y: 2, icon: '🎁', name: 'Obsequio de la Columna 1' },
        { x: 2, y: 4, icon: '🎁', name: 'Obsequio de la Columna 2' },
        { x: 3, y: 6, icon: '🎁', name: 'Obsequio de la Columna 3' },
        { x: 7, y: 6, icon: '🎁', name: 'Gran Obsequio Final' }
      ],
      requireGoal: false,
      requireRepeat: true,
      requireNestedRepeat: true,
      minRepeatExecSteps: 20,
      allowNestedRepeat: true,
      victoryMsg: '¡CAMPEÓN DE LA ARENA! ¡DOMINASTE EL BLOQUE REPETIR, LA PINTURA, LOS OBSEQUIOS Y LAS REPETICIONES ANIDADAS!',
      hints: [
        'Dividí la gran misión en dos partes: 1) Las 3 columnas en escalera con sus obsequios al pie, y 2) La recta roja final hasta el cuarto obsequio.',
        'En la Parte 1 usá un REPETIR 3 VECES externo con: MOVER DERECHA, PINTAR ROJO, un REPETIR 2 VECES interno (MOVER ABAJO + PINTAR NEGRO) y al final AGARRAR OBSEQUIO.',
        'En la Parte 2 agregá afuera un bloque REPETIR 3 VECES con MOVER DERECHA + PINTAR ROJO, y cerrá con MOVER DERECHA y AGARRAR OBSEQUIO.'
      ]
    }
  ];

  global.REPETICIONES_ARENA_EXERCISES = REPETICIONES_ARENA_EXERCISES;

})(typeof window !== 'undefined' ? window : global);
