/**
 * jovenesProgramadoresData.js
 * Contenidos teóricos, simulador real de movimientos en grilla, renderizadores SVG
 * y banco amplio de preguntas por grado (1.º a 5.º) para "DESAFÍO DE JÓVENES PROGRAMADORES".
 */
(function (root) {
  'use strict';

  const INSTR = {
    UP: 'MOVER HACIA ARRIBA.',
    DOWN: 'MOVER HACIA ABAJO.',
    RIGHT: 'MOVER HACIA LA DERECHA.',
    LEFT: 'MOVER HACIA LA IZQUIERDA.',
    PAINT_RED: 'PINTAR ROJO.',
    PAINT_BLACK: 'PINTAR NEGRO.',
    GRAB_GIFT: 'AGARRAR REGALO.'
  };

  function toCase(text, grade) {
    if (text == null) return '';
    const str = String(text);
    return Number(grade) === 1 ? str.toUpperCase() : str;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Simula paso a paso la ejecución real de instrucciones (incluyendo bloques REPETIR).
   */
  function simulateGridProgram(startPos, cols, rows, instructions, extra = {}) {
    let x = startPos.x;
    let y = startPos.y;
    const steps = [{ x, y, dx: 0, dy: 0, action: 'start' }];
    const paints = {};
    const collectedGifts = new Set();
    const obstacles = new Set((extra.obstacles || []).map(o => `${o.x},${o.y}`));
    const gifts = new Set((extra.gifts || []).map(g => `${g.x},${g.y}`));
    let hitWall = false;
    let hitObstacle = false;

    const expand = (list) => {
      const flat = [];
      for (const item of list || []) {
        if (item && typeof item === 'object' && item.repeat) {
          const times = Math.max(0, Number(item.repeat) || 0);
          const inner = expand(item.body || []);
          for (let i = 0; i < times; i++) {
            flat.push(...inner);
          }
        } else if (typeof item === 'string') {
          flat.push(item);
        }
      }
      return flat;
    };

    const flatList = expand(instructions);

    for (const cmd of flatList) {
      const norm = String(cmd).trim().toUpperCase().replace(/\.$/, '');
      let dx = 0;
      let dy = 0;
      let action = 'noop';

      if (norm === 'MOVER HACIA ARRIBA') { dy = -1; action = 'move'; }
      else if (norm === 'MOVER HACIA ABAJO') { dy = 1; action = 'move'; }
      else if (norm === 'MOVER HACIA LA DERECHA') { dx = 1; action = 'move'; }
      else if (norm === 'MOVER HACIA LA IZQUIERDA') { dx = -1; action = 'move'; }
      else if (norm === 'PINTAR ROJO') { paints[`${x},${y}`] = 'red'; action = 'paint_red'; }
      else if (norm === 'PINTAR NEGRO') { paints[`${x},${y}`] = 'black'; action = 'paint_black'; }
      else if (norm === 'AGARRAR REGALO') {
        if (gifts.has(`${x},${y}`)) collectedGifts.add(`${x},${y}`);
        action = 'grab';
      }

      if (action === 'move') {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) {
          hitWall = true;
        } else if (obstacles.has(`${nx},${ny}`)) {
          hitObstacle = true;
        } else {
          x = nx;
          y = ny;
        }
      }

      steps.push({ x, y, dx, dy, action, cmd });
    }

    return {
      finalPos: { x, y },
      steps,
      paints,
      collectedGifts,
      hitWall,
      hitObstacle,
      moveCount: steps.filter(s => s.action === 'move').length
    };
  }

  /**
   * Renderiza una grilla SVG nítida con Bity al inicio y opcionalmente el objetivo y la ruta real simulada.
   */
  function renderGridSvg(config, grade = 3) {
    const cols = config.cols || 5;
    const rows = config.rows || 4;
    const cellW = config.cellW || 38;
    const cellH = config.cellH || 34;
    const padX = 14;
    const padY = 12;
    const width = padX * 2 + cols * cellW;
    const height = padY * 2 + rows * cellH + 18;
    const start = config.start || { x: 0, y: rows - 1 };
    const target = config.target || null;
    const targetIcon = config.targetIcon || '⭐';
    const obstacles = config.obstacles || [];
    const gifts = config.gifts || [];
    const sim = config.instructions
      ? simulateGridProgram(start, cols, rows, config.instructions, { obstacles, gifts })
      : null;

    let svg = `<svg viewBox="0 0 ${width} ${height}" class="jp-grid-svg" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="0" y="0" width="${width}" height="${height}" rx="12" fill="#0f172a"/>`;

    const obsSet = new Set(obstacles.map(o => `${o.x},${o.y}`));
    const giftSet = new Set(gifts.map(g => `${g.x},${g.y}`));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const rx = padX + c * cellW;
        const ry = padY + r * cellH;
        const key = `${c},${r}`;
        const paint = sim && sim.paints[key];
        let fill = '#1e293b';
        let stroke = '#334155';
        if (paint === 'red') { fill = '#dc2626'; stroke = '#fca5a5'; }
        else if (paint === 'black') { fill = '#09090b'; stroke = '#94a3b8'; }
        else if (obsSet.has(key)) { fill = '#475569'; stroke = '#64748b'; }

        svg += `<rect x="${rx + 1.5}" y="${ry + 1.5}" width="${cellW - 3}" height="${cellH - 3}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>`;

        if (obsSet.has(key)) {
          svg += `<text x="${rx + cellW / 2}" y="${ry + cellH / 2 + 5}" text-anchor="middle" font-size="16">🪨</text>`;
        } else if (giftSet.has(key) && (!sim || !sim.collectedGifts.has(key))) {
          svg += `<text x="${rx + cellW / 2}" y="${ry + cellH / 2 + 5}" text-anchor="middle" font-size="16">🎁</text>`;
        }
      }
    }

    if (target) {
      const tx = padX + target.x * cellW + cellW / 2;
      const ty = padY + target.y * cellH + cellH / 2 + 6;
      svg += `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="18">${targetIcon}</text>`;
    }

    // Dibujar flechas del recorrido real simulado
    if (sim && sim.steps.length > 1) {
      for (let i = 1; i < sim.steps.length; i++) {
        const prev = sim.steps[i - 1];
        const cur = sim.steps[i];
        if (cur.action === 'move') {
          const x1 = padX + prev.x * cellW + cellW / 2;
          const y1 = padY + prev.y * cellH + cellH / 2;
          const x2 = padX + cur.x * cellW + cellW / 2;
          const y2 = padY + cur.y * cellH + cellH / 2;
          if (x1 === x2 && y1 === y2) continue;
          const ang = Math.atan2(y2 - y1, x2 - x1);
          const tipX = x2 - Math.cos(ang) * 7;
          const tipY = y2 - Math.sin(ang) * 7;
          svg += `<line x1="${x1}" y1="${y1}" x2="${tipX}" y2="${tipY}" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>`;
          const hl = 6;
          const p1x = tipX - hl * Math.cos(ang - Math.PI / 6);
          const p1y = tipY - hl * Math.sin(ang - Math.PI / 6);
          const p2x = tipX - hl * Math.cos(ang + Math.PI / 6);
          const p2y = tipY - hl * Math.sin(ang + Math.PI / 6);
          svg += `<polygon points="${tipX},${tipY} ${p1x},${p1y} ${p2x},${p2y}" fill="#4ade80"/>`;
        }
      }
    }

    // Marcador INICIO
    const sx = padX + start.x * cellW + cellW / 2;
    const sy = padY + start.y * cellH + cellH / 2;
    svg += `<circle cx="${sx}" cy="${sy}" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.6"/>`;

    // Bity en su posición actual/final (o candidata visual si overrideFinalPos está presente)
    const bPos = config.overrideFinalPos || (sim ? sim.finalPos : start);
    const bx = padX + bPos.x * cellW + cellW / 2;
    const by = padY + bPos.y * cellH + cellH / 2;
    if (config.overrideFinalPos) {
      svg += `<circle cx="${bx}" cy="${by}" r="14" fill="rgba(250, 204, 21, 0.22)" stroke="#facc15" stroke-width="1.8" stroke-dasharray="3 2"/>`;
    }
    svg += `<rect x="${bx - 9}" y="${by - 9}" width="18" height="16" rx="4" fill="#0284c7" stroke="#facc15" stroke-width="2"/>`;
    svg += `<rect x="${bx - 5}" y="${by - 5}" width="3.5" height="3.5" fill="#ffffff"/>`;
    svg += `<rect x="${bx + 1.5}" y="${by - 5}" width="3.5" height="3.5" fill="#ffffff"/>`;

    const startLbl = toCase('● Inicio', grade);
    const bityLbl = toCase('🤖 Bity', grade);
    const goalLbl = target ? toCase(`  ${targetIcon} Meta`, grade) : '';
    const legendText = config.overrideFinalPos
      ? toCase(`${startLbl}   🤖 Posición final (C${bPos.x + 1}, F${bPos.y + 1})`, grade)
      : (sim ? `${startLbl}   ${bityLbl} (${sim.moveCount} pasos)${goalLbl}` : `${bityLbl}   ${goalLbl}`);
    svg += `<text x="${padX}" y="${height - 5}" font-size="9.5" font-weight="700" fill="#cbd5e1">${toCase(legendText, grade)}</text>`;
    svg += `</svg>`;
    return svg;
  }

  function formatCodeLines(instructions, grade = 3) {
    const out = [];
    for (const item of instructions || []) {
      if (item && typeof item === 'object' && item.repeat) {
        out.push(toCase(`REPETIR ${item.repeat} VECES:`, grade));
        for (const sub of item.body || []) {
          out.push(toCase(`  - ${sub}`, grade));
        }
      } else {
        out.push(toCase(`- ${item}`, grade));
      }
    }
    return out.join('\n');
  }

  /**
   * Unidades del Repaso Teórico (5 temas requeridos).
   */
  const THEORY_TOPICS = [
    {
      id: 'tema_1',
      badge: 'Tema 1 de 5',
      title: '¿Qué es una instrucción?',
      definition: 'Una instrucción es una orden que le damos a Bity para que haga algo.',
      extraText: 'Cada instrucción le indica a Bity una acción clara y exacta qué debe hacer en el mapa.',
      interactiveType: 'actions_showcase',
      actions: [
        { cmd: INSTR.UP, label: 'MOVER HACIA ARRIBA.', desc: 'Bity sube una casilla en el mapa.', start: { x: 1, y: 2 } },
        { cmd: INSTR.DOWN, label: 'MOVER HACIA ABAJO.', desc: 'Bity baja una casilla en el mapa.', start: { x: 1, y: 0 } },
        { cmd: INSTR.RIGHT, label: 'MOVER HACIA LA DERECHA.', desc: 'Bity avanza un lugar hacia la derecha.', start: { x: 0, y: 1 } },
        { cmd: INSTR.LEFT, label: 'MOVER HACIA LA IZQUIERDA.', desc: 'Bity se mueve un lugar hacia la izquierda.', start: { x: 2, y: 1 } },
        { cmd: INSTR.PAINT_RED, label: 'PINTAR ROJO.', desc: 'Bity pinta de color rojo la casilla donde está.', start: { x: 1, y: 1 } },
        { cmd: INSTR.PAINT_BLACK, label: 'PINTAR NEGRO.', desc: 'Bity pinta de color negro la casilla donde está.', start: { x: 1, y: 1 } },
        { cmd: INSTR.GRAB_GIFT, label: 'AGARRAR REGALO.', desc: 'Bity recoge el regalo de su casilla.', start: { x: 1, y: 1 }, gifts: [{ x: 1, y: 1 }] }
      ]
    },
    {
      id: 'tema_2',
      badge: 'Tema 2 de 5',
      title: '¿Qué es un algoritmo?',
      definition: 'Un algoritmo es un conjunto de pasos ordenados que seguimos para resolver un problema o realizar una tarea.',
      extraText: 'El orden es importante porque debemos seguir los pasos correctamente para lograr lo que queremos.',
      interactiveType: 'backpack_steps',
      everydayTitle: 'Ejemplo cotidiano: Para preparar la mochila',
      steps: [
        { num: 1, icon: '🎒', text: '1. Buscar la mochila.', detail: 'Primero encontramos nuestra mochila vacía.' },
        { num: 2, icon: '📓', text: '2. Colocar los cuadernos.', detail: 'Guardamos los cuadernos ordenados adentro.' },
        { num: 3, icon: '✏️', text: '3. Guardar la cartuchera.', detail: 'Ponemos lápices y colores en la cartuchera y adentro.' },
        { num: 4, icon: '🤐', text: '4. Cerrar la mochila.', detail: 'Al final cerramos el cierre para que no se caiga nada.' }
      ]
    },
    {
      id: 'tema_3',
      badge: 'Tema 3 de 5',
      title: '¿Cómo damos instrucciones a Bity?',
      definition: 'Ordenamos una secuencia de instrucciones paso a paso para que Bity llegue hasta la estrella.',
      extraText: 'Las instrucciones deben estar en el orden correcto. Si las desordenamos, Bity puede ir a otro lugar.',
      interactiveType: 'compare_sequences',
      map: { cols: 4, rows: 3, start: { x: 0, y: 2 }, target: { x: 2, y: 1 }, targetIcon: '⭐' },
      goodTitle: 'Ejemplo 1: Orden correcto (¡Llega a la estrella!)',
      goodInstructions: [INSTR.RIGHT, INSTR.RIGHT, INSTR.UP],
      badTitle: 'Ejemplo 2: Instrucciones desordenadas (No llega a la estrella)',
      badInstructions: [INSTR.DOWN, INSTR.LEFT, INSTR.RIGHT]
    },
    {
      id: 'tema_4',
      badge: 'Tema 4 de 5',
      title: '¿Qué es repetir?',
      definition: 'Repetir significa hacer la misma acción varias veces sin tener que escribirla una y otra vez.',
      extraText: 'En lugar de escribir cuatro veces la misma instrucción, podemos usar el bloque REPETIR.',
      interactiveType: 'compare_repeat',
      map: { cols: 5, rows: 2, start: { x: 0, y: 1 }, target: { x: 4, y: 1 }, targetIcon: '⭐' },
      withoutRepeatTitle: 'Ejemplo 1: Sin repetir (4 bloques sueltos)',
      withoutRepeat: [INSTR.RIGHT, INSTR.RIGHT, INSTR.RIGHT, INSTR.RIGHT],
      withRepeatTitle: 'Ejemplo 2: Utilizando REPETIR (más corto y claro)',
      withRepeat: [{ repeat: 4, body: [INSTR.RIGHT] }]
    },
    {
      id: 'tema_5',
      badge: 'Tema 5 de 5',
      title: 'Interpretar un código',
      definition: 'Para saber qué hará Bity, leemos las instrucciones en orden y contamos cuántas veces se repiten.',
      extraText: 'La cantidad del bloque REPETIR indica cuántas veces se ejecuta todo el grupo de instrucciones interiores, respetando siempre su orden.',
      interactiveType: 'interpret_loop',
      map: { cols: 5, rows: 4, start: { x: 0, y: 3 }, target: { x: 3, y: 0 }, targetIcon: '⭐' },
      code: [{ repeat: 3, body: [INSTR.RIGHT, INSTR.UP] }],
      bullets: [
        'Bity realiza primero MOVER HACIA LA DERECHA y luego MOVER HACIA ARRIBA, en ese orden.',
        'Repite toda la secuencia tres veces seguidas formando tres escalones.',
        'En total hace 3 movimientos a la derecha y 3 movimientos hacia arriba.'
      ]
    }
  ];

  // =========================================================================
  // GENERADOR DE PREGUNTAS VALIDADAS POR GRADO (1.º A 5.º)
  // =========================================================================

  function buildRouteQuestion({ id, grade, category, map, prompt, sequences, explanation }) {
    const simulated = sequences.map(seq => {
      const sim = simulateGridProgram(map.start, map.cols, map.rows, seq.instructions, { obstacles: map.obstacles, gifts: map.gifts });
      const reachesTarget = sim.finalPos.x === map.target.x && sim.finalPos.y === map.target.y && !sim.hitWall && !sim.hitObstacle;
      return {
        text: formatCodeLines(seq.instructions, grade),
        isCorrect: reachesTarget,
        sim
      };
    });
    const correctCount = simulated.filter(o => o.isCorrect).length;
    if (correctCount === 0) {
      throw new Error(`Invalid route question ${id}: zero sequences reach target`);
    }
    return {
      id,
      grade,
      category,
      qType: correctCount > 1 ? 'multi_route' : 'map_route',
      multiSelect: correctCount > 1,
      question: toCase(prompt, grade),
      hintBadge: correctCount > 1 ? toCase('ELEGÍ TODAS LAS RESPUESTAS CORRECTAS.', grade) : null,
      mapSvg: renderGridSvg({ ...map, targetIcon: map.targetIcon || '⭐' }, grade),
      options: simulated.map(o => ({ text: o.text, isCorrect: o.isCorrect })),
      explanation: toCase(explanation, grade)
    };
  }

  function buildVisualRepeatQuestion({ id, grade, category, map, instructions, prompt, wrongConfigs, explanation }) {
    const correctSim = simulateGridProgram(map.start, map.cols, map.rows, instructions, { obstacles: map.obstacles, gifts: map.gifts });
    const opts = [
      {
        caption: toCase(wrongConfigs.correctCaption, grade),
        svgHtml: renderGridSvg({ ...map, instructions }, grade),
        isCorrect: true,
        sig: JSON.stringify(correctSim.steps.map(s => `${s.x},${s.y},${s.action}`))
      }
    ];
    for (const wc of wrongConfigs.wrongs) {
      const wSim = simulateGridProgram(map.start, map.cols, map.rows, wc.instructions, { obstacles: map.obstacles, gifts: map.gifts });
      const sig = JSON.stringify(wSim.steps.map(s => `${s.x},${s.y},${s.action}`));
      opts.push({
        caption: toCase(wc.caption, grade),
        svgHtml: renderGridSvg({ ...map, instructions: wc.instructions }, grade),
        isCorrect: sig === opts[0].sig,
        sig
      });
    }
    return {
      id,
      grade,
      category,
      qType: 'repeat_multi_visual',
      multiSelect: false,
      codeSnippet: formatCodeLines(instructions, grade),
      question: toCase(prompt, grade),
      options: opts,
      explanation: toCase(explanation, grade)
    };
  }

  function buildFinalCellQuestion({ id, grade, category, map, instructions, prompt, candidateCells, explanation, isAdvancedChallenge = false }) {
    const realSim = simulateGridProgram(map.start, map.cols, map.rows, instructions, { obstacles: map.obstacles, gifts: map.gifts });
    if (realSim.hitWall || realSim.hitObstacle) {
      throw new Error(`Invalid final cell question ${id}: program hits wall or obstacle`);
    }
    const opts = candidateCells.map(cell => {
      const isMatch = cell.x === realSim.finalPos.x && cell.y === realSim.finalPos.y;
      return {
        caption: toCase(cell.caption || `Columna ${cell.x + 1}, Fila ${cell.y + 1}`, grade),
        svgHtml: renderGridSvg({ ...map, overrideFinalPos: { x: cell.x, y: cell.y } }, grade),
        isCorrect: isMatch
      };
    });
    if (opts.filter(o => o.isCorrect).length !== 1) {
      throw new Error(`Invalid final cell question ${id}: expected exactly 1 matching cell for (${realSim.finalPos.x},${realSim.finalPos.y})`);
    }
    return {
      id,
      grade,
      category,
      isAdvancedChallenge,
      qType: 'repeat_multi_visual',
      multiSelect: false,
      mapSvg: renderGridSvg({ ...map }, grade),
      codeSnippet: formatCodeLines(instructions, grade),
      question: toCase(prompt, grade),
      options: opts,
      explanation: toCase(explanation, grade)
    };
  }

  function buildOrderStepsQuestion({ id, grade, category, map, prompt, correctSeq, distractors = [], explanation }) {
    // Asegurar que la secuencia correcta realmente llegue al objetivo en simulación
    const check = simulateGridProgram(map.start, map.cols, map.rows, correctSeq, { obstacles: map.obstacles, gifts: map.gifts });
    if (check.finalPos.x !== map.target.x || check.finalPos.y !== map.target.y) {
      throw new Error(`Order question ${id} does not reach target`);
    }
    return {
      id,
      grade,
      category,
      qType: 'order_steps',
      multiSelect: false,
      question: toCase(prompt, grade),
      map,
      mapSvg: renderGridSvg({ ...map, targetIcon: map.targetIcon || '🎁' }, grade),
      correctSeq: correctSeq.map(c => toCase(c, grade)),
      tilesPool: shuffleArray([...correctSeq, ...distractors]).map((c, idx) => ({
        tileId: `${id}_t_${idx}`,
        cmd: toCase(c, grade)
      })),
      explanation: toCase(explanation, grade)
    };
  }

  /**
   * Construye un banco completo de preguntas adaptadas para un grado específico (1..5).
   * Garantiza variedad entre los 3 intentos: >= 4 preguntas por cada categoría.
   */
  function getQuestionBankForGrade(gradeNum) {
    const g = Math.max(1, Math.min(5, parseInt(gradeNum, 10) || 1));
    const bank = [];

    // -------------------------------------------------------------------
    // 1. INSTRUCCIONES (mínimo 5 por grado -> varía entre los 3 intentos)
    // -------------------------------------------------------------------
    bank.push({
      id: `jp_g${g}_ins_def`,
      grade: g,
      category: 'instrucciones',
      qType: 'single',
      multiSelect: false,
      question: toCase('¿Qué es una instrucción?', g),
      options: [
        { text: toCase('Una orden que le damos a Bity para que haga algo.', g), isCorrect: true },
        { text: toCase('Un dibujo decorativo.', g), isCorrect: false },
        { text: toCase('Una estrella del cielo.', g), isCorrect: false },
        { text: toCase('Un animal del campo.', g), isCorrect: false }
      ],
      explanation: toCase('Una instrucción es una orden clara que le indica a Bity qué acción realizar.', g)
    });

    bank.push({
      id: `jp_g${g}_ins_move_multi`,
      grade: g,
      category: 'instrucciones',
      qType: 'multi',
      multiSelect: true,
      hintBadge: toCase('ELEGÍ TODAS LAS RESPUESTAS CORRECTAS.', g),
      question: toCase('¿Cuáles de estas instrucciones hacen que Bity se mueva?', g),
      options: [
        { text: toCase(INSTR.UP, g), isCorrect: true },
        { text: toCase(INSTR.PAINT_RED, g), isCorrect: false },
        { text: toCase(INSTR.RIGHT, g), isCorrect: true },
        { text: toCase(INSTR.GRAB_GIFT, g), isCorrect: false }
      ],
      explanation: toCase('MOVER HACIA ARRIBA y MOVER HACIA LA DERECHA desplazan a Bity; pintar y agarrar no lo mueven de casilla.', g)
    });

    bank.push({
      id: `jp_g${g}_ins_paint`,
      grade: g,
      category: 'instrucciones',
      qType: g === 1 ? 'single' : 'multi',
      multiSelect: g > 1,
      hintBadge: g > 1 ? toCase('ELEGÍ TODAS LAS RESPUESTAS CORRECTAS.', g) : null,
      question: g === 1
        ? toCase('¿Qué instrucción pinta una casilla de color rojo?', g)
        : toCase('¿Cuáles de estas instrucciones sirven para pintar casillas?', g),
      options: g === 1
        ? [
            { text: toCase(INSTR.PAINT_RED, g), isCorrect: true },
            { text: toCase(INSTR.RIGHT, g), isCorrect: false },
            { text: toCase(INSTR.GRAB_GIFT, g), isCorrect: false },
            { text: toCase(INSTR.UP, g), isCorrect: false }
          ]
        : [
            { text: toCase(INSTR.PAINT_RED, g), isCorrect: true },
            { text: toCase(INSTR.UP, g), isCorrect: false },
            { text: toCase(INSTR.PAINT_BLACK, g), isCorrect: true },
            { text: toCase(INSTR.LEFT, g), isCorrect: false }
          ],
      explanation: toCase(g === 1 ? 'PINTAR ROJO cambia el color de la casilla actual a rojo.' : 'PINTAR ROJO y PINTAR NEGRO pintan la casilla en la que está Bity.', g)
    });

    bank.push({
      id: `jp_g${g}_ins_gift`,
      grade: g,
      category: 'instrucciones',
      qType: 'single',
      multiSelect: false,
      question: toCase('Si Bity está parado sobre una casilla que tiene un regalo, ¿qué instrucción debe usar para recogerlo?', g),
      options: [
        { text: toCase(INSTR.GRAB_GIFT, g), isCorrect: true },
        { text: toCase(INSTR.PAINT_BLACK, g), isCorrect: false },
        { text: toCase(INSTR.DOWN, g), isCorrect: false },
        { text: toCase(INSTR.LEFT, g), isCorrect: false }
      ],
      explanation: toCase('AGARRAR REGALO sirve para recoger el regalo de la casilla donde se encuentra Bity.', g)
    });

    bank.push({
      id: `jp_g${g}_ins_move2`,
      grade: g,
      category: 'instrucciones',
      qType: g === 1 ? 'single' : 'multi',
      multiSelect: g > 1,
      directionGuide: g > 1,
      hintBadge: g > 1 ? toCase('ELEGÍ TODAS LAS RESPUESTAS CORRECTAS.', g) : null,
      question: g === 1
        ? '¿QUÉ INSTRUCCIÓN MUEVE A BITY EN HORIZONTAL O HACIA ABAJO?'
        : toCase('Marcá todas las órdenes que sirven para mover a Bity en horizontal o vertical:', g),
      options: g === 1
        ? [
            { text: toCase(INSTR.DOWN, 1), isCorrect: true },
            { text: toCase(INSTR.PAINT_RED, 1), isCorrect: false },
            { text: toCase(INSTR.PAINT_BLACK, 1), isCorrect: false },
            { text: toCase(INSTR.GRAB_GIFT, 1), isCorrect: false }
          ]
        : [
            { text: toCase(INSTR.LEFT, g), isCorrect: true },
            { text: toCase(INSTR.DOWN, g), isCorrect: true },
            { text: toCase(INSTR.PAINT_BLACK, g), isCorrect: false },
            { text: toCase(INSTR.GRAB_GIFT, g), isCorrect: false }
          ],
      explanation: toCase(
        g === 1 ? 'MOVER HACIA ABAJO HACE QUE BITY BAJE UNA CASILLA.' : 'MOVER HACIA LA IZQUIERDA y MOVER HACIA ABAJO cambian la posición de Bity.',
        g
      )
    });

    // -------------------------------------------------------------------
    // 2. ALGORITMOS Y ORDEN (adaptado por grado: mapas, mochila y ordenamiento real)
    // -------------------------------------------------------------------
    bank.push({
      id: `jp_g${g}_alg_def`,
      grade: g,
      category: 'algoritmos',
      qType: 'single',
      multiSelect: false,
      question: toCase('¿Qué es un algoritmo?', g),
      options: [
        { text: toCase('Un conjunto de pasos ordenados para resolver un problema o realizar una tarea.', g), isCorrect: true },
        { text: toCase('Una lista de palabras sin ningún orden.', g), isCorrect: false },
        { text: toCase('Un color de fondo en la pantalla.', g), isCorrect: false },
        { text: toCase('Un botón apagado.', g), isCorrect: false }
      ],
      explanation: toCase('Un algoritmo siempre tiene pasos ordenados que seguimos para cumplir un objetivo.', g)
    });

    bank.push({
      id: `jp_g${g}_alg_mochila`,
      grade: g,
      category: 'algoritmos',
      qType: 'single',
      multiSelect: false,
      question: toCase('Para preparar la mochila correctamente, ¿cuál de estos algoritmos tiene los pasos en el orden correcto?', g),
      options: [
        { text: toCase('1. Buscar la mochila → 2. Colocar cuadernos → 3. Guardar cartuchera → 4. Cerrar la mochila.', g), isCorrect: true },
        { text: toCase('1. Cerrar la mochila → 2. Guardar cartuchera → 3. Buscar la mochila → 4. Colocar cuadernos.', g), isCorrect: false },
        { text: toCase('1. Colocar cuadernos → 2. Cerrar la mochila → 3. Buscar la mochila → 4. Guardar cartuchera.', g), isCorrect: false },
        { text: toCase('1. Guardar cartuchera → 2. Cerrar la mochila → 3. Colocar cuadernos → 4. Buscar la mochila.', g), isCorrect: false }
      ],
      explanation: toCase('No podemos cerrar la mochila antes de buscarla y guardar los útiles adentro.', g)
    });

    // Mapa real con selección de secuencia (1 o 2 secuencias válidas según el grado)
    bank.push(buildRouteQuestion({
      id: `jp_g${g}_alg_route1`,
      grade: g,
      category: 'algoritmos',
      map: { cols: 4, rows: 3, start: { x: 0, y: 2 }, target: { x: 2, y: 1 }, targetIcon: '⭐' },
      prompt: '¿Cuál de las siguientes secuencias de instrucciones hará que Bity llegue hasta la estrella?',
      sequences: [
        { instructions: [INSTR.RIGHT, INSTR.RIGHT, INSTR.UP] },
        { instructions: [INSTR.LEFT, INSTR.UP, INSTR.DOWN] },
        { instructions: [INSTR.DOWN, INSTR.RIGHT, INSTR.RIGHT] },
        { instructions: [INSTR.UP, INSTR.UP, INSTR.RIGHT] }
      ],
      explanation: 'Desde abajo a la izquierda, 2 pasos a la derecha y 1 arriba llevan justo a la estrella.'
    }));

    // Ordenar instrucciones interactivo (Bity llega al regalo)
    if (g === 1) {
      bank.push(buildOrderStepsQuestion({
        id: 'jp_g1_alg_order',
        grade: 1,
        category: 'algoritmos',
        map: { cols: 3, rows: 2, start: { x: 0, y: 1 }, target: { x: 2, y: 0 }, targetIcon: '🎁' },
        prompt: 'AYUDÁ A BITY A LLEGAR HASTA EL REGALO. TOCÁ LOS BLOQUES EN EL ORDEN CORRECTO:',
        correctSeq: [INSTR.RIGHT, INSTR.RIGHT, INSTR.UP],
        explanation: 'PRIMERO DOS PASOS A LA DERECHA Y LUEGO UN PASO ARRIBA PARA LLEGAR AL REGALO.'
      }));
    } else if (g <= 3) {
      bank.push(buildOrderStepsQuestion({
        id: `jp_g${g}_alg_order`,
        grade: g,
        category: 'algoritmos',
        map: { cols: 4, rows: 3, start: { x: 0, y: 2 }, target: { x: 2, y: 0 }, obstacles: [{ x: 1, y: 2 }], targetIcon: '🎁' },
        prompt: 'Ayudá a Bity a esquivar la roca y llegar hasta el regalo. Ordená las instrucciones:',
        correctSeq: [INSTR.UP, INSTR.UP, INSTR.RIGHT, INSTR.RIGHT],
        explanation: 'Como hay una roca a la derecha, primero sube 2 casillas y luego avanza 2 a la derecha.'
      }));
    } else {
      bank.push(buildOrderStepsQuestion({
        id: `jp_g${g}_alg_order`,
        grade: g,
        category: 'algoritmos',
        map: { cols: 4, rows: 3, start: { x: 0, y: 0 }, target: { x: 3, y: 2 }, obstacles: [{ x: 1, y: 0 }, { x: 0, y: 2 }], targetIcon: '🎁' },
        prompt: 'Ayudá a Bity a esquivar las rocas y alcanzar el regalo. Elegí el orden correcto de los pasos:',
        correctSeq: [INSTR.DOWN, INSTR.RIGHT, INSTR.RIGHT, INSTR.RIGHT, INSTR.DOWN],
        explanation: 'Baja 1 lugar para esquivar la primera roca, cruza 3 a la derecha y baja 1 más al regalo.'
      }));
    }

    // Segunda pregunta de rutas para variedad entre intentos (incluye 2 caminos válidos en grados 2-5)
    bank.push(buildRouteQuestion({
      id: `jp_g${g}_alg_route2`,
      grade: g,
      category: 'algoritmos',
      map: { cols: 4, rows: 3, start: { x: 1, y: 2 }, target: { x: 2, y: 1 }, targetIcon: '⭐' },
      prompt: g === 1
        ? '¿QUÉ INSTRUCCIONES HACEN QUE BITY LLEGUE A LA ESTRELLA?'
        : 'Observá el mapa. ¿Cuáles de estas secuencias logran llevar a Bity hasta la estrella?',
      sequences: g === 1
        ? [
            { instructions: [INSTR.RIGHT, INSTR.UP] },
            { instructions: [INSTR.LEFT, INSTR.DOWN] },
            { instructions: [INSTR.LEFT, INSTR.UP] },
            { instructions: [INSTR.DOWN, INSTR.RIGHT] }
          ]
        : [
            { instructions: [INSTR.RIGHT, INSTR.UP] },
            { instructions: [INSTR.UP, INSTR.RIGHT] },
            { instructions: [INSTR.LEFT, INSTR.UP] },
            { instructions: [INSTR.DOWN, INSTR.LEFT] }
          ],
      explanation: g === 1
        ? 'UN PASO A LA DERECHA Y UNO HACIA ARRIBA LLEVAN A LA ESTRELLA.'
        : 'Tanto ir primero a la derecha y subir, como subir primero y luego ir a la derecha, llegan a la misma estrella.'
    }));

    // -------------------------------------------------------------------
    // 3. INTERPRETACIÓN DE CÓDIGOS (mínimo 5 por grado + detección de errores)
    // -------------------------------------------------------------------
    bank.push(buildVisualRepeatQuestion({
      id: `jp_g${g}_int_stair`,
      grade: g,
      category: 'interpretacion',
      map: { cols: 4, rows: 4, start: { x: 0, y: 0 }, target: { x: 2, y: 2 }, targetIcon: '⭐' },
      instructions: [{ repeat: 2, body: [INSTR.RIGHT, INSTR.DOWN] }],
      prompt: '¿Qué hará Bity cuando ejecute este código?',
      wrongConfigs: {
        correctCaption: 'Bity avanza derecha y abajo dos veces en orden, llegando a la estrella.',
        wrongs: [
          { instructions: [INSTR.RIGHT, INSTR.RIGHT], caption: 'Bity avanza solo hacia la derecha.' },
          { instructions: [INSTR.DOWN], caption: 'Bity hace un único movimiento hacia abajo.' },
          { instructions: [INSTR.UP, INSTR.LEFT], caption: 'Bity se mueve arriba y a la izquierda.' }
        ]
      },
      explanation: 'El bloque REPETIR 2 VECES ejecuta la secuencia (derecha y abajo) dos veces completas en orden.'
    }));

    bank.push({
      id: `jp_g${g}_int_paint_trace`,
      grade: g,
      category: 'interpretacion',
      qType: 'single',
      multiSelect: false,
      codeSnippet: formatCodeLines(
        g <= 2
          ? [INSTR.RIGHT, INSTR.PAINT_RED, INSTR.RIGHT]
          : [INSTR.RIGHT, INSTR.PAINT_RED, INSTR.UP, INSTR.PAINT_BLACK],
        g
      ),
      question: toCase(
        g <= 2
          ? '¿En qué momento pinta Bity de rojo?'
          : 'Al terminar este código, ¿cuántas casillas pintadas quedan y de qué colores?',
        g
      ),
      options: g <= 2
        ? [
            { text: toCase('Después de dar el primer paso hacia la derecha.', g), isCorrect: true },
            { text: toCase('Antes de empezar a moverse.', g), isCorrect: false },
            { text: toCase('Nunca pinta ninguna casilla.', g), isCorrect: false },
            { text: toCase('Después de dar cinco pasos hacia arriba.', g), isCorrect: false }
          ]
        : [
            { text: toCase('2 casillas pintadas: 1 roja y 1 negra.', g), isCorrect: true },
            { text: toCase('4 casillas todas pintadas de rojo.', g), isCorrect: false },
            { text: toCase('1 sola casilla pintada de negro.', g), isCorrect: false },
            { text: toCase('Ninguna casilla queda pintada.', g), isCorrect: false }
          ],
      explanation: toCase('Las instrucciones se ejecutan siempre de arriba hacia abajo, una después de otra.', g)
    });

    // Detección de errores (TIPO 7) adaptado al grado
    if (g === 1) {
      bank.push({
        id: 'jp_g1_int_err1',
        grade: 1,
        category: 'interpretacion',
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg({ cols: 4, rows: 2, start: { x: 0, y: 1 }, target: { x: 3, y: 1 }, targetIcon: '⭐' }, 1),
        codeSnippet: formatCodeLines([INSTR.RIGHT, INSTR.RIGHT, INSTR.DOWN], 1),
        question: '¿QUÉ INSTRUCCIÓN DEBERÍAMOS CAMBIAR PARA QUE BITY LLEGUE A LA ESTRELLA?',
        options: [
          { text: 'CAMBIAR LA TERCERA INSTRUCCIÓN POR MOVER HACIA LA DERECHA.', isCorrect: true },
          { text: 'CAMBIAR LA PRIMERA INSTRUCCIÓN POR MOVER HACIA ARRIBA.', isCorrect: false },
          { text: 'CAMBIAR TODO POR MOVER HACIA LA IZQUIERDA.', isCorrect: false },
          { text: 'AGREGAR PINTAR NEGRO.', isCorrect: false }
        ],
        explanation: 'FALTABA UN PASO MÁS A LA DERECHA EN LUGAR DE BAJAR.'
      });
    } else if (g <= 3) {
      bank.push({
        id: `jp_g${g}_int_err`,
        grade: g,
        category: 'interpretacion',
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg({ cols: 4, rows: 3, start: { x: 0, y: 2 }, target: { x: 2, y: 1 }, targetIcon: '⭐' }, g),
        codeSnippet: formatCodeLines([INSTR.RIGHT, INSTR.RIGHT, INSTR.DOWN], g),
        question: '¿Qué instrucción deberíamos cambiar para que Bity llegue a la estrella?',
        options: [
          { text: 'Cambiar MOVER HACIA ABAJO. por MOVER HACIA ARRIBA.', isCorrect: true },
          { text: 'Cambiar el primer MOVER HACIA LA DERECHA. por MOVER HACIA LA IZQUIERDA.', isCorrect: false },
          { text: 'Agregar PINTAR ROJO. al comienzo.', isCorrect: false },
          { text: 'Quitar todos los movimientos hacia la derecha.', isCorrect: false }
        ],
        explanation: 'La estrella está 1 casilla arriba después de avanzar 2 a la derecha.'
      });
    } else {
      bank.push({
        id: `jp_g${g}_int_err`,
        grade: g,
        category: 'interpretacion',
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg({ cols: 5, rows: 3, start: { x: 0, y: 2 }, target: { x: 4, y: 1 }, targetIcon: '⭐' }, g),
        codeSnippet: formatCodeLines([{ repeat: 4, body: [INSTR.RIGHT] }, INSTR.DOWN], g),
        question: '¿Qué instrucción debemos corregir en este código para que Bity alcance la estrella?',
        options: [
          { text: 'Cambiar el bloque final MOVER HACIA ABAJO. por MOVER HACIA ARRIBA.', isCorrect: true },
          { text: 'Cambiar REPETIR 4 VECES por REPETIR 2 VECES.', isCorrect: false },
          { text: 'Cambiar MOVER HACIA LA DERECHA. por MOVER HACIA LA IZQUIERDA.', isCorrect: false },
          { text: 'Agregar AGARRAR REGALO. antes de moverse.', isCorrect: false }
        ],
        explanation: 'Los 4 pasos a la derecha dejan a Bity justo debajo de la estrella; por eso el último movimiento debe ser hacia arriba.'
      });
    }

    bank.push(buildVisualRepeatQuestion({
      id: `jp_g${g}_int_step_order`,
      grade: g,
      category: 'interpretacion',
      map: { cols: 4, rows: 3, start: { x: 0, y: 2 }, target: { x: 3, y: 1 }, targetIcon: '⭐' },
      instructions: g === 1 ? [INSTR.RIGHT, INSTR.RIGHT, INSTR.UP, INSTR.RIGHT] : [INSTR.UP, INSTR.RIGHT, INSTR.RIGHT, INSTR.RIGHT],
      prompt: 'Observá este código. ¿Qué imagen muestra el recorrido que hace Bity?',
      wrongConfigs: {
        correctCaption: g === 1 ? 'Avanza 2 a la derecha, sube 1 y avanza 1 más a la derecha.' : 'Sube 1 lugar y luego avanza 3 pasos a la derecha hasta la estrella.',
        wrongs: [
          { instructions: [INSTR.RIGHT, INSTR.DOWN], caption: 'Va a la derecha y luego baja.' },
          { instructions: [INSTR.LEFT, INSTR.UP], caption: 'Se mueve hacia la izquierda.' },
          { instructions: [INSTR.UP, INSTR.UP], caption: 'Solo sube dos casillas.' }
        ]
      },
      explanation: 'Cada flecha verde en el diagrama sigue exactamente una instrucción del código en orden.'
    }));

    bank.push({
      id: `jp_g${g}_int_count_total`,
      grade: g,
      category: 'interpretacion',
      qType: 'single',
      multiSelect: false,
      codeSnippet: formatCodeLines(
        g <= 2
          ? [INSTR.RIGHT, INSTR.UP, INSTR.RIGHT]
          : [INSTR.RIGHT, { repeat: 2, body: [INSTR.UP, INSTR.RIGHT] }, INSTR.PAINT_RED],
        g
      ),
      question: toCase(
        g <= 2
          ? '¿Cuántos movimientos hace Bity en total al ejecutar este código?'
          : '¿Cuántos pasos hacia LA DERECHA y cuántos pasos hacia ARRIBA da Bity en total?',
        g
      ),
      options: g <= 2
        ? [
            { text: toCase('3 movimientos en total.', g), isCorrect: true },
            { text: toCase('1 movimiento en total.', g), isCorrect: false },
            { text: toCase('5 movimientos en total.', g), isCorrect: false },
            { text: toCase('6 movimientos en total.', g), isCorrect: false }
          ]
        : [
            { text: toCase('3 pasos a la derecha y 2 pasos hacia arriba.', g), isCorrect: true },
            { text: toCase('2 pasos a la derecha y 3 pasos hacia arriba.', g), isCorrect: false },
            { text: toCase('1 paso a la derecha y 1 paso hacia arriba.', g), isCorrect: false },
            { text: toCase('4 pasos a la derecha y 4 pasos hacia arriba.', g), isCorrect: false }
          ],
      explanation: toCase(g <= 2 ? 'Tiene 3 instrucciones de movimiento seguidas.' : 'El primer paso va afuera (1 derecha) y el ciclo REPETIR 2 agrega 2 derecha y 2 arriba.', g)
    });

    // -------------------------------------------------------------------
    // 4. REPETICIONES (mínimo 5 por grado -> Tipo 5, Tipo 6, comparación y errores)
    // -------------------------------------------------------------------
    const repCountVal = g <= 2 ? 3 : 4;
    const repWordMap = { 1: 'Una vez.', 2: 'Dos veces.', 3: 'Tres veces.', 4: 'Cuatro veces.', 5: 'Cinco veces.' };
    bank.push({
      id: `jp_g${g}_rep_count`,
      grade: g,
      category: 'repeticiones',
      qType: 'single',
      multiSelect: false,
      codeSnippet: formatCodeLines([{ repeat: repCountVal, body: [INSTR.RIGHT] }], g),
      question: toCase('¿Cuántas veces se moverá Bity hacia la derecha?', g),
      options: [
        { text: toCase(repWordMap[1], g), isCorrect: repCountVal === 1 },
        { text: toCase(repWordMap[2], g), isCorrect: repCountVal === 2 },
        { text: toCase(repWordMap[3], g), isCorrect: repCountVal === 3 },
        { text: toCase(repWordMap[4], g), isCorrect: repCountVal === 4 }
      ],
      explanation: toCase(`El bloque REPETIR ${repCountVal} VECES ejecuta MOVER HACIA LA DERECHA exactamente ${repCountVal} veces.`, g)
    });

    bank.push(buildVisualRepeatQuestion({
      id: `jp_g${g}_rep_two_instr_vis`,
      grade: g,
      category: 'repeticiones',
      map: { cols: 4, rows: 4, start: { x: 0, y: 0 }, target: { x: g <= 2 ? 2 : 3, y: g <= 2 ? 2 : 3 }, targetIcon: '⭐' },
      instructions: [{ repeat: g <= 2 ? 2 : 3, body: [INSTR.RIGHT, INSTR.DOWN] }],
      prompt: '¿Qué hará Bity cuando ejecute este código?',
      wrongConfigs: {
        correctCaption: g <= 2 ? 'Dos veces seguidas: derecha y luego abajo en ese orden.' : 'Tres veces seguidas: derecha y luego abajo formando una escalera.',
        wrongs: [
          { instructions: [{ repeat: g <= 2 ? 2 : 3, body: [INSTR.RIGHT] }], caption: 'Solo avanza hacia la derecha sin bajar.' },
          { instructions: [INSTR.DOWN], caption: 'Baja una única vez.' },
          { instructions: [{ repeat: g <= 2 ? 2 : 3, body: [INSTR.DOWN] }], caption: 'Solo baja en línea vertical.' }
        ]
      },
      explanation: 'Todo el grupo dentro de REPETIR se ejecuta completo y en orden en cada repetición.'
    }));

    bank.push({
      id: `jp_g${g}_rep_short`,
      grade: g,
      category: 'repeticiones',
      qType: 'single',
      multiSelect: false,
      codeSnippet: formatCodeLines([INSTR.UP, INSTR.UP, INSTR.UP, INSTR.UP], g === 1 ? 2 : g),
      question: toCase(
        g === 1
          ? '¿Cómo escribimos 3 veces MOVER HACIA ARRIBA usando REPETIR?'
          : '¿Cuál de estos códigos logra lo mismo que escribir 4 veces MOVER HACIA ARRIBA?',
        g
      ),
      options: g === 1
        ? [
            { text: 'REPETIR 3 VECES: MOVER HACIA ARRIBA.', isCorrect: true },
            { text: 'REPETIR 1 VEZ: MOVER HACIA ARRIBA.', isCorrect: false },
            { text: 'REPETIR 3 VECES: MOVER HACIA ABAJO.', isCorrect: false },
            { text: 'PINTAR ROJO.', isCorrect: false }
          ]
        : [
            { text: toCase('REPETIR 4 VECES: MOVER HACIA ARRIBA.', g), isCorrect: true },
            { text: toCase('REPETIR 2 VECES: MOVER HACIA ARRIBA.', g), isCorrect: false },
            { text: toCase('REPETIR 4 VECES: MOVER HACIA LA IZQUIERDA.', g), isCorrect: false },
            { text: toCase('REPETIR 3 VECES: MOVER HACIA ABAJO.', g), isCorrect: false }
          ],
      explanation: toCase('El bloque REPETIR reemplaza instrucciones repetidas indicando la cantidad exacta.', g)
    });

    if (g >= 3) {
      bank.push({
        id: `jp_g${g}_rep_err_fix`,
        grade: g,
        category: 'repeticiones',
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg({ cols: 5, rows: 2, start: { x: 0, y: 1 }, target: { x: 4, y: 1 }, targetIcon: '⭐' }, g),
        codeSnippet: formatCodeLines([{ repeat: 2, body: [INSTR.RIGHT] }], g),
        question: 'Bity necesita llegar a la estrella (4 lugares a la derecha). ¿Qué debemos corregir?',
        options: [
          { text: 'Cambiar el número 2 por 4 en el bloque REPETIR.', isCorrect: true },
          { text: 'Cambiar MOVER HACIA LA DERECHA. por MOVER HACIA ABAJO.', isCorrect: false },
          { text: 'Quitar el bloque REPETIR y dejar solo MOVER HACIA ARRIBA.', isCorrect: false },
          { text: 'Cambiar el 2 por 1.', isCorrect: false }
        ],
        explanation: 'Con REPETIR 2 avanza solo 2 casillas; necesita REPETIR 4 VECES para recorrer las 4.'
      });
    } else {
      bank.push({
        id: `jp_g${g}_rep_multi_actions`,
        grade: g,
        category: 'repeticiones',
        qType: 'single',
        multiSelect: false,
        codeSnippet: formatCodeLines([{ repeat: 3, body: [INSTR.PAINT_RED, INSTR.RIGHT] }], g),
        question: toCase('¿Cuántas casillas pintará Bity de rojo?', g),
        options: [
          { text: toCase('3 casillas rojas.', g), isCorrect: true },
          { text: toCase('1 sola casilla roja.', g), isCorrect: false },
          { text: toCase('6 casillas rojas.', g), isCorrect: false },
          { text: toCase('Ninguna casilla.', g), isCorrect: false }
        ],
        explanation: toCase('Pinta rojo y avanza una casilla en cada una de las 3 repeticiones.', g)
      });
    }

    if (g >= 4) {
      bank.push({
        id: `jp_g${g}_rep_compare`,
        grade: g,
        category: 'repeticiones',
        qType: 'single',
        multiSelect: false,
        codeSnippet: 'CÓDIGO A:\nREPETIR 4 VECES:\n  - MOVER HACIA LA DERECHA.\n  - PINTAR NEGRO.\n\nCÓDIGO B:\nREPETIR 2 VECES:\n  - MOVER HACIA LA DERECHA.\n  - PINTAR NEGRO.',
        question: 'Si comparamos el Código A con el Código B, ¿cuál afirmación es correcta?',
        options: [
          { text: 'El Código A realiza 8 acciones en total y pinta 4 casillas; el B pinta 2.', isCorrect: true },
          { text: 'Ambos códigos pintan exactamente la misma cantidad de casillas.', isCorrect: false },
          { text: 'El Código B hace mover a Bity hacia la izquierda.', isCorrect: false },
          { text: 'El Código A solo ejecuta PINTAR NEGRO una vez.', isCorrect: false }
        ],
        explanation: 'El Código A repite 4 veces las 2 instrucciones (4×2=8 acciones, 4 pintadas); el B repite solo 2 veces.'
      });
    }

    // -------------------------------------------------------------------
    // 5. AMPLIACIÓN DE DIFICULTAD PROGRESIVA (3.º, 4.º y 5.º GRADO: +3 por grado)
    //    Validación estricta por simulación real de cada tablero e instrucción
    // -------------------------------------------------------------------
    if (g === 3) {
      // 3.º Ej. 1: ¿Dónde termina Bity? (tablero + código con REPETIR + 4 opciones visuales)
      bank.push(buildFinalCellQuestion({
        id: 'jp_g3_adv_where_ends',
        grade: 3,
        category: 'interpretacion',
        isAdvancedChallenge: true,
        map: { cols: 5, rows: 4, start: { x: 0, y: 3 }, obstacles: [{ x: 2, y: 1 }] },
        instructions: [
          INSTR.UP,
          { repeat: 3, body: [INSTR.RIGHT] },
          INSTR.UP
        ],
        prompt: 'Ejercicio de desafío: ¿Dónde termina Bity después de ejecutar todo el código?',
        candidateCells: [
          { x: 3, y: 1, caption: 'Sube 1, avanza 3 a la derecha y sube 1 más (Columna 4, Fila 2).' },
          { x: 3, y: 2, caption: 'Termina en Columna 4, Fila 3 sin subir al final.' },
          { x: 4, y: 1, caption: 'Llega hasta la última columna (Columna 5, Fila 2).' },
          { x: 2, y: 2, caption: 'Avanza solo 2 pasos a la derecha (Columna 3, Fila 3).' }
        ],
        explanation: 'Desde abajo a la izquierda: sube 1 casilla, avanza 3 a la derecha por el bloque REPETIR y vuelve a subir 1 casilla (Columna 4, Fila 2).'
      }));

      // 3.º Ej. 2: Contá los movimientos (movimientos sueltos + REPETIR + acción no motriz PINTAR ROJO)
      const g3CountInstr = [
        INSTR.RIGHT,
        { repeat: 3, body: [INSTR.UP, INSTR.PAINT_RED, INSTR.RIGHT] },
        INSTR.DOWN
      ];
      const g3CountSim = simulateGridProgram({ x: 0, y: 4 }, 6, 5, g3CountInstr);
      if (g3CountSim.hitWall || g3CountSim.moveCount !== 8) {
        throw new Error(`Invalid g3_adv_count_moves simulation: moveCount=${g3CountSim.moveCount}`);
      }
      bank.push({
        id: 'jp_g3_adv_count_moves',
        grade: 3,
        category: 'repeticiones',
        isAdvancedChallenge: true,
        qType: 'single',
        multiSelect: false,
        codeSnippet: formatCodeLines(g3CountInstr, 3),
        question: 'Contá los movimientos: ¿cuántos desplazamientos de casilla realiza Bity en total (sin contar PINTAR ROJO)?',
        options: [
          { text: `${g3CountSim.moveCount} movimientos en total.`, isCorrect: true },
          { text: '5 movimientos en total.', isCorrect: false },
          { text: '11 movimientos en total.', isCorrect: false },
          { text: '6 movimientos en total.', isCorrect: false }
        ],
        explanation: 'Hace 1 movimiento inicial + (2 movimientos × 3 repeticiones = 6) + 1 movimiento final = 8 movimientos (PINTAR ROJO pinta la casilla, no avanza).'
      });

      // 3.º Ej. 3: Encontrá el error de orden en la secuencia
      const g3ErrMap = { cols: 5, rows: 4, start: { x: 0, y: 3 }, target: { x: 3, y: 1 }, obstacles: [{ x: 1, y: 3 }, { x: 2, y: 2 }], targetIcon: '⭐' };
      const g3Broken = [INSTR.RIGHT, { repeat: 2, body: [INSTR.UP] }, { repeat: 2, body: [INSTR.RIGHT] }];
      const g3Fixed = [{ repeat: 2, body: [INSTR.UP] }, INSTR.RIGHT, { repeat: 2, body: [INSTR.RIGHT] }];
      const g3BrokenSim = simulateGridProgram(g3ErrMap.start, g3ErrMap.cols, g3ErrMap.rows, g3Broken, { obstacles: g3ErrMap.obstacles });
      const g3FixedSim = simulateGridProgram(g3ErrMap.start, g3ErrMap.cols, g3ErrMap.rows, g3Fixed, { obstacles: g3ErrMap.obstacles });
      if (!g3BrokenSim.hitObstacle || g3FixedSim.hitObstacle || g3FixedSim.finalPos.x !== 3 || g3FixedSim.finalPos.y !== 1) {
        throw new Error('Invalid g3_adv_find_error simulation');
      }
      bank.push({
        id: 'jp_g3_adv_find_error',
        grade: 3,
        category: 'algoritmos',
        isAdvancedChallenge: true,
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg(g3ErrMap, 3),
        codeSnippet: formatCodeLines(g3Broken, 3),
        question: 'Encontrá el error: Bity intenta llegar a la estrella, pero choca con la roca al empezar. ¿Qué orden debemos corregir?',
        options: [
          { text: 'Mover el primer MOVER HACIA LA DERECHA. para que se ejecute DESPUÉS de REPETIR 2 VECES: MOVER HACIA ARRIBA.', isCorrect: true },
          { text: 'Cambiar MOVER HACIA ARRIBA. por MOVER HACIA ABAJO.', isCorrect: false },
          { text: 'Aumentar el último bloque a REPETIR 4 VECES.', isCorrect: false },
          { text: 'Agregar AGARRAR REGALO. antes del primer movimiento.', isCorrect: false }
        ],
        explanation: 'Al subir primero 2 casillas, Bity esquiva la roca de abajo y luego avanza los 3 pasos hacia la derecha hasta la estrella.'
      });
    }

    if (g === 4) {
      // 4.º Ej. 1: Interpretá un código combinado (antes, dentro con 2 instrucciones, y después de REPETIR)
      bank.push(buildFinalCellQuestion({
        id: 'jp_g4_adv_combined_code',
        grade: 4,
        category: 'interpretacion',
        isAdvancedChallenge: true,
        map: { cols: 6, rows: 5, start: { x: 0, y: 4 }, obstacles: [{ x: 2, y: 3 }, { x: 1, y: 1 }] },
        instructions: [
          INSTR.UP,
          { repeat: 2, body: [INSTR.RIGHT, INSTR.UP] },
          INSTR.RIGHT,
          INSTR.DOWN
        ],
        prompt: 'Interpretá el código combinado (antes, dentro y después de REPETIR). ¿Cuál será la posición final de Bity?',
        candidateCells: [
          { x: 3, y: 2, caption: 'Posición final en Columna 4, Fila 3.' },
          { x: 3, y: 1, caption: 'Posición final en Columna 4, Fila 2.' },
          { x: 2, y: 2, caption: 'Posición final en Columna 3, Fila 3.' },
          { x: 4, y: 2, caption: 'Posición final en Columna 5, Fila 3.' }
        ],
        explanation: 'Sube 1 (Col 1, Fila 4), luego REPETIR 2 VECES [Derecha + Arriba] lo lleva a (Col 3, Fila 2), avanza 1 a la derecha (Col 4, Fila 2) y baja 1 (Col 4, Fila 3).'
      }));

      // 4.º Ej. 2: ¿Cuántas veces se ejecuta? (dos bloques REPETIR independientes con distintas instrucciones)
      const g4LoopsInstr = [
        INSTR.RIGHT,
        { repeat: 3, body: [INSTR.PAINT_RED, INSTR.UP, INSTR.RIGHT] },
        { repeat: 2, body: [INSTR.RIGHT, INSTR.PAINT_BLACK, INSTR.DOWN] }
      ];
      const g4LoopsSim = simulateGridProgram({ x: 0, y: 4 }, 7, 5, g4LoopsInstr);
      const g4BlackCount = Object.values(g4LoopsSim.paints).filter(v => v === 'black').length;
      if (g4LoopsSim.hitWall || g4LoopsSim.moveCount !== 11 || g4BlackCount !== 2) {
        throw new Error(`Invalid g4_adv_two_loops simulation: moves=${g4LoopsSim.moveCount}, black=${g4BlackCount}`);
      }
      bank.push({
        id: 'jp_g4_adv_two_loops',
        grade: 4,
        category: 'repeticiones',
        isAdvancedChallenge: true,
        qType: 'single',
        multiSelect: false,
        codeSnippet: formatCodeLines(g4LoopsInstr, 4),
        question: 'Analizá los dos bloques REPETIR independientes. ¿Cuántos movimientos realiza Bity en total y cuántas casillas pinta de negro?',
        options: [
          { text: `${g4LoopsSim.moveCount} movimientos en total y ${g4BlackCount} casillas pintadas de negro.`, isCorrect: true },
          { text: '16 movimientos en total y 3 casillas pintadas de negro.', isCorrect: false },
          { text: '6 movimientos en total y 5 casillas pintadas de negro.', isCorrect: false },
          { text: '9 movimientos en total y 1 casilla pintada de negro.', isCorrect: false }
        ],
        explanation: '1 paso inicial + (2 pasos × 3 vueltas = 6) + (2 pasos × 2 vueltas = 4) = 11 movimientos; PINTAR NEGRO está solo en el segundo REPETIR (2 veces).'
      });

      // 4.º Ej. 3: Corregí el programa (error en cantidad de repeticiones / obstáculos)
      const g4FixMap = { cols: 6, rows: 5, start: { x: 0, y: 4 }, target: { x: 4, y: 1 }, obstacles: [{ x: 2, y: 4 }, { x: 5, y: 1 }], targetIcon: '⭐' };
      const g4Broken = [{ repeat: 2, body: [INSTR.UP] }, { repeat: 4, body: [INSTR.RIGHT] }];
      const g4Fixed = [{ repeat: 3, body: [INSTR.UP] }, { repeat: 4, body: [INSTR.RIGHT] }];
      const g4BrokenSim = simulateGridProgram(g4FixMap.start, g4FixMap.cols, g4FixMap.rows, g4Broken, { obstacles: g4FixMap.obstacles });
      const g4FixedSim = simulateGridProgram(g4FixMap.start, g4FixMap.cols, g4FixMap.rows, g4Fixed, { obstacles: g4FixMap.obstacles });
      if (g4BrokenSim.finalPos.y === 1 || g4FixedSim.hitObstacle || g4FixedSim.finalPos.x !== 4 || g4FixedSim.finalPos.y !== 1) {
        throw new Error('Invalid g4_adv_fix_program simulation');
      }
      bank.push({
        id: 'jp_g4_adv_fix_program',
        grade: 4,
        category: 'algoritmos',
        isAdvancedChallenge: true,
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg(g4FixMap, 4),
        codeSnippet: formatCodeLines(g4Broken, 4),
        question: 'Corregí el programa: con estas instrucciones Bity queda una fila por debajo de la estrella. ¿Qué modificación soluciona el recorrido sin chocar rocas?',
        options: [
          { text: 'Cambiar REPETIR 2 VECES por REPETIR 3 VECES en el primer bloque (subida).', isCorrect: true },
          { text: 'Cambiar el segundo bloque REPETIR 4 VECES por REPETIR 5 VECES.', isCorrect: false },
          { text: 'Mover el bloque REPETIR 4 VECES: MOVER HACIA LA DERECHA. al principio.', isCorrect: false },
          { text: 'Cambiar MOVER HACIA ARRIBA. por MOVER HACIA ABAJO.', isCorrect: false }
        ],
        explanation: 'Con REPETIR 3 VECES sube hasta la fila de la estrella y luego avanza 4 lugares justos sin chocar con la roca final ni con la de abajo.'
      });
    }

    if (g === 5) {
      // 5.º Ej. 1: Analizá el programa completo (3+ tipos de instrucciones + tablero con regalo, pintura y meta)
      const g5FullMap = { cols: 6, rows: 5, start: { x: 0, y: 4 }, target: { x: 4, y: 1 }, obstacles: [{ x: 3, y: 4 }, { x: 1, y: 2 }], gifts: [{ x: 2, y: 2 }], targetIcon: '⭐' };
      const g5FullInstr = [
        { repeat: 2, body: [INSTR.RIGHT, INSTR.UP] },
        INSTR.GRAB_GIFT,
        INSTR.PAINT_BLACK,
        { repeat: 2, body: [INSTR.RIGHT] },
        INSTR.UP
      ];
      const g5FullSim = simulateGridProgram(g5FullMap.start, g5FullMap.cols, g5FullMap.rows, g5FullInstr, { obstacles: g5FullMap.obstacles, gifts: g5FullMap.gifts });
      if (g5FullSim.hitWall || g5FullSim.hitObstacle || g5FullSim.finalPos.x !== 4 || g5FullSim.finalPos.y !== 1 || !g5FullSim.collectedGifts.has('2,2') || g5FullSim.paints['2,2'] !== 'black') {
        throw new Error('Invalid g5_adv_full_program simulation');
      }
      bank.push({
        id: 'jp_g5_adv_full_program',
        grade: 5,
        category: 'interpretacion',
        isAdvancedChallenge: true,
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg(g5FullMap, 5),
        codeSnippet: formatCodeLines(g5FullInstr, 5),
        question: 'Analizá el programa completo siguiendo el tablero paso a paso. ¿Dónde termina Bity y qué consigue hacer?',
        options: [
          { text: 'Recoge el regalo, pinta esa casilla de negro y alcanza la estrella en la fila superior.', isCorrect: true },
          { text: 'Choca contra la primera roca y no llega hasta el regalo.', isCorrect: false },
          { text: 'Recoge el regalo pero queda detenido una casilla debajo de la estrella.', isCorrect: false },
          { text: 'Llega hasta la estrella pasando por encima del regalo sin recogerlo.', isCorrect: false }
        ],
        explanation: 'Las 2 escaleras (Derecha+Arriba) lo llevan justo al regalo (Col 3, Fila 3), lo recoge, pinta esa casilla de negro y luego avanza 2 a la derecha y 1 arriba hasta la estrella.'
      });

      // 5.º Ej. 2: Compará dos programas A y B frente al mismo tablero y meta
      const g5CmpMap = { cols: 6, rows: 5, start: { x: 0, y: 4 }, target: { x: 4, y: 2 }, obstacles: [{ x: 0, y: 3 }, { x: 3, y: 3 }], targetIcon: '⭐' };
      const g5ProgA = [{ repeat: 2, body: [INSTR.UP, INSTR.RIGHT] }, { repeat: 2, body: [INSTR.RIGHT] }];
      const g5ProgB = [{ repeat: 2, body: [INSTR.RIGHT, INSTR.UP] }, { repeat: 2, body: [INSTR.RIGHT] }];
      const g5SimA = simulateGridProgram(g5CmpMap.start, g5CmpMap.cols, g5CmpMap.rows, g5ProgA, { obstacles: g5CmpMap.obstacles });
      const g5SimB = simulateGridProgram(g5CmpMap.start, g5CmpMap.cols, g5CmpMap.rows, g5ProgB, { obstacles: g5CmpMap.obstacles });
      if (!g5SimA.hitObstacle || g5SimB.hitObstacle || g5SimB.hitWall || g5SimB.finalPos.x !== 4 || g5SimB.finalPos.y !== 2) {
        throw new Error('Invalid g5_adv_compare_ab simulation');
      }
      bank.push({
        id: 'jp_g5_adv_compare_ab',
        grade: 5,
        category: 'repeticiones',
        isAdvancedChallenge: true,
        qType: 'single',
        multiSelect: false,
        mapSvg: renderGridSvg(g5CmpMap, 5),
        codeSnippet: `PROGRAMA A:\n${formatCodeLines(g5ProgA, 5)}\n\nPROGRAMA B:\n${formatCodeLines(g5ProgB, 5)}`,
        question: 'Compará el Programa A y el Programa B intentando llegar a la estrella en este tablero:',
        options: [
          { text: 'Solamente el programa B es correcto.', isCorrect: true },
          { text: 'Los dos programas llegan al mismo resultado.', isCorrect: false },
          { text: 'Solamente el programa A es correcto.', isCorrect: false },
          { text: 'Ninguno de los dos es correcto.', isCorrect: false }
        ],
        explanation: 'Aunque ambos suman 4 derecha y 2 arriba, el Programa A intenta subir primero y choca contra la roca de arriba del inicio; el B va primero a la derecha y esquiva todas las rocas.'
      });

      // 5.º Ej. 3: Diseñá la solución correcta (4 programas con IGUAL cantidad total de pasos: 4 derecha + 3 arriba; solo 1 evita las rocas)
      bank.push({
        ...buildRouteQuestion({
          id: 'jp_g5_adv_design_solution',
          grade: 5,
          category: 'algoritmos',
          map: { cols: 6, rows: 5, start: { x: 0, y: 4 }, target: { x: 4, y: 1 }, obstacles: [{ x: 1, y: 4 }, { x: 2, y: 3 }, { x: 4, y: 2 }], targetIcon: '⭐' },
          prompt: 'Todos estos programas realizan 4 pasos a la derecha y 3 hacia arriba. ¿Cuál es el ÚNICO que esquiva las rocas y llega a la estrella?',
          sequences: [
            { instructions: [{ repeat: 2, body: [INSTR.UP] }, { repeat: 3, body: [INSTR.RIGHT] }, INSTR.UP, INSTR.RIGHT] },
            { instructions: [INSTR.RIGHT, { repeat: 3, body: [INSTR.UP, INSTR.RIGHT] }] },
            { instructions: [INSTR.UP, { repeat: 2, body: [INSTR.RIGHT] }, { repeat: 2, body: [INSTR.UP, INSTR.RIGHT] }] },
            { instructions: [{ repeat: 2, body: [INSTR.UP] }, { repeat: 4, body: [INSTR.RIGHT] }, INSTR.UP] }
          ],
          explanation: 'No alcanza con contar movimientos: hay que subir 2, avanzar 3 a la derecha, subir 1 antes de la roca derecha y dar el último paso hasta la estrella.'
        }),
        isAdvancedChallenge: true
      });
    }

    return bank;
  }

  /**
   * Genera una variante adicional validada si el alumno agotó las preguntas base tras varios intentos.
   */
  function generateDynamicVariant(grade, category, idxSeed) {
    const g = Math.max(1, Math.min(5, parseInt(grade, 10) || 1));
    const n = g === 1 ? (2 + (idxSeed % 2)) : (3 + (idxSeed % 3)); // 2-3 para 1°, 3-5 para 2°-5°

    if (category === 'instrucciones') {
      if (idxSeed % 2 === 1) {
        const usePaint = (idxSeed % 4) === 3;
        return {
          id: `jp_dyn_g${g}_ins_multi_${idxSeed}_${Date.now()}`,
          grade: g,
          category,
          qType: 'multi',
          multiSelect: true,
          hintBadge: toCase('ELEGÍ TODAS LAS RESPUESTAS CORRECTAS.', g),
          question: toCase(
            usePaint
              ? '¿Cuáles de estas instrucciones sirven para pintar una casilla?'
              : '¿Cuáles de estas órdenes hacen que Bity camine a otra casilla?',
            g
          ),
          options: shuffleArray(
            usePaint
              ? [
                  { text: toCase(INSTR.PAINT_RED, g), isCorrect: true },
                  { text: toCase(INSTR.PAINT_BLACK, g), isCorrect: true },
                  { text: toCase(INSTR.RIGHT, g), isCorrect: false },
                  { text: toCase(INSTR.GRAB_GIFT, g), isCorrect: false }
                ]
              : [
                  { text: toCase(INSTR.LEFT, g), isCorrect: true },
                  { text: toCase(INSTR.DOWN, g), isCorrect: true },
                  { text: toCase(INSTR.PAINT_RED, g), isCorrect: false },
                  { text: toCase(INSTR.GRAB_GIFT, g), isCorrect: false }
                ]
          ),
          explanation: toCase(
            usePaint
              ? 'PINTAR ROJO y PINTAR NEGRO cambian el color de la casilla actual.'
              : 'MOVER HACIA LA IZQUIERDA y MOVER HACIA ABAJO desplazan a Bity.',
            g
          )
        };
      }
      const dirs = [
        { cmd: INSTR.UP, desc: 'sube 1 casilla' },
        { cmd: INSTR.DOWN, desc: 'baja 1 casilla' },
        { cmd: INSTR.LEFT, desc: 'va 1 casilla a la izquierda' },
        { cmd: INSTR.RIGHT, desc: 'va 1 casilla a la derecha' }
      ];
      const d = dirs[idxSeed % dirs.length];
      return {
        id: `jp_dyn_g${g}_ins_${idxSeed}_${Date.now()}`,
        grade: g,
        category,
        qType: 'single',
        multiSelect: false,
        question: toCase(`¿Cuál instrucción hace que Bity ${d.desc}?`, g),
        options: shuffleArray([
          { text: toCase(d.cmd, g), isCorrect: true },
          ...dirs.filter(x => x.cmd !== d.cmd).map(x => ({ text: toCase(x.cmd, g), isCorrect: false }))
        ]),
        explanation: toCase(`${d.cmd} ordena ese movimiento exacto.`, g)
      };
    }

    if (category === 'algoritmos') {
      const steps = g <= 2 ? 2 : 3;
      const start = { x: 0, y: 2 };
      const target = idxSeed % 2 === 0 ? { x: steps, y: 1 } : { x: 1, y: 2 - Math.min(2, steps - 1) };
      const rightMoves = Array(target.x).fill(INSTR.RIGHT);
      const upMoves = Array(start.y - target.y).fill(INSTR.UP);
      const correctSeq = [...rightMoves, ...upMoves];
      return buildRouteQuestion({
        id: `jp_dyn_g${g}_alg_${idxSeed}_${Date.now()}`,
        grade: g,
        category,
        map: { cols: 4, rows: 3, start, target, targetIcon: '⭐' },
        prompt: '¿Qué secuencia lleva a Bity hasta la estrella?',
        sequences: [
          { instructions: correctSeq },
          { instructions: [INSTR.LEFT, INSTR.DOWN] },
          { instructions: [INSTR.DOWN, INSTR.DOWN] },
          { instructions: [INSTR.LEFT, INSTR.LEFT, INSTR.UP] }
        ],
        explanation: 'Siguiendo los pasos en orden se llega exactamente a la estrella.'
      });
    }

    if (category === 'interpretacion') {
      const code = [{ repeat: n, body: [INSTR.RIGHT] }, INSTR.UP];
      return {
        id: `jp_dyn_g${g}_int_${idxSeed}_${Date.now()}`,
        grade: g,
        category,
        qType: 'single',
        multiSelect: false,
        codeSnippet: formatCodeLines(code, g),
        question: toCase('¿Cuántos movimientos en total hace Bity al terminar este código?', g),
        options: shuffleArray([
          { text: toCase(`${n + 1} movimientos en total.`, g), isCorrect: true },
          { text: toCase(`${n} movimientos en total.`, g), isCorrect: false },
          { text: toCase(`${n + 3} movimientos en total.`, g), isCorrect: false },
          { text: toCase(`1 movimiento en total.`, g), isCorrect: false }
        ]),
        explanation: toCase(`Hace ${n} pasos hacia la derecha por el bloque REPETIR y luego 1 hacia arriba (${n} + 1 = ${n + 1}).`, g)
      };
    }

    // repeticiones
    const instr2 = g === 1 ? [INSTR.RIGHT] : [INSTR.RIGHT, INSTR.PAINT_RED];
    const total = g === 1 ? n : n * 2;
    return {
      id: `jp_dyn_g${g}_rep_${idxSeed}_${Date.now()}`,
      grade: g,
      category: 'repeticiones',
      qType: 'single',
      multiSelect: false,
      codeSnippet: formatCodeLines([{ repeat: n, body: instr2 }], g),
      question: toCase(
        g === 1 ? '¿Cuántas veces avanza Bity a la derecha?' : '¿Cuántas acciones en total ejecuta este bloque REPETIR?',
        g
      ),
      options: shuffleArray([
        { text: toCase(`${total} veces.`, g), isCorrect: true },
        { text: toCase(`${total + 2} veces.`, g), isCorrect: false },
        { text: toCase(`${Math.max(1, total - 1)} veces.`, g), isCorrect: false },
        { text: toCase(`${total + 4} veces.`, g), isCorrect: false }
      ]),
      explanation: toCase(
        g === 1 ? `REPETIR ${n} VECES ejecuta su orden ${n} veces.` : `2 instrucciones × ${n} vueltas = ${total} ejecuciones.`,
        g
      )
    };
  }

  /**
   * Selecciona un examen completo de 10 preguntas con la distribución exacta:
   * 2 instrucciones + 2 algoritmos + 3 interpretación + 3 repeticiones = 10 preguntas.
   * Evita repetir preguntas de intentos previos usando `previousIds`.
   */
  function selectExamQuestions(grade = 1, previousIds = new Set(), attemptNumber = 1) {
    const quota = {
      instrucciones: 2,
      algoritmos: 2,
      interpretacion: 3,
      repeticiones: 3
    };

    const fullBank = getQuestionBankForGrade(grade);
    const chosen = [];
    const usedIds = new Set();

    Object.entries(quota).forEach(([cat, needed], catIdx) => {
      const catPool = fullBank.filter(q => q.category === cat);
      const freshAll = shuffleArray(catPool.filter(q => !previousIds.has(q.id) && !usedIds.has(q.id)));
      // En 3.º, 4.º y 5.º grado, priorizar sin repetir los nuevos desafíos avanzados distribuyéndolos entre intentos
      const freshAdv = freshAll.filter(q => q.isAdvancedChallenge);
      const freshBase = freshAll.filter(q => !q.isAdvancedChallenge);
      const fresh = attemptNumber === 1 && freshAdv.length > 0 && (catIdx + attemptNumber) % 2 === 1
        ? [...freshAdv.slice(0, 1), ...shuffleArray([...freshBase, ...freshAdv.slice(1)])]
        : (attemptNumber >= 2 && freshAdv.length > 0 ? [...freshAdv, ...freshBase] : freshAll);
      const fallback = shuffleArray(catPool.filter(q => !usedIds.has(q.id)));
      const picked = [];

      while (picked.length < needed && fresh.length > 0) {
        const q = fresh.shift();
        picked.push(q);
        usedIds.add(q.id);
      }

      let dynIdx = attemptNumber * 10 + catIdx;
      while (picked.length < needed) {
        const dyn = generateDynamicVariant(grade, cat, dynIdx++);
        if (dyn && !usedIds.has(dyn.id)) {
          picked.push(dyn);
          usedIds.add(dyn.id);
        } else if (fallback.length > 0) {
          const q = fallback.shift();
          picked.push(q);
          usedIds.add(q.id);
        } else {
          break;
        }
      }

      // Mezclar el orden de opciones (excepto order_steps que usa tilesPool ya mezclado)
      picked.forEach(q => {
        const formatted = { ...q };
        if (Array.isArray(formatted.options)) {
          formatted.options = shuffleArray(formatted.options).map((opt, idx) => ({
            ...opt,
            letter: ['A', 'B', 'C', 'D'][idx] || String(idx + 1)
          }));
        }
        chosen.push(formatted);
      });
    });

    // Garantizar al menos 1 pregunta de selección múltiple (más de una respuesta correcta) en cada examen
    const finalQs = shuffleArray(chosen).slice(0, 10);
    if (!finalQs.some(q => q.multiSelect === true)) {
      const multiCandidate = fullBank.find(q => q.multiSelect === true && !previousIds.has(q.id) && !usedIds.has(q.id))
        || generateDynamicVariant(grade, 'instrucciones', attemptNumber * 2 + 1);
      const replaceIdx = finalQs.findIndex(q => q.category === 'instrucciones' && !q.multiSelect);
      if (replaceIdx >= 0 && multiCandidate) {
        const formatted = { ...multiCandidate };
        if (Array.isArray(formatted.options)) {
          formatted.options = shuffleArray(formatted.options).map((opt, idx) => ({
            ...opt,
            letter: ['A', 'B', 'C', 'D'][idx] || String(idx + 1)
          }));
        }
        finalQs[replaceIdx] = formatted;
      }
    }

    // Asegurar 10 preguntas en orden variado por intento
    return finalQs;
  }

  const api = {
    INSTR,
    THEORY_TOPICS,
    toCase,
    simulateGridProgram,
    renderGridSvg,
    formatCodeLines,
    getQuestionBankForGrade,
    generateDynamicVariant,
    selectExamQuestions
  };

  if (typeof window !== 'undefined') {
    window.JovenesProgramadoresData = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : global);
