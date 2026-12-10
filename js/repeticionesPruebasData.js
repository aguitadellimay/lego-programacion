/**
 * repeticionesPruebasData.js
 * Estructura configurable de consignas para el MÓDULO DE PRUEBAS dentro de REPETICIONES.
 *
 * Pensado para que el docente pueda definir nuevas actividades modificando únicamente
 * datos declarativos (título, descripción, mapa inicial, obstáculos, regalos, pintura esperada,
 * posición final y condiciones de validación) sin tocar el intérprete ni la interfaz.
 *
 * IMPORTANTE: Esta estructura NO almacena ni expone código de solución ni bloques precargados.
 */
(function (global) {
  'use strict';

  function makeEmptyGrid(cols, rows) {
    return Array.from({ length: rows }, () => Array(cols).fill(0));
  }

  function applyObstacles(grid, obstacles) {
    const rows = grid.length;
    const cols = rows > 0 ? grid[0].length : 0;
    if (!Array.isArray(obstacles)) return grid;
    obstacles.forEach((obs) => {
      const ox = Array.isArray(obs) ? obs[0] : (obs && obs.x);
      const oy = Array.isArray(obs) ? obs[1] : (obs && obs.y);
      if (Number.isInteger(ox) && Number.isInteger(oy) && oy >= 0 && oy < rows && ox >= 0 && ox < cols) {
        grid[oy][ox] = 1;
      }
    });
    return grid;
  }

  function makePaintMap(entries) {
    const map = {};
    if (!Array.isArray(entries)) return map;
    entries.forEach(([x, y, color]) => {
      if (color === 'red' || color === 'black') {
        map[`${x},${y}`] = color;
      }
    });
    return map;
  }

  /**
   * Normaliza una consigna definida por el docente para garantizar compatibilidad
   * directa con el motor de RepeticionesModule sin requerir cambios en el intérprete.
   */
  function normalizePruebaConsigna(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const cols = Math.max(3, Math.min(10, parseInt(src.cols, 10) || 5));
    const rows = Math.max(3, Math.min(10, parseInt(src.rows, 10) || 5));

    let grid;
    if (Array.isArray(src.grid) && src.grid.length === rows) {
      grid = src.grid.map((row) => Array.isArray(row) ? row.slice(0, cols) : Array(cols).fill(0));
    } else {
      grid = makeEmptyGrid(cols, rows);
    }
    if (Array.isArray(src.obstacles)) {
      applyObstacles(grid, src.obstacles);
    }

    const start = {
      x: Math.max(0, Math.min(cols - 1, src.start && Number.isInteger(src.start.x) ? src.start.x : 0)),
      y: Math.max(0, Math.min(rows - 1, src.start && Number.isInteger(src.start.y) ? src.start.y : rows - 1))
    };

    const targetPaint = (src.targetPaint && !Array.isArray(src.targetPaint))
      ? { ...src.targetPaint }
      : makePaintMap(src.targetPaint || []);

    const gifts = Array.isArray(src.gifts)
      ? src.gifts.map((g, i) => ({
          x: Number(g.x) || 0,
          y: Number(g.y) || 0,
          icon: g.icon || '🎁',
          name: g.name || `Regalo ${i + 1}`
        }))
      : [];

    const validation = (src.validation && typeof src.validation === 'object') ? src.validation : {};

    return {
      id: src.id || 'consigna_docente',
      teacherTag: src.teacherTag || 'CONSIGNA DEL DOCENTE',
      title: src.title || 'DESAFÍO PROPUESTO',
      description: src.description || src.prompt || '',
      prompt: src.description || src.prompt || '',
      objectiveSummary: src.objectiveSummary || 'Completar todos los objetivos de la consigna',
      badgeIcon: src.badgeIcon || '🧪',
      cols,
      rows,
      start,
      grid,
      targetPaint,
      gifts,
      goal: src.goal || null,
      goalIcon: src.goalIcon || '⭐',
      goalName: src.goalName || 'Meta final',
      // Validaciones configurables
      requireGoal: Boolean(validation.requireGoal ?? src.requireGoal),
      expectedFinalPos: validation.expectedFinalPos || src.expectedFinalPos || null,
      requireCleanOthers: (validation.requireCleanOthers ?? src.requireCleanOthers) !== false,
      requireRepeat: (validation.requireRepeat ?? src.requireRepeat) !== false,
      allowNestedRepeat: (validation.allowNestedRepeat ?? src.allowNestedRepeat) !== false,
      requireNestedRepeat: Boolean(validation.requireNestedRepeat ?? src.requireNestedRepeat),
      minRepeatExecSteps: Number.isFinite(Number(validation.minRepeatExecSteps ?? src.minRepeatExecSteps))
        ? Number(validation.minRepeatExecSteps ?? src.minRepeatExecSteps)
        : 2,
      // Ilustración / referencia visual del resultado esperado
      referenceIllustration: src.referenceIllustration || {
        title: 'Resultado esperado',
        caption: src.referenceCaption || 'Observá cómo debe quedar el mapa al finalizar tu programa.',
        hideBityEnd: true
      },
      // Sin pistas automáticas ni código de solución precargado
      hints: [],
      hideTargetOverlays: src.hideTargetOverlays !== false,
      victoryMsg: src.victoryMsg || '¡EXCELENTE TRABAJO!',
      victoryDetail: src.victoryDetail || '¡Resolviste el desafío utilizando REPETIR!',
      almostTitle: src.almostTitle || '¡MUY BIEN! YA CASI LO CONSEGUÍS.',
      almostDetail: src.almostDetail || 'Todavía hay algunos detalles que necesitás revisar. ¡Volvé a intentarlo!'
    };
  }

  /**
   * Catálogo de consignas administradas por el docente.
   * Por defecto se carga la primera consigna de demostración.
   */
  const RAW_PRUEBAS_CONSIGNAS = [
    {
      id: 'demo_escalera_navidena',
      teacherTag: 'CONSIGNA DE DEMOSTRACIÓN • DOCENTE',
      title: 'DESAFÍO: CONSTRUÍ UNA ESCALERA NAVIDEÑA',
      description: 'Programá a Bity para que pinte de negro una escalera ascendente de cuatro niveles y luego recoja el regalo navideño en la cima. Utilizá el bloque REPETIR para organizar las instrucciones.',
      objectiveSummary: 'Pintar de negro 4 escalones ascendentes y agarrar el regalo en la cima',
      badgeIcon: '🎄',
      cols: 5,
      rows: 5,
      start: { x: 0, y: 4 },
      // Obstáculos fuera de la diagonal para ambientar y validar colisiones sin impedir variantes válidas
      obstacles: [
        [0, 0],
        [0, 1],
        [3, 4],
        [4, 3],
        [4, 4]
      ],
      // Escalera ascendente de 4 niveles en color negro
      targetPaint: makePaintMap([
        [0, 4, 'black'],
        [1, 3, 'black'],
        [2, 2, 'black'],
        [3, 1, 'black']
      ]),
      gifts: [
        { x: 4, y: 0, icon: '🎁', name: 'Regalo navideño de la cima' }
      ],
      goal: null,
      validation: {
        requireGoal: false,
        requireCleanOthers: true,
        requireRepeat: true,
        allowNestedRepeat: true,
        requireNestedRepeat: false,
        minRepeatExecSteps: 4
      },
      referenceCaption: 'Escalera negra ascendente de 4 niveles + regalo recogido en la esquina superior derecha.',
      hideTargetOverlays: true,
      victoryMsg: '¡EXCELENTE TRABAJO!',
      victoryDetail: '¡Resolviste el desafío utilizando REPETIR!',
      almostTitle: '¡MUY BIEN! YA CASI LO CONSEGUÍS.',
      almostDetail: 'Todavía hay algunos detalles que necesitás revisar. ¡Volvé a intentarlo!'
    }
  ];

  const REPETICIONES_PRUEBAS_CONSIGNAS = RAW_PRUEBAS_CONSIGNAS.map(normalizePruebaConsigna);

  const api = {
    makeEmptyGrid,
    applyObstacles,
    makePaintMap,
    normalizePruebaConsigna,
    REPETICIONES_PRUEBAS_CONSIGNAS
  };

  global.REPETICIONES_PRUEBAS_CONSIGNAS = REPETICIONES_PRUEBAS_CONSIGNAS;
  global.normalizePruebaConsigna = normalizePruebaConsigna;
  global.RepeticionesPruebasData = api;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : global);
