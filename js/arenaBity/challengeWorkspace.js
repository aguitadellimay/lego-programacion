(function (root) {
  'use strict';

  /**
   * Espacio interactivo de resolución de desafíos para ARENA BITY.
   * Soporta los 3 juegos oficiales:
   * - robot_perdido
   * - desafio_repeticiones (6 formatos)
   * - preguntas_relampago (5 formatos)
   * Nota: la simulación local sirve únicamente como vista previa visual;
   * toda validación y puntuación es ejecutada por el servidor en PostgreSQL.
   */
  const BLOCK_CATALOG = {
    forward: { label: 'AVANZAR', icon: '⬆️', cls: 'blk-move' },
    avanzar: { label: 'AVANZAR', icon: '⬆️', cls: 'blk-move' },
    turn_right: { label: 'GIRAR DERECHA', icon: '↪️', cls: 'blk-turn' },
    girar_der: { label: 'GIRAR DERECHA', icon: '↪️', cls: 'blk-turn' },
    turn_left: { label: 'GIRAR IZQUIERDA', icon: '↩️', cls: 'blk-turn' },
    girar_izq: { label: 'GIRAR IZQUIERDA', icon: '↩️', cls: 'blk-turn' },
    saltar: { label: 'SALTAR (2 casillas)', icon: '🦘', cls: 'blk-action' },
    pintar: { label: 'PINTAR', icon: '🎨', cls: 'blk-action' },
    esperar: { label: 'ESPERAR', icon: '⏱️', cls: 'blk-action' },
    repeat: { label: 'REPETIR', icon: '🔁', cls: 'blk-repeat' }
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function countBlocks(blocks) {
    if (!Array.isArray(blocks)) return 0;
    let total = 0;
    for (const blk of blocks) {
      total += 1;
      if (blk && blk.type === 'repeat' && Array.isArray(blk.children)) {
        total += countBlocks(blk.children);
      }
    }
    return total;
  }

  function normalizeStepType(type) {
    const t = String(type || '').toLowerCase();
    if (t === 'forward' || t === 'avanzar') return 'forward';
    if (t === 'turn_right' || t === 'girar_der') return 'turn_right';
    if (t === 'turn_left' || t === 'girar_izq') return 'turn_left';
    return t;
  }

  function expandBlocks(blocks, depth, acc) {
    const steps = acc || [];
    const curDepth = depth || 0;
    if (!Array.isArray(blocks) || curDepth > 4 || steps.length > 250) {
      return steps;
    }
    for (const blk of blocks) {
      if (!blk || typeof blk !== 'object') continue;
      if (blk.type === 'repeat') {
        const times = Math.max(0, Math.min(20, Math.floor(Number(blk.times) || 0)));
        for (let i = 0; i < times; i += 1) {
          expandBlocks(blk.children || [], curDepth + 1, steps);
          if (steps.length > 250) break;
        }
      } else {
        steps.push(normalizeStepType(blk.type));
      }
    }
    return steps;
  }

  function simulateOnGrid(cfg, blocks) {
    const cols = Number(cfg.cols) || 5;
    const rows = Number(cfg.rows) || 5;
    const start = cfg.start || { x: 0, y: 0, dir: 'E' };
    const obstacleSet = new Set((cfg.obstacles || []).map((o) => `${o[0]},${o[1]}`));
    const dirs = ['N', 'E', 'S', 'W'];
    const deltas = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };

    let x = Number(start.x) || 0;
    let y = Number(start.y) || 0;
    let dir = start.dir || 'E';
    const painted = new Set();
    const visited = [`${x},${y}`];
    const frames = [{ x, y, dir, painted: [], event: 'Inicio' }];
    const steps = expandBlocks(blocks, 0, []);

    let crashed = false;
    let crashReason = '';

    for (let i = 0; i < steps.length; i += 1) {
      const step = steps[i];
      if (step === 'turn_right') {
        dir = dirs[(dirs.indexOf(dir) + 1) % 4];
        frames.push({ x, y, dir, painted: Array.from(painted), event: 'Girar derecha' });
      } else if (step === 'turn_left') {
        dir = dirs[(dirs.indexOf(dir) + 3) % 4];
        frames.push({ x, y, dir, painted: Array.from(painted), event: 'Girar izquierda' });
      } else if (step === 'forward') {
        const [dx, dy] = deltas[dir] || [1, 0];
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) {
          crashed = true;
          crashReason = `Fuera del tablero en (${nx}, ${ny}).`;
          break;
        }
        if (obstacleSet.has(`${nx},${ny}`)) {
          crashed = true;
          crashReason = `Colisión con obstáculo en (${nx}, ${ny}).`;
          break;
        }
        x = nx;
        y = ny;
        visited.push(`${x},${y}`);
        frames.push({ x, y, dir, painted: Array.from(painted), event: `Avanzar a (${x},${y})` });
      } else if (step === 'saltar') {
        const [dx, dy] = deltas[dir] || [1, 0];
        const nx = x + dx * 2;
        const ny = y + dy * 2;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) {
          crashed = true;
          crashReason = `Salto fuera del tablero hacia (${nx}, ${ny}).`;
          break;
        }
        if (obstacleSet.has(`${nx},${ny}`)) {
          crashed = true;
          crashReason = `Aterrizaje sobre obstáculo en (${nx}, ${ny}).`;
          break;
        }
        x = nx;
        y = ny;
        visited.push(`${x},${y}`);
        frames.push({ x, y, dir, painted: Array.from(painted), event: `Saltar a (${x},${y})` });
      } else if (step === 'pintar') {
        painted.add(`${x},${y}`);
        frames.push({ x, y, dir, painted: Array.from(painted), event: `Pintar (${x},${y})` });
      } else if (step === 'esperar') {
        frames.push({ x, y, dir, painted: Array.from(painted), event: 'Esperar 1 turno' });
      }
    }

    return {
      x,
      y,
      dir,
      painted: Array.from(painted),
      visited,
      frames,
      stepsCount: steps.length,
      crashed,
      crashReason
    };
  }

  function createWorkspaceController(options) {
    const opts = options || {};
    let _challenge = null;
    let _blocks = [];
    let _selectedPath = 'root'; // 'root' o ruta tipo '0' o '0.1'
    let _selectedAnswer = '';
    let _revealedHints = 0;
    let _challengeStartMs = Date.now();
    let _submitting = false;
    let _lastServerResult = null;
    let _previewState = null;
    let _animTimer = null;

    function stopAnimation() {
      if (_animTimer) {
        clearInterval(_animTimer);
        _animTimer = null;
      }
    }

    function getTargetChildrenByPath(path) {
      if (!path || path === 'root') return _blocks;
      const indices = String(path).split('.').map((n) => parseInt(n, 10));
      let currentList = _blocks;
      for (const idx of indices) {
        if (!Number.isInteger(idx) || !currentList[idx] || currentList[idx].type !== 'repeat') {
          return _blocks;
        }
        if (!Array.isArray(currentList[idx].children)) {
          currentList[idx].children = [];
        }
        currentList = currentList[idx].children;
      }
      return currentList;
    }

    function getListByParentPath(parentPath) {
      return getTargetChildrenByPath(parentPath);
    }

    function resetForChallenge(challenge) {
      stopAnimation();
      _challenge = challenge || null;
      _revealedHints = 0;
      _challengeStartMs = Date.now();
      _submitting = false;
      _lastServerResult = null;
      _previewState = null;
      _selectedAnswer = '';
      _selectedPath = 'root';

      const cfg = (_challenge && _challenge.public_config) || {};
      if (Array.isArray(cfg.starter_blocks) && cfg.starter_blocks.length > 0) {
        _blocks = deepClone(cfg.starter_blocks);
        // Si el starter empieza con un bloque repeat, facilitar agregar dentro o editar
        if (_blocks[0] && _blocks[0].type === 'repeat') {
          _selectedPath = '0';
        }
      } else {
        _blocks = [];
      }
    }

    function isBlockEditorChallenge(ch) {
      if (!ch) return false;
      if (ch.game_type === 'robot_perdido') return true;
      if (ch.game_type === 'desafio_repeticiones') {
        const kind = (ch.public_config && ch.public_config.exercise_kind) || ch.subtype;
        return ['complete_repeat', 'refactor_repeat', 'build_repeat', 'nested_repeat'].includes(kind);
      }
      return false;
    }

    function addBlock(type) {
      if (!_challenge || _submitting) return;
      const cfg = _challenge.public_config || {};
      const maxBlocks = Number(cfg.max_blocks) || 40;
      if (countBlocks(_blocks) >= maxBlocks) {
        if (typeof opts.onToast === 'function') {
          opts.onToast(`Límite máximo alcanzado: ${maxBlocks} bloques.`, 'warning');
        }
        return;
      }

      const targetList = getTargetChildrenByPath(_selectedPath);
      if (type === 'repeat') {
        const newRepeat = { type: 'repeat', times: 2, children: [] };
        targetList.push(newRepeat);
        const newIdx = targetList.length - 1;
        _selectedPath = _selectedPath === 'root' ? String(newIdx) : `${_selectedPath}.${newIdx}`;
      } else {
        targetList.push({ type });
      }
      _previewState = null;
      render();
    }

    function updateRepeatTimes(path, deltaOrValue, isAbsolute) {
      const indices = String(path).split('.').map((n) => parseInt(n, 10));
      let list = _blocks;
      let node = null;
      for (let i = 0; i < indices.length; i += 1) {
        node = list[indices[i]];
        if (!node) return;
        list = node.children || [];
      }
      if (!node || node.type !== 'repeat') return;
      const current = Number(node.times) || 0;
      const next = isAbsolute ? Math.floor(Number(deltaOrValue) || 0) : current + Number(deltaOrValue);
      node.times = Math.max(0, Math.min(20, next));
      _previewState = null;
      render();
    }

    function removeBlockAt(parentPath, index) {
      const list = getListByParentPath(parentPath);
      if (index < 0 || index >= list.length) return;
      const targetFullPath = parentPath === 'root' ? String(index) : `${parentPath}.${index}`;
      if (_selectedPath === targetFullPath || _selectedPath.startsWith(`${targetFullPath}.`)) {
        _selectedPath = parentPath || 'root';
      }
      list.splice(index, 1);
      _previewState = null;
      render();
    }

    function moveBlockAt(parentPath, index, delta) {
      const list = getListByParentPath(parentPath);
      const targetIdx = index + delta;
      if (index < 0 || targetIdx < 0 || index >= list.length || targetIdx >= list.length) return;
      const item = list[index];
      list.splice(index, 1);
      list.splice(targetIdx, 0, item);
      _selectedPath = 'root';
      _previewState = null;
      render();
    }

    function clearBlocks() {
      stopAnimation();
      const cfg = (_challenge && _challenge.public_config) || {};
      _blocks = Array.isArray(cfg.starter_blocks) ? deepClone(cfg.starter_blocks) : [];
      _selectedPath = 'root';
      _previewState = null;
      render();
    }

    function runDryPreview() {
      if (!_challenge) return;
      stopAnimation();
      const cfg = _challenge.public_config || {};

      if (cfg.cols && cfg.rows && cfg.start) {
        const sim = simulateOnGrid(cfg, _blocks);
        if (!sim.frames.length) return;

        let idx = 0;
        _previewState = {
          x: sim.frames[0].x,
          y: sim.frames[0].y,
          dir: sim.frames[0].dir,
          painted: sim.frames[0].painted,
          message: `Simulando ${sim.stepsCount} paso(s)...`,
          crashed: false
        };
        render();

        _animTimer = setInterval(() => {
          idx += 1;
          if (idx >= sim.frames.length) {
            stopAnimation();
            const reachedGoal = cfg.goal && sim.x === cfg.goal.x && sim.y === cfg.goal.y;
            let statusMsg = sim.crashed
              ? `⚠️ ${sim.crashReason}`
              : (reachedGoal
                ? '✅ Vista previa: Bity llegó al objetivo. ¡Ahora enviá al servidor para validar!'
                : `ℹ️ Simulación finalizada en (${sim.x}, ${sim.y}).`);
            _previewState = {
              x: sim.x,
              y: sim.y,
              dir: sim.dir,
              painted: sim.painted,
              message: statusMsg,
              crashed: sim.crashed
            };
            render();
            return;
          }
          const f = sim.frames[idx];
          _previewState = {
            x: f.x,
            y: f.y,
            dir: f.dir,
            painted: f.painted,
            message: `Paso ${idx}/${sim.frames.length - 1}: ${f.event}`,
            crashed: false
          };
          render();
        }, 230);
      } else {
        const expanded = expandBlocks(_blocks, 0, []);
        _previewState = {
          sequence: expanded,
          message: expanded.length
            ? `Secuencia expandida (${expanded.length} acciones): ${expanded.map((s) => (BLOCK_CATALOG[s] ? BLOCK_CATALOG[s].label : s)).join(' → ')}`
            : 'Agregá bloques antes de ejecutar la vista previa.'
        };
        render();
      }
    }

    async function handleSubmit() {
      if (!_challenge || _submitting || typeof opts.onSubmit !== 'function') return;

      let payload;
      if (isBlockEditorChallenge(_challenge)) {
        if (_blocks.length === 0) {
          if (typeof opts.onToast === 'function') {
            opts.onToast('Armá tu programa con bloques antes de enviar.', 'warning');
          }
          return;
        }
        payload = { blocks: deepClone(_blocks) };
      } else {
        const cleanAns = String(_selectedAnswer || '').trim();
        if (!cleanAns) {
          if (typeof opts.onToast === 'function') {
            opts.onToast('Seleccioná o escribí una respuesta antes de enviar.', 'warning');
          }
          return;
        }
        payload = { answer: cleanAns };
      }

      const elapsedSeconds = Math.max(1, Math.round((Date.now() - _challengeStartMs) / 1000));
      _submitting = true;
      render();

      try {
        const res = await opts.onSubmit(_challenge.id, payload, elapsedSeconds);
        _lastServerResult = res;
      } finally {
        _submitting = false;
        render();
      }
    }

    function renderGridVisual(cfg) {
      const cols = Number(cfg.cols) || 5;
      const rows = Number(cfg.rows) || 5;
      const start = cfg.start || { x: 0, y: 0, dir: 'E' };
      const goal = cfg.goal || null;
      const obstacles = new Set((cfg.obstacles || []).map((o) => `${o[0]},${o[1]}`));
      const targetPaint = new Set(cfg.target_paint || []);

      const robotX = _previewState && Number.isFinite(_previewState.x) ? _previewState.x : start.x;
      const robotY = _previewState && Number.isFinite(_previewState.y) ? _previewState.y : start.y;
      const robotDir = (_previewState && _previewState.dir) || start.dir || 'E';
      const paintedSet = new Set((_previewState && _previewState.painted) || []);
      const dirArrows = { N: '⬆️', E: '➡️', S: '⬇️', W: '⬅️' };

      let cellsHtml = '';
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const key = `${x},${y}`;
          const isObs = obstacles.has(key);
          const isGoal = goal && goal.x === x && goal.y === y;
          const isRobot = robotX === x && robotY === y;
          const isTargetPaint = targetPaint.has(key);
          const isPainted = paintedSet.has(key);

          const classes = ['ab-grid-cell'];
          if (isObs) classes.push('is-obstacle');
          if (isGoal) classes.push('is-goal');
          if (isTargetPaint) classes.push('is-target-paint');
          if (isPainted) classes.push('is-painted');
          if (isRobot) classes.push('is-robot');
          if (isRobot && _previewState && _previewState.crashed) classes.push('is-crashed');

          let inner = `<span class="ab-cell-coord">${x},${y}</span>`;
          if (isObs) {
            inner = `<span class="ab-cell-icon" title="Obstáculo">🧱</span>`;
          } else if (isRobot) {
            inner = `<span class="ab-robot-avatar" title="Bity (${robotDir})">🤖<span class="ab-robot-dir">${dirArrows[robotDir] || '➡️'}</span></span>`;
          } else if (isGoal) {
            inner = `<span class="ab-cell-icon ab-goal-icon" title="Objetivo">⚡</span>`;
          } else if (isPainted) {
            inner = `<span class="ab-cell-icon">🎨</span>`;
          } else if (isTargetPaint) {
            inner = `<span class="ab-target-dot" title="Pintar esta casilla"></span>`;
          }

          cellsHtml += `<div class="${classes.join(' ')}" data-coord="${key}">${inner}</div>`;
        }
      }

      return `
        <div class="ab-grid-panel">
          <div class="ab-grid-header">
            <span>Tablero ${cols}×${rows} · Inicio (${start.x},${start.y}) ${dirArrows[start.dir] || ''}</span>
            ${goal ? `<span>Objetivo ⚡ (${goal.x},${goal.y})</span>` : '<span>Pintar objetivos</span>'}
          </div>
          <div class="ab-grid-board" style="grid-template-columns: repeat(${cols}, minmax(38px, 1fr));">
            ${cellsHtml}
          </div>
          <div class="ab-grid-legend">
            <span>🤖 Bity</span>
            ${goal ? '<span>⚡ Meta</span>' : ''}
            ${obstacles.size ? '<span>🧱 Obstáculo</span>' : ''}
            ${targetPaint.size ? '<span>🟡 Pintar aquí</span>' : ''}
          </div>
        </div>
      `;
    }

    function renderBlocksTree(list, parentPath, depth) {
      if (!Array.isArray(list) || list.length === 0) {
        return `<div class="ab-empty-drop">${depth === 0 ? 'Agregá bloques desde la paleta para armar tu algoritmo.' : 'Ciclo vacío: seleccionalo para agregar bloques aquí adentro.'}</div>`;
      }

      return list.map((blk, idx) => {
        const myPath = parentPath === 'root' ? String(idx) : `${parentPath}.${idx}`;
        const meta = BLOCK_CATALOG[blk.type] || { label: blk.type, icon: '🧩', cls: 'blk-action' };

        if (blk.type === 'repeat') {
          const isSelected = _selectedPath === myPath;
          const childHtml = renderBlocksTree(blk.children || [], myPath, depth + 1);
          return `
            <div class="ab-block-node ab-block-repeat ${isSelected ? 'is-target-container' : ''}" data-repeat-path="${myPath}">
              <div class="ab-block-row">
                <button type="button" class="ab-select-container-btn" data-action="select-path" data-path="${myPath}" title="Insertar próximos bloques dentro de este ciclo">
                  🔁 REPETIR
                </button>
                <div class="ab-repeat-counter">
                  <button type="button" class="ab-cnt-btn" data-action="rep-dec" data-path="${myPath}">−</button>
                  <input type="number" min="0" max="20" class="ab-rep-input" data-action="rep-input" data-path="${myPath}" value="${Number(blk.times) || 0}" aria-label="Cantidad de repeticiones">
                  <button type="button" class="ab-cnt-btn" data-action="rep-inc" data-path="${myPath}">+</button>
                  <span>VECES</span>
                </div>
                <div class="ab-block-actions">
                  <button type="button" class="ab-mini-btn" data-action="move-up" data-parent="${parentPath}" data-index="${idx}" title="Subir">↑</button>
                  <button type="button" class="ab-mini-btn" data-action="move-down" data-parent="${parentPath}" data-index="${idx}" title="Bajar">↓</button>
                  <button type="button" class="ab-mini-btn danger" data-action="remove-block" data-parent="${parentPath}" data-index="${idx}" title="Eliminar">✕</button>
                </div>
              </div>
              <div class="ab-repeat-children">
                ${childHtml}
              </div>
              <div class="ab-repeat-footer">
                <button type="button" class="ab-target-pill ${isSelected ? 'active' : ''}" data-action="select-path" data-path="${myPath}">
                  ${isSelected ? '✓ Insertando dentro de este REPETIR' : '+ Seleccionar interior'}
                </button>
              </div>
            </div>
          `;
        }

        return `
          <div class="ab-block-node ${meta.cls}">
            <div class="ab-block-row">
              <span class="ab-block-title">${meta.icon} ${escapeHtml(meta.label)}</span>
              <div class="ab-block-actions">
                <button type="button" class="ab-mini-btn" data-action="move-up" data-parent="${parentPath}" data-index="${idx}" title="Subir">↑</button>
                <button type="button" class="ab-mini-btn" data-action="move-down" data-parent="${parentPath}" data-index="${idx}" title="Bajar">↓</button>
                <button type="button" class="ab-mini-btn danger" data-action="remove-block" data-parent="${parentPath}" data-index="${idx}" title="Eliminar">✕</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderBlockWorkspace(ch) {
      const cfg = ch.public_config || {};
      const defaultAllowed = ch.game_type === 'robot_perdido'
        ? ['forward', 'turn_right', 'turn_left', 'repeat']
        : ['repeat', 'avanzar', 'saltar', 'girar_der', 'pintar', 'esperar'];
      const allowed = Array.isArray(cfg.allowed_blocks) && cfg.allowed_blocks.length ? cfg.allowed_blocks : defaultAllowed;
      const usedCount = countBlocks(_blocks);
      const maxBlocks = Number(cfg.max_blocks) || null;
      const optimalBlocks = cfg.optimal_blocks ? Number(cfg.optimal_blocks) : null;
      const hasGrid = Boolean(cfg.cols && cfg.rows && cfg.start);

      const paletteButtons = allowed.map((blkType) => {
        const meta = BLOCK_CATALOG[blkType] || { label: blkType, icon: '🧩', cls: 'blk-action' };
        return `
          <button type="button" class="ab-palette-btn ${meta.cls}" data-action="add-block" data-block="${escapeHtml(blkType)}">
            <span>${meta.icon}</span>
            <span>${escapeHtml(meta.label)}</span>
          </button>
        `;
      }).join('');

      const infoSnippets = [];
      if (cfg.original_code) {
        infoSnippets.push(`
          <div class="ab-code-box">
            <div class="ab-code-label">Código original a optimizar:</div>
            <pre>${escapeHtml(cfg.original_code)}</pre>
          </div>
        `);
      }
      if (cfg.target_description) {
        infoSnippets.push(`<div class="ab-target-note">🎯 Meta: ${escapeHtml(cfg.target_description)}</div>`);
      }
      if (cfg.note) {
        infoSnippets.push(`<div class="ab-target-note">ℹ️ ${escapeHtml(cfg.note)}</div>`);
      }
      if (cfg.require_nested_repeat) {
        infoSnippets.push(`<div class="ab-req-badge">⚡ Requiere REPETIR anidado (un ciclo dentro de otro)</div>`);
      } else if (cfg.require_repeat) {
        infoSnippets.push(`<div class="ab-req-badge">🔁 Requiere usar al menos un bloque REPETIR</div>`);
      }

      return `
        <div class="ab-builder-layout ${hasGrid ? 'with-grid' : 'sequence-only'}">
          <div class="ab-builder-left">
            ${hasGrid ? renderGridVisual(cfg) : ''}
            ${infoSnippets.join('')}
            ${_previewState && _previewState.message ? `
              <div class="ab-preview-banner ${_previewState.crashed ? 'is-error' : ''}">
                ${escapeHtml(_previewState.message)}
              </div>
            ` : ''}
          </div>
          <div class="ab-builder-right">
            <div class="ab-palette-header">
              <span>Paleta de Bloques</span>
              <span class="ab-block-counter">
                Bloques: <strong>${usedCount}</strong>${maxBlocks ? ` / ${maxBlocks}` : ''}${optimalBlocks ? ` · Óptimo: ${optimalBlocks}` : ''}
              </span>
            </div>
            <div class="ab-palette-grid">
              ${paletteButtons}
            </div>
            <div class="ab-program-header">
              <span>Tu Algoritmo</span>
              <button type="button" class="ab-target-pill ${_selectedPath === 'root' ? 'active' : ''}" data-action="select-path" data-path="root">
                ${_selectedPath === 'root' ? '✓ Insertando en Programa Principal' : 'Volver a Programa Principal'}
              </button>
            </div>
            <div class="ab-program-canvas">
              ${renderBlocksTree(_blocks, 'root', 0)}
            </div>
            <div class="ab-builder-controls">
              <button type="button" class="ab-btn secondary" data-action="dry-run">▶ Probar vista previa</button>
              <button type="button" class="ab-btn ghost" data-action="clear-blocks">↺ Reiniciar</button>
              <button type="button" class="ab-btn primary" data-action="submit-attempt" ${_submitting ? 'disabled' : ''}>
                ${_submitting ? 'Validando en servidor...' : '🚀 Enviar solución'}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function renderQuestionWorkspace(ch) {
      const cfg = ch.public_config || {};
      const optionsList = Array.isArray(cfg.options) ? cfg.options : [];
      const hasOptions = optionsList.length > 0;

      const codeHtml = cfg.code_snippet
        ? `<div class="ab-code-box"><div class="ab-code-label">Fragmento de código:</div><pre>${escapeHtml(cfg.code_snippet)}</pre></div>`
        : '';

      let inputHtml = '';
      if (hasOptions) {
        inputHtml = `
          <div class="ab-options-grid">
            ${optionsList.map((opt) => {
              const id = String(opt.id);
              const selected = _selectedAnswer === id;
              return `
                <button type="button" class="ab-option-card ${selected ? 'is-selected' : ''}" data-action="select-option" data-option-id="${escapeHtml(id)}">
                  <span class="ab-option-key">${escapeHtml(id.toUpperCase())}</span>
                  <span class="ab-option-text">${escapeHtml(opt.label)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else {
        const inputType = cfg.input_type === 'number' ? 'number' : 'text';
        inputHtml = `
          <div class="ab-answer-input-wrap">
            <label for="ab-question-answer-input">Tu respuesta:</label>
            <input
              id="ab-question-answer-input"
              type="${inputType}"
              class="ab-text-input"
              data-action="answer-input"
              value="${escapeHtml(_selectedAnswer)}"
              placeholder="${escapeHtml(cfg.placeholder || 'Escribí tu respuesta...')}"
              autocomplete="off"
            >
          </div>
        `;
      }

      return `
        <div class="ab-question-layout">
          ${codeHtml}
          ${inputHtml}
          <div class="ab-builder-controls">
            <button type="button" class="ab-btn primary" data-action="submit-attempt" ${_submitting ? 'disabled' : ''}>
              ${_submitting ? 'Validando en servidor...' : '🚀 Enviar respuesta'}
            </button>
          </div>
        </div>
      `;
    }

    function renderHints(ch) {
      const hints = Array.isArray(ch.hints) ? ch.hints : [];
      if (!hints.length) return '';
      const shown = hints.slice(0, _revealedHints);
      const canShowMore = _revealedHints < hints.length;

      return `
        <div class="ab-hints-box">
          <div class="ab-hints-header">
            <span>💡 Pistas progresivas (${_revealedHints}/${hints.length})</span>
            ${canShowMore
              ? `<button type="button" class="ab-btn ghost small" data-action="next-hint">Ver pista ${_revealedHints + 1}</button>`
              : `<span class="ab-muted">Todas las pistas visibles</span>`}
          </div>
          ${shown.length ? `
            <ul class="ab-hints-list">
              ${shown.map((h, i) => `<li><strong>Pista ${i + 1}:</strong> ${escapeHtml(h)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `;
    }

    function renderServerFeedback() {
      if (!_lastServerResult) return '';
      const r = _lastServerResult;
      if (!r.ok) {
        return `
          <div class="ab-feedback-card is-error">
            <strong>⚠️ No se pudo validar el envío</strong>
            <p>${escapeHtml(r.message || 'Error inesperado del servidor.')}</p>
          </div>
        `;
      }

      const cls = r.is_correct ? 'is-success' : 'is-wrong';
      const pointsNote = r.points_awarded > 0 ? `+${r.points_awarded} pts` : (r.is_correct && r.is_first_solve === false ? 'Ya resuelto anteriormente' : '');
      const bonuses = [];
      if (r.used_repeat) bonuses.push('🔁 Usaste REPETIR');
      if (r.used_nested_repeat) bonuses.push('⚡ Ciclo anidado');
      if (r.is_efficient) bonuses.push('🏆 Solución óptima');

      return `
        <div class="ab-feedback-card ${cls}">
          <div class="ab-feedback-top">
            <strong>${r.is_correct ? '✅ ¡Respuesta correcta!' : '❌ Aún no es correcto'}</strong>
            ${pointsNote ? `<span class="ab-points-pill">${escapeHtml(pointsNote)}</span>` : ''}
          </div>
          <p>${escapeHtml(r.feedback || '')}</p>
          ${r.explanation ? `<p class="ab-feedback-explanation">📘 ${escapeHtml(r.explanation)}</p>` : ''}
          ${bonuses.length ? `<div class="ab-bonus-tags">${bonuses.map((b) => `<span>${escapeHtml(b)}</span>`).join('')}</div>` : ''}
        </div>
      `;
    }

    function render() {
      const container = typeof opts.getContainer === 'function' ? opts.getContainer() : null;
      if (!container) return;

      if (!_challenge) {
        container.innerHTML = `<div class="ab-empty-workspace">Seleccioná un desafío de la lista para comenzar.</div>`;
        return;
      }

      const ch = _challenge;
      const isBlocks = isBlockEditorChallenge(ch);
      const solvedBadge = ch.solved
        ? `<span class="ab-status-pill success">✓ Resuelto (${ch.best_points || 0} pts)</span>`
        : `<span class="ab-status-pill pending">Pendiente · Base ${ch.base_points || 100} pts</span>`;

      container.innerHTML = `
        <div class="ab-workspace-card">
          <div class="ab-workspace-head">
            <div>
              <div class="ab-ch-meta">
                <span class="ab-tag">${escapeHtml(ch.difficulty)}</span>
                <span class="ab-tag">${escapeHtml(ch.topic || ch.subtype)}</span>
                ${solvedBadge}
              </div>
              <h3 class="ab-ch-title">${escapeHtml(ch.title)}</h3>
            </div>
            <div class="ab-ch-attempts">Intentos: <strong>${ch.attempts || 0}</strong></div>
          </div>

          <p class="ab-ch-prompt">${escapeHtml(ch.prompt).replace(/\n/g, '<br>')}</p>

          ${isBlocks ? renderBlockWorkspace(ch) : renderQuestionWorkspace(ch)}
          ${renderServerFeedback()}
          ${renderHints(ch)}
        </div>
      `;

      bindEvents(container);
    }

    function bindEvents(container) {
      container.querySelectorAll('[data-action]').forEach((el) => {
        const action = el.getAttribute('data-action');
        if (action === 'rep-input' || action === 'answer-input') {
          el.addEventListener('input', (e) => {
            if (action === 'rep-input') {
              const path = el.getAttribute('data-path');
              const val = parseInt(e.target.value, 10);
              if (!Number.isNaN(val)) {
                updateRepeatTimes(path, val, true);
              }
            } else {
              _selectedAnswer = e.target.value;
            }
          });
          if (action === 'answer-input') {
            el.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSubmit();
              }
            });
          }
          return;
        }

        el.addEventListener('click', () => {
          if (action === 'add-block') {
            addBlock(el.getAttribute('data-block'));
          } else if (action === 'select-path') {
            _selectedPath = el.getAttribute('data-path') || 'root';
            render();
          } else if (action === 'rep-inc') {
            updateRepeatTimes(el.getAttribute('data-path'), 1, false);
          } else if (action === 'rep-dec') {
            updateRepeatTimes(el.getAttribute('data-path'), -1, false);
          } else if (action === 'remove-block') {
            removeBlockAt(el.getAttribute('data-parent'), parseInt(el.getAttribute('data-index'), 10));
          } else if (action === 'move-up') {
            moveBlockAt(el.getAttribute('data-parent'), parseInt(el.getAttribute('data-index'), 10), -1);
          } else if (action === 'move-down') {
            moveBlockAt(el.getAttribute('data-parent'), parseInt(el.getAttribute('data-index'), 10), 1);
          } else if (action === 'dry-run') {
            runDryPreview();
          } else if (action === 'clear-blocks') {
            clearBlocks();
          } else if (action === 'select-option') {
            _selectedAnswer = el.getAttribute('data-option-id') || '';
            render();
          } else if (action === 'submit-attempt') {
            handleSubmit();
          } else if (action === 'next-hint') {
            _revealedHints += 1;
            render();
          }
        });
      });
    }

    return {
      resetForChallenge,
      render,
      stopAnimation,
      getBlocks: () => deepClone(_blocks),
      setBlocks: (b) => { _blocks = deepClone(b || []); render(); },
      setAnswer: (a) => { _selectedAnswer = String(a || ''); },
      submit: handleSubmit,
      getLastResult: () => _lastServerResult
    };
  }

  const api = {
    BLOCK_CATALOG,
    countBlocks,
    expandBlocks,
    simulateOnGrid,
    createWorkspaceController
  };

  root.ArenaBityWorkspace = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
