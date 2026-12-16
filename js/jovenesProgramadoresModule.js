/**
 * jovenesProgramadoresModule.js
 * Módulo independiente: "MISIÓN: PROGRAMADORES"
 * Identificación del estudiante, Repaso Teórico interactivo (5 temas),
 * Examen de 10 preguntas adaptado a 1.º–5.º grado (máx. 3 intentos, >=80%),
 * registro local de resultados y Certificado imprimible / PDF "¡SOY UN PROGRAMADOR! - NIVEL INICIAL".
 */
(function (root) {
  'use strict';

  const SESSION_KEY = 'lego_jp_student_session_v1';
  const RECORDS_KEY = 'lego_jp_exam_records_v1';
  const MAX_ATTEMPTS = 3;
  const PASS_SCORE = 8; // 80% de 10 preguntas

  const GRADE_LABELS = {
    1: 'Primero',
    2: 'Segundo',
    3: 'Tercero',
    4: 'Cuarto',
    5: 'Quinto'
  };

  function dataMod() {
    return root.JovenesProgramadoresData;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDateEsAr(ts) {
    try {
      return new Date(ts).toLocaleDateString('es-AR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      });
    } catch (e) {
      const d = new Date(ts);
      return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    }
  }

  function renderBityAvatar(expression = 'happy') {
    if (typeof root.getByteAvatarSvg === 'function') {
      return root.getByteAvatarSvg(expression);
    }
    return '<svg viewBox="0 0 60 60" width="54" height="54"><rect x="10" y="10" width="40" height="36" rx="10" fill="#0284c7"/><rect x="16" y="18" width="28" height="16" rx="4" fill="#0f172a"/><circle cx="24" cy="26" r="3" fill="#38bdf8"/><circle cx="36" cy="26" r="3" fill="#38bdf8"/></svg>';
  }

  function playSfx(type) {
    try {
      if (root.MagicAudioEngine) {
        if (!root.MagicAudioEngine.isEnabled()) return;
        if (type === 'correct') { root.MagicAudioEngine.playCorrect(); return; }
        if (type === 'wrong') { root.MagicAudioEngine.playIncorrect(); return; }
        if (type === 'victory') { root.MagicAudioEngine.playVictory(); return; }
        if (type === 'click') { root.MagicAudioEngine.playClick(); return; }
      }
    } catch (e) {}
  }

  /**
   * Genera una firma gráfica manuscrita fluida con estética de trazo con lapicera.
   */
  function generateDecorativeSignatureSvg(seed) {
    const s = Math.abs(Number(seed) || Date.now());
    const dy = (s % 5) - 2;
    const dx = ((s >> 3) % 7) - 3;
    const stemLoop = `M 24 ${44 + dy} C 30 22, 39 10, 46 ${12 + dy} C 43 26, 36 38, 34 48`;
    const bodyScript = `M 42 ${35 + dy} C 49 ${20 + dy}, 56 38, 63 29 C 70 20, 74 37, 83 27 C 90 19, 97 38, 107 ${25 + dx} Q 116 14, 118 ${29 + dy} C 122 39, 133 21, 143 28 C 151 34, 160 22, 174 26`;
    const flourish = `M 54 45 C 88 ${39 + dy}, 136 37, 186 42`;
    const accent = `M 164 16 Q 170 12 175 15`;
    return `
      <svg viewBox="0 0 210 58" class="jp-cert-signature-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="${stemLoop}" fill="none" stroke="#172554" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${bodyScript}" fill="none" stroke="#1e3a8a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${flourish}" fill="none" stroke="#1d4ed8" stroke-width="1.35" stroke-linecap="round" opacity="0.72"/>
        <path d="${accent}" fill="none" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  }

  class JovensProgramadoresController {
    constructor() {
      this.state = {
        view: 'welcome', // 'welcome' | 'review' | 'exam' | 'result' | 'certificate'
        welcomeStep: 'intro', // 'intro' (hero con ¡COMENZAR MI MISIÓN!) | 'form' (registro del alumno)
        student: { name: '', grade: '', division: '' },
        formError: '',
        reviewTopicIndex: 0,
        reviewAnimTimer: null,
        reviewSimState: {
          activeActionCmd: null,
          backpackStep: 0,
          t3GoodStep: 0,
          t3BadStep: 0,
          t4Step: 0,
          t5Step: 0
        },
        // Estado de examen e intentos (máx 3)
        attemptsUsed: 0,
        askedIdsHistory: new Set(),
        questions: [],
        currentQIdx: 0,
        selectedIndices: [],
        orderedTiles: [],
        questionSubmitted: false,
        questionFeedback: null,
        answersRecord: [],
        correctCount: 0,
        lastResultPassed: false,
        passedEarned: false,
        certificateData: null
      };

      this._restoreSession();
    }

    getMount() {
      if (typeof document === 'undefined') return null;
      return document.getElementById('jovenes-programadores-mount');
    }

    getActiveGrade() {
      const g = parseInt(this.state.student.grade, 10);
      return (g >= 1 && g <= 5) ? g : 0;
    }

    txt(str) {
      const g = this.getActiveGrade();
      return g === 1 ? String(str == null ? '' : str).toUpperCase() : String(str == null ? '' : str);
    }

    _restoreSession() {
      try {
        if (typeof sessionStorage === 'undefined') return;
        const raw = sessionStorage.getItem(SESSION_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.student) {
          this.state.student = {
            name: String(parsed.student.name || ''),
            grade: String(parsed.student.grade || ''),
            division: String(parsed.student.division || '')
          };
        }
        if (typeof parsed.attemptsUsed === 'number') {
          this.state.attemptsUsed = Math.min(MAX_ATTEMPTS, Math.max(0, parsed.attemptsUsed));
        }
        if (Array.isArray(parsed.askedIdsHistory)) {
          this.state.askedIdsHistory = new Set(parsed.askedIdsHistory);
        }
        if (parsed.passedEarned && parsed.certificateData) {
          this.state.passedEarned = true;
          this.state.certificateData = parsed.certificateData;
        }
      } catch (e) {}
    }

    _saveSession() {
      try {
        if (typeof sessionStorage === 'undefined') return;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({
          student: this.state.student,
          attemptsUsed: this.state.attemptsUsed,
          askedIdsHistory: Array.from(this.state.askedIdsHistory),
          passedEarned: this.state.passedEarned,
          certificateData: this.state.certificateData
        }));
      } catch (e) {}
    }

    _saveExamRecord(record) {
      try {
        if (typeof localStorage === 'undefined') return [];
        const existingRaw = localStorage.getItem(RECORDS_KEY);
        const list = existingRaw ? JSON.parse(existingRaw) : [];
        const safeList = Array.isArray(list) ? list : [];
        safeList.unshift(record);
        // Mantener un historial local acotado en este navegador
        if (safeList.length > 50) safeList.length = 50;
        localStorage.setItem(RECORDS_KEY, JSON.stringify(safeList));
        return safeList;
      } catch (e) {
        return [];
      }
    }

    getLocalRecords() {
      try {
        if (typeof localStorage === 'undefined') return [];
        const raw = localStorage.getItem(RECORDS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }

    stopReviewAnimation() {
      if (this.state.reviewAnimTimer) {
        clearInterval(this.state.reviewAnimTimer);
        this.state.reviewAnimTimer = null;
      }
    }

    openModule(initialView = null) {
      this.stopReviewAnimation();
      if (typeof root.appShowScreen === 'function') {
        const sc = document.getElementById('screen-jovenes-programadores');
        if (sc) root.appShowScreen(sc);
      }

      if (initialView) {
        this.state.view = initialView;
      } else if (this.state.student.name && this.getActiveGrade()) {
        // Si ya completó identificación en la sesión actual, mantener en repaso o bienvenida
        if (this.state.view === 'welcome') {
          this.state.view = 'welcome';
        }
      } else {
        this.state.view = 'welcome';
      }

      this.render();
    }

    exitToHome() {
      this.stopReviewAnimation();
      playSfx('click');
      if (typeof root.appNavigateHome === 'function') {
        root.appNavigateHome();
      } else if (typeof root.appShowScreen === 'function') {
        const home = document.getElementById('screen-home');
        if (home) root.appShowScreen(home);
      }
    }

    resetForNewStudent() {
      this.stopReviewAnimation();
      this.state.view = 'welcome';
      this.state.welcomeStep = 'intro';
      this.state.student = { name: '', grade: '', division: '' };
      this.state.formError = '';
      this.state.attemptsUsed = 0;
      this.state.askedIdsHistory = new Set();
      this.state.questions = [];
      this.state.passedEarned = false;
      this.state.certificateData = null;
      try {
        if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(SESSION_KEY);
      } catch (e) {}
      this.render();
    }

    // ========================================================
    // IDENTIFICACIÓN DEL ESTUDIANTE
    // ========================================================

    submitIdentification(nameVal, gradeVal, divisionVal) {
      const cleanName = String(nameVal || '').trim();
      const cleanGrade = String(gradeVal || '').trim();
      const cleanDiv = String(divisionVal || '').trim();
      const gNum = parseInt(cleanGrade, 10);

      if (!cleanName) {
        this.state.formError = this.txt('Por favor, escribí tu nombre y apellido para continuar.');
        this.render();
        return false;
      }
      if (!gNum || gNum < 1 || gNum > 5) {
        this.state.formError = this.txt('Por favor, elegí tu grado en la lista desplegable.');
        this.render();
        return false;
      }

      const studentChanged =
        this.state.student.name !== cleanName ||
        this.state.student.grade !== String(gNum) ||
        this.state.student.division !== cleanDiv;

      this.state.student = {
        name: cleanName,
        grade: String(gNum),
        division: cleanDiv
      };
      this.state.formError = '';

      if (studentChanged) {
        this.state.attemptsUsed = 0;
        this.state.askedIdsHistory = new Set();
        this.state.passedEarned = false;
        this.state.certificateData = null;
      }

      this.state.view = 'review';
      this.state.reviewTopicIndex = 0;
      this._saveSession();
      playSfx('correct');
      this.render();
      return true;
    }

    // ========================================================
    // FLUJO DE EXAMEN E INTENTOS (MÁX. 3 INTENTOS)
    // ========================================================

    startExamAttempt() {
      this.stopReviewAnimation();
      if (this.state.attemptsUsed >= MAX_ATTEMPTS) {
        this.state.view = 'result';
        this.render();
        return false;
      }

      const grade = this.getActiveGrade();
      if (!grade || !this.state.student.name) {
        this.state.view = 'welcome';
        this.render();
        return false;
      }

      this.state.attemptsUsed += 1;
      const questions = dataMod().selectExamQuestions(grade, this.state.askedIdsHistory, this.state.attemptsUsed);
      questions.forEach(q => this.state.askedIdsHistory.add(q.id));

      this.state.questions = questions;
      this.state.currentQIdx = 0;
      this.state.selectedIndices = [];
      this.state.orderedTiles = [];
      this.state.questionSubmitted = false;
      this.state.questionFeedback = null;
      this.state.orderSimSvg = null;
      this.state.answersRecord = [];
      this.state.correctCount = 0;
      this.state.view = 'exam';
      this._saveSession();
      playSfx('click');
      this.render();
      return true;
    }

    toggleOptionSelection(idx) {
      if (this.state.questionSubmitted) return;
      const q = this.state.questions[this.state.currentQIdx];
      if (!q) return;

      if (q.multiSelect) {
        const pos = this.state.selectedIndices.indexOf(idx);
        if (pos >= 0) {
          this.state.selectedIndices.splice(pos, 1);
        } else {
          this.state.selectedIndices.push(idx);
        }
      } else {
        this.state.selectedIndices = [idx];
      }
      playSfx('click');
      this.render();
    }

    pickOrderTile(tileId) {
      if (this.state.questionSubmitted) return;
      const q = this.state.questions[this.state.currentQIdx];
      if (!q || q.qType !== 'order_steps') return;
      if (this.state.orderedTiles.some(t => t.tileId === tileId)) return;
      const found = q.tilesPool.find(t => t.tileId === tileId);
      if (found) {
        this.state.orderedTiles.push(found);
        playSfx('click');
        this.render();
      }
    }

    undoOrderTile() {
      if (this.state.questionSubmitted || this.state.orderedTiles.length === 0) return;
      this.state.orderedTiles.pop();
      playSfx('click');
      this.render();
    }

    moveOrderTile(fromIdx, toIdx) {
      if (this.state.questionSubmitted) return;
      const list = this.state.orderedTiles;
      if (fromIdx < 0 || fromIdx >= list.length || toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return;
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      playSfx('click');
      this.render();
    }

    removeOrderTileAt(idx) {
      if (this.state.questionSubmitted) return;
      if (idx < 0 || idx >= this.state.orderedTiles.length) return;
      this.state.orderedTiles.splice(idx, 1);
      playSfx('click');
      this.render();
    }

    clearOrderTiles() {
      if (this.state.questionSubmitted || this.state.orderedTiles.length === 0) return;
      this.state.orderedTiles = [];
      playSfx('click');
      this.render();
    }

    getInstructionMeta(cmd) {
      const norm = String(cmd || '').trim().toUpperCase();
      if (norm.includes('ARRIBA')) return { icon: '⬆️', kind: 'up' };
      if (norm.includes('ABAJO')) return { icon: '⬇️', kind: 'down' };
      if (norm.includes('DERECHA')) return { icon: '➡️', kind: 'right' };
      if (norm.includes('IZQUIERDA')) return { icon: '⬅️', kind: 'left' };
      if (norm.includes('ROJO')) return { icon: '🟥', kind: 'paint-red' };
      if (norm.includes('NEGRO')) return { icon: '⬛', kind: 'paint-black' };
      if (norm.includes('REGALO')) return { icon: '🎁', kind: 'gift' };
      return { icon: '🔹', kind: 'other' };
    }

    submitCurrentAnswer() {
      if (this.state.questionSubmitted) return;
      const q = this.state.questions[this.state.currentQIdx];
      if (!q) return;

      let isCorrect = false;
      let orderDiagnostic = '';

      if (q.qType === 'order_steps') {
        if (this.state.orderedTiles.length === 0) return;
        const userSeq = this.state.orderedTiles.map(t => t.cmd);
        const sim = dataMod().simulateGridProgram(
          q.map.start,
          q.map.cols,
          q.map.rows,
          userSeq,
          { obstacles: q.map.obstacles || [], gifts: q.map.gifts || [] }
        );
        this.state.orderSimSvg = dataMod().renderGridSvg(
          { ...q.map, instructions: userSeq, targetIcon: q.map.targetIcon || '🎁' },
          this.getActiveGrade()
        );
        const reachesGoal = sim.finalPos.x === q.map.target.x && sim.finalPos.y === q.map.target.y && !sim.hitWall && !sim.hitObstacle;
        const sameLength = userSeq.length === q.correctSeq.length;
        isCorrect = reachesGoal && sameLength;
        if (!isCorrect) {
          if (sim.hitObstacle) {
            orderDiagnostic = 'Bity chocó contra una piedra antes de llegar al regalo. ';
          } else if (sim.hitWall) {
            orderDiagnostic = 'Bity intentó salirse del borde del tablero. ';
          } else {
            orderDiagnostic = 'Esa secuencia llevó a Bity por otro camino y no alcanzó el regalo. ';
          }
        }
      } else {
        if (this.state.selectedIndices.length === 0) return;
        const correctIndices = q.options
          .map((opt, idx) => (opt.isCorrect ? idx : -1))
          .filter(idx => idx >= 0);

        if (q.multiSelect) {
          // Debe marcar TODAS las correctas y NINGUNA incorrecta
          const selSet = new Set(this.state.selectedIndices);
          isCorrect = selSet.size === correctIndices.length && correctIndices.every(i => selSet.has(i));
        } else {
          const picked = this.state.selectedIndices[0];
          isCorrect = q.options[picked] && q.options[picked].isCorrect === true;
        }
      }

      this.state.questionSubmitted = true;
      if (isCorrect) {
        this.state.correctCount += 1;
        this.state.pendingConfetti = true;
        playSfx('correct');
      } else {
        this.state.pendingConfetti = false;
        playSfx('wrong');
      }

      this.state.answersRecord.push({
        id: q.id,
        category: q.category,
        isCorrect
      });

      this.state.questionFeedback = {
        isCorrect,
        headline: isCorrect ? this.txt('¡EXCELENTE! ¡MUY BIEN!') : this.txt('¡CASI! REVISÁ TU ALGORITMO:'),
        text: isCorrect
          ? this.txt(`Respuesta correcta. ${q.explanation || ''}`)
          : this.txt(`${orderDiagnostic}${q.explanation || 'Intentá analizar nuevamente las instrucciones paso a paso.'}`)
      };

      this.render();
    }

    spawnCelebrationConfetti() {
      if (typeof document === 'undefined') return;
      try {
        if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          return;
        }
      } catch (e) {}

      const host = document.querySelector('#jovenes-programadores-mount .jp-question-card');
      if (!host) return;

      const existing = host.querySelector('.jp-confetti-burst-layer');
      if (existing) existing.remove();

      const layer = document.createElement('div');
      layer.className = 'jp-confetti-burst-layer';
      layer.setAttribute('aria-hidden', 'true');

      const colors = ['#fbbf24', '#38bdf8', '#34d399', '#f472b6', '#f97316', '#a78bfa'];
      const pieces = 24;
      for (let i = 0; i < pieces; i++) {
        const piece = document.createElement('span');
        piece.className = `jp-confetti-piece ${i % 4 === 0 ? 'is-star' : ''}`;
        const leftPct = 10 + ((i * 80) / pieces) + ((i % 3) * 2 - 2);
        const drift = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 14));
        const delay = ((i % 6) * 0.045).toFixed(3);
        const dur = (0.95 + (i % 4) * 0.16).toFixed(2);
        const rot = (180 + (i % 5) * 75) * (i % 2 === 0 ? 1 : -1);
        piece.style.left = `${leftPct.toFixed(1)}%`;
        piece.style.backgroundColor = i % 4 === 0 ? 'transparent' : colors[i % colors.length];
        piece.style.color = colors[i % colors.length];
        piece.style.setProperty('--jp-drift-x', `${drift}px`);
        piece.style.setProperty('--jp-rot-deg', `${rot}deg`);
        piece.style.animationDelay = `${delay}s`;
        piece.style.animationDuration = `${dur}s`;
        if (i % 4 === 0) piece.textContent = '★';
        layer.appendChild(piece);
      }

      host.appendChild(layer);
      setTimeout(() => {
        if (layer && layer.parentNode) layer.parentNode.removeChild(layer);
      }, 1650);
    }

    renderDirectionGuideHtml() {
      return `
        <div class="jp-dir-guide-grid" aria-label="${this.txt('Guía visual de direcciones horizontal y vertical')}">
          <div class="jp-dir-guide-card horiz">
            <div class="jp-dir-guide-badge">${this.txt('HORIZONTAL')}</div>
            <svg viewBox="0 0 210 78" class="jp-dir-guide-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="25" y="14" width="52" height="50" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>
              <rect x="79" y="14" width="52" height="50" rx="8" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.5"/>
              <rect x="133" y="14" width="52" height="50" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>
              <path d="M 64 39 L 12 39 M 22 30 L 10 39 L 22 48" fill="none" stroke="#ea580c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M 146 39 L 198 39 M 188 30 L 200 39 L 188 48" fill="none" stroke="#ea580c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="91" y="23" width="28" height="26" rx="7" fill="#0284c7" stroke="#fde047" stroke-width="2"/>
              <rect x="95" y="28" width="20" height="11" rx="3" fill="#0f172a"/>
              <circle cx="101" cy="33.5" r="2.2" fill="#38bdf8"/>
              <circle cx="109" cy="33.5" r="2.2" fill="#38bdf8"/>
              <circle cx="105" cy="18" r="2.5" fill="#facc15"/>
            </svg>
            <div class="jp-dir-guide-caption">← ${this.txt('IZQUIERDA O DERECHA')} →</div>
          </div>

          <div class="jp-dir-guide-card vert">
            <div class="jp-dir-guide-badge">${this.txt('VERTICAL')}</div>
            <svg viewBox="0 0 210 92" class="jp-dir-guide-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="81" y="4" width="48" height="26" rx="6" fill="#dcfce7" stroke="#4ade80" stroke-width="2"/>
              <rect x="81" y="33" width="48" height="26" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
              <rect x="81" y="62" width="48" height="26" rx="6" fill="#dcfce7" stroke="#4ade80" stroke-width="2"/>
              <path d="M 52 46 L 52 10 M 43 20 L 52 8 L 61 20" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M 158 46 L 158 82 M 149 72 L 158 84 L 167 72" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="93" y="36" width="24" height="20" rx="6" fill="#0284c7" stroke="#fde047" stroke-width="2"/>
              <rect x="96" y="40" width="18" height="9" rx="3" fill="#0f172a"/>
              <circle cx="101" cy="44.5" r="2" fill="#38bdf8"/>
              <circle cx="109" cy="44.5" r="2" fill="#38bdf8"/>
            </svg>
            <div class="jp-dir-guide-caption">↑ ${this.txt('ARRIBA O ABAJO')} ↓</div>
          </div>
        </div>
      `;
    }

    nextQuestion() {
      if (!this.state.questionSubmitted) return;
      if (this.state.currentQIdx + 1 < this.state.questions.length) {
        this.state.currentQIdx += 1;
        this.state.selectedIndices = [];
        this.state.orderedTiles = [];
        this.state.questionSubmitted = false;
        this.state.questionFeedback = null;
        this.state.orderSimSvg = null;
        this.render();
      } else {
        this.finishExamAttempt();
      }
    }

    finishExamAttempt() {
      const total = this.state.questions.length || 10;
      const score = this.state.correctCount;
      const passed = score >= PASS_SCORE;
      this.state.lastResultPassed = passed;

      let certGenerated = this.state.passedEarned;

      // Si aprobó y aún no tenía certificado guardado, generarlo y protegerlo
      if (passed && !this.state.passedEarned) {
        const gradeNum = this.getActiveGrade();
        const now = Date.now();
        this.state.passedEarned = true;
        this.state.certificateData = {
          studentName: this.state.student.name,
          gradeNum,
          gradeName: GRADE_LABELS[gradeNum] || `${gradeNum}.º`,
          division: this.state.student.division,
          dateTs: now,
          dateFormatted: formatDateEsAr(now),
          score,
          total,
          attemptNumber: this.state.attemptsUsed,
          teacherName: 'Prof. Ismael Sena',
          signatureSeed: now + cleanStringHash(this.state.student.name)
        };
        certGenerated = true;
      }

      this._saveExamRecord({
        name: this.state.student.name,
        grade: this.getActiveGrade(),
        division: this.state.student.division || '',
        dateIso: new Date().toISOString(),
        attemptNumber: this.state.attemptsUsed,
        correctCount: score,
        totalQuestions: total,
        passed,
        certificateGenerated: certGenerated
      });

      this._saveSession();
      this.state.view = 'result';
      if (passed) {
        playSfx('victory');
        if (typeof root.launchConfetti === 'function') {
          try { root.launchConfetti(); } catch (e) {}
        }
      }
      this.render();
    }

    openCertificate() {
      if (!this.state.passedEarned || !this.state.certificateData) return;
      this.stopReviewAnimation();
      this.state.view = 'certificate';
      playSfx('victory');
      this.render();
    }

    printCertificate() {
      if (typeof window !== 'undefined' && typeof window.print === 'function') {
        window.print();
      }
    }

    // ========================================================
    // RENDERIZADO DE PANTALLAS
    // ========================================================

    render() {
      const mount = this.getMount();
      if (!mount) return;

      const isG1 = this.getActiveGrade() === 1;
      mount.className = `jp-root ${isG1 ? 'jp-grade-one' : ''} ${this.state.view === 'certificate' ? 'jp-cert-mode' : ''}`;
      if (typeof mount.setAttribute === 'function') {
        mount.setAttribute('data-jp-view', this.state.view || 'welcome');
      }
      const hostScreen = document.getElementById('screen-jovenes-programadores');
      if (hostScreen && typeof hostScreen.setAttribute === 'function') {
        hostScreen.setAttribute('data-jp-view', this.state.view || 'welcome');
      }

      if (this.state.view === 'welcome') {
        mount.innerHTML = this.renderWelcomeHtml();
        this.bindWelcomeEvents();
      } else if (this.state.view === 'review') {
        mount.innerHTML = this.renderReviewHtml();
        this.bindReviewEvents();
      } else if (this.state.view === 'exam') {
        mount.innerHTML = this.renderExamHtml();
        this.bindExamEvents();
        if (this.state.pendingConfetti) {
          this.state.pendingConfetti = false;
          this.spawnCelebrationConfetti();
        }
      } else if (this.state.view === 'result') {
        mount.innerHTML = this.renderResultHtml();
        this.bindResultEvents();
      } else if (this.state.view === 'certificate') {
        mount.innerHTML = this.renderCertificateHtml();
        this.bindCertificateEvents();
      }

      if (root.magicSantaManager && typeof root.magicSantaManager.updateDecorationContext === 'function') {
        root.magicSantaManager.updateDecorationContext();
      }

      if (typeof root.appSyncHistory === 'function') {
        const sc = document.getElementById('screen-jovenes-programadores');
        if (sc && sc.classList && sc.classList.contains('active')) {
          const stepKey = this.state.view === 'welcome' && (this.state.welcomeStep === 'form' || Boolean(this.state.formError) || Boolean(this.state.student.name && this.getActiveGrade()))
            ? 'registro'
            : (this.state.view || 'welcome');
          root.appSyncHistory(`#mision-programadores/${stepKey}`, {
            screenId: 'screen-jovenes-programadores',
            subView: stepKey
          });
        }
      }
    }

    renderWelcomeHtml() {
      const st = this.state.student;
      const g = this.getActiveGrade();
      const canShortcutResume = Boolean(st.name && g);
      const showForm = this.state.welcomeStep === 'form' || Boolean(this.state.formError) || canShortcutResume;
      const records = this.getLocalRecords().filter(r =>
        st.name && r.name && r.name.toLowerCase() === st.name.toLowerCase()
      ).slice(0, 3);

      const missionHeroSvg = `
        <svg viewBox="0 0 210 150" class="jp-mission-adventure-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="jpPathGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#fbbf24"/>
            </linearGradient>
          </defs>
          <!-- Estrellas y elementos tecnológicos amigables -->
          <circle cx="24" cy="24" r="3.5" fill="#fde047"/>
          <circle cx="186" cy="22" r="4" fill="#38bdf8"/>
          <polygon points="175,44 179,53 189,53 181,59 184,68 175,62 166,68 169,59 161,53 171,53" fill="#fde047" stroke="#f59e0b" stroke-width="1.2"/>
          <!-- Mini recorrido con bloques -->
          <rect x="14" y="106" width="38" height="26" rx="7" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="33" y="123" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="900">▶</text>
          <rect x="58" y="106" width="54" height="26" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
          <text x="85" y="122" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900">REPETIR</text>
          <rect x="118" y="106" width="38" height="26" rx="7" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
          <text x="137" y="123" text-anchor="middle" fill="#34d399" font-size="11" font-weight="900">{ }</text>
          <rect x="162" y="106" width="34" height="26" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="179" y="123" text-anchor="middle" fill="#b45309" font-size="13">🏆</text>
          <!-- Bity aventurero alegre -->
          <line x1="105" y1="12" x2="105" y2="26" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="105" cy="11" r="4.5" fill="#fbbf24"/>
          <path d="M 74 62 Q 52 58 42 42" fill="none" stroke="#bae6fd" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="40" cy="40" r="6" fill="#fbbf24"/>
          <path d="M 136 62 Q 156 54 164 40" fill="none" stroke="#bae6fd" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="165" cy="38" r="6" fill="#fbbf24"/>
          <rect x="75" y="26" width="60" height="48" rx="14" fill="#0284c7" stroke="#fde047" stroke-width="2.5"/>
          <rect x="83" y="34" width="44" height="22" rx="7" fill="#0f172a"/>
          <circle cx="95" cy="45" r="4.5" fill="#38bdf8"/>
          <circle cx="115" cy="45" r="4.5" fill="#38bdf8"/>
          <path d="M 96 63 Q 105 70 114 63" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
          <!-- Medallón brillante en el pecho -->
          <rect x="87" y="75" width="36" height="22" rx="7" fill="#1e40af" stroke="#fbbf24" stroke-width="2"/>
          <text x="105" y="90" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900">★</text>
        </svg>
      `;

      return `
        <div class="jp-container">
          <div class="jp-topbar">
            <button type="button" class="jp-btn-back" id="btn-jp-back-home">
              ⬅️ ${this.txt('Volver al Menú Principal')}
            </button>
            <div class="jp-brand-pill" id="jp-welcome-logo-home" role="button" tabindex="0" title="${this.txt('Volver al inicio — Agüita del Limay')}">
              <img src="img/logo.png" alt="Agüita del Limay" class="jp-mini-logo" onerror="this.style.display='none'">
              <span>${this.txt('MISIÓN: PROGRAMADORES')}</span>
            </div>
          </div>

          <div class="jp-welcome-card">
            <div class="jp-mission-hero">
              <div class="jp-mission-hero-copy">
                <span class="jp-hero-tag">🚀 ${this.txt('MISIÓN: PROGRAMADORES')}</span>
                <h1 class="jp-main-title">${this.txt('¡EL DESAFÍO COMIENZA!')}</h1>
                <p class="jp-subtitle">${this.txt('Aprendé, resolvé desafíos y ayudá a Bity a completar sus misiones.')}</p>
                <div class="jp-mission-badges" aria-hidden="true">
                  <span class="jp-mission-chip">🧩 ${this.txt('Instrucciones y Bloques')}</span>
                  <span class="jp-mission-chip">🔁 ${this.txt('Repeticiones')}</span>
                  <span class="jp-mission-chip">🏅 ${this.txt('Certificado al aprobar')}</span>
                </div>
                ${!showForm ? `
                  <div class="jp-welcome-actions jp-intro-cta-wrap">
                    <button type="button" id="btn-jp-enter-mission" class="jp-btn-gold jp-btn-mission-start">
                      🚀 ${this.txt('¡COMENZAR MI MISIÓN!')}
                    </button>
                    ${this.state.passedEarned && this.state.certificateData ? `
                      <button type="button" id="btn-jp-open-saved-cert" class="jp-btn-secondary">
                        🏅 ${this.txt('VER MI CERTIFICADO')}
                      </button>
                    ` : ''}
                  </div>
                ` : ''}
              </div>

              <div class="jp-mission-hero-art">
                ${missionHeroSvg}
              </div>
            </div>

            ${showForm ? `
              <form id="jp-id-form" class="jp-id-form" novalidate>
                <div class="jp-form-intro-bar">
                  <strong>🤖 ${this.txt('Completá tus datos para iniciar la misión:')}</strong>
                </div>

                <div class="jp-form-grid">
                  <div class="jp-field jp-field-wide">
                    <label for="jp-input-name" class="jp-label">${this.txt('Nombre y apellido')} <span class="jp-req">*</span></label>
                    <input type="text" id="jp-input-name" class="jp-input" value="${escapeHtml(st.name)}" placeholder="${this.txt('Ej: Sofía Martínez')}" maxlength="70" required>
                  </div>

                  <div class="jp-field">
                    <label for="jp-select-grade" class="jp-label">${this.txt('Grado')} <span class="jp-req">*</span></label>
                    <select id="jp-select-grade" class="jp-select" required>
                      <option value="">${this.txt('Elegí tu grado...')}</option>
                      <option value="1" ${st.grade === '1' ? 'selected' : ''}>${g === 1 ? 'PRIMERO' : 'Primero'}</option>
                      <option value="2" ${st.grade === '2' ? 'selected' : ''}>${g === 1 ? 'SEGUNDO' : 'Segundo'}</option>
                      <option value="3" ${st.grade === '3' ? 'selected' : ''}>${g === 1 ? 'TERCERO' : 'Tercero'}</option>
                      <option value="4" ${st.grade === '4' ? 'selected' : ''}>${g === 1 ? 'CUARTO' : 'Cuarto'}</option>
                      <option value="5" ${st.grade === '5' ? 'selected' : ''}>${g === 1 ? 'QUINTO' : 'Quinto'}</option>
                    </select>
                  </div>

                  <div class="jp-field">
                    <label for="jp-input-division" class="jp-label">${this.txt('División o curso (opcional)')}</label>
                    <input type="text" id="jp-input-division" class="jp-input" value="${escapeHtml(st.division)}" placeholder="${this.txt('Ej: A, B o C')}" maxlength="12">
                  </div>
                </div>

                ${this.state.formError ? `<div class="jp-form-error" role="alert">⚠️ ${escapeHtml(this.state.formError)}</div>` : ''}

                <div class="jp-welcome-actions">
                  <button type="submit" id="btn-jp-start-challenge" class="jp-btn-primary">
                    🚀 ${this.txt('¡COMENZAR MI MISIÓN!')}
                  </button>
                  ${this.state.passedEarned && this.state.certificateData ? `
                    <button type="button" id="btn-jp-open-saved-cert" class="jp-btn-gold">
                      🏅 ${this.txt('VER MI CERTIFICADO')}
                    </button>
                  ` : ''}
                  ${canShortcutResume ? `
                    <button type="button" id="btn-jp-new-student" class="jp-btn-secondary">
                      🔄 ${this.txt('Cambiar estudiante')}
                    </button>
                  ` : ''}
                </div>
              </form>
            ` : ''}

            ${records.length > 0 ? `
              <div class="jp-local-history">
                <h4>📋 ${this.txt('Últimos resultados guardados en este equipo')}</h4>
                <div class="jp-history-pills">
                  ${records.map(r => `
                    <span class="jp-history-pill ${r.passed ? 'passed' : 'failed'}">
                      ${escapeHtml(this.txt(`${r.correctCount}/${r.totalQuestions} (${r.passed ? 'Aprobado' : 'Desaprobado'}) · Intento ${r.attemptNumber}`))}
                    </span>
                  `).join('')}
                </div>
                <p class="jp-local-note">${this.txt('Nota: los resultados se guardan únicamente en el navegador de este dispositivo.')}</p>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }

    renderReviewHtml() {
      const dm = dataMod();
      const topics = dm.THEORY_TOPICS;
      const tIdx = this.state.reviewTopicIndex;
      const topic = topics[tIdx];
      const grade = this.getActiveGrade();
      const ss = this.state.reviewSimState;
      const stuLabel = this.state.student.division
        ? `${this.state.student.name} · ${GRADE_LABELS[grade]} "${this.state.student.division}"`
        : `${this.state.student.name} · ${GRADE_LABELS[grade]}`;

      let interactiveBody = '';

      if (topic.interactiveType === 'actions_showcase') {
        const activeCmd = ss.activeActionCmd || topic.actions[0];
        const simPreview = dm.renderGridSvg({
          cols: 3,
          rows: 3,
          start: activeCmd.start,
          gifts: activeCmd.gifts || [],
          instructions: [activeCmd.cmd]
        }, grade);

        interactiveBody = `
          <div class="jp-review-split">
            <div class="jp-actions-list">
              <p class="jp-mini-hint">👆 ${this.txt('Hacé clic en cada instrucción para ver qué hace Bity:')}</p>
              <div class="jp-action-pills">
                ${topic.actions.map(act => `
                  <button type="button" class="jp-action-btn ${activeCmd.cmd === act.cmd ? 'active' : ''}" data-action-cmd="${escapeHtml(act.cmd)}">
                    ${escapeHtml(this.txt(act.label))}
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="jp-visual-stage">
              ${simPreview}
              <div class="jp-stage-caption">🤖 ${escapeHtml(this.txt(activeCmd.desc))}</div>
            </div>
          </div>
        `;
      } else if (topic.interactiveType === 'backpack_steps') {
        const curStep = ss.backpackStep || 0;
        interactiveBody = `
          <div class="jp-backpack-section">
            <div class="jp-backpack-head">
              <h4>🎒 ${escapeHtml(this.txt(topic.everydayTitle))}</h4>
              <button type="button" class="jp-btn-anim" id="btn-jp-anim-backpack">
                ▶️ ${this.txt('Ver pasos en orden')}
              </button>
            </div>
            <div class="jp-steps-cards">
              ${topic.steps.map((st, idx) => `
                <div class="jp-step-card ${curStep === idx + 1 ? 'highlighted' : (curStep > idx + 1 ? 'done' : '')}">
                  <div class="jp-step-emoji">${st.icon}</div>
                  <h5>${escapeHtml(this.txt(st.text))}</h5>
                  <p>${escapeHtml(this.txt(st.detail))}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (topic.interactiveType === 'compare_sequences') {
        const goodSlice = topic.goodInstructions.slice(0, ss.t3GoodStep || topic.goodInstructions.length);
        const badSlice = topic.badInstructions.slice(0, ss.t3BadStep || topic.badInstructions.length);
        interactiveBody = `
          <div class="jp-compare-grid">
            <div class="jp-compare-box good">
              <h4>✅ ${escapeHtml(this.txt(topic.goodTitle))}</h4>
              <pre class="jp-code-block">${escapeHtml(dm.formatCodeLines(topic.goodInstructions, grade))}</pre>
              ${dm.renderGridSvg({ ...topic.map, instructions: goodSlice }, grade)}
            </div>
            <div class="jp-compare-box bad">
              <h4>❌ ${escapeHtml(this.txt(topic.badTitle))}</h4>
              <pre class="jp-code-block">${escapeHtml(dm.formatCodeLines(topic.badInstructions, grade))}</pre>
              ${dm.renderGridSvg({ ...topic.map, instructions: badSlice }, grade)}
            </div>
          </div>
          <div style="text-align:center;margin-top:10px;">
            <button type="button" class="jp-btn-anim" id="btn-jp-anim-t3">
              ▶️ ${this.txt('Animar ambos recorridos')}
            </button>
          </div>
        `;
      } else if (topic.interactiveType === 'compare_repeat') {
        const repSteps = ss.t4Step || 4;
        const partialRepeat = [{ repeat: repSteps, body: [dm.INSTR.RIGHT] }];
        interactiveBody = `
          <div class="jp-compare-grid">
            <div class="jp-compare-box neutral">
              <h4>📝 ${escapeHtml(this.txt(topic.withoutRepeatTitle))}</h4>
              <pre class="jp-code-block">${escapeHtml(dm.formatCodeLines(topic.withoutRepeat, grade))}</pre>
            </div>
            <div class="jp-compare-box good">
              <h4>🔁 ${escapeHtml(this.txt(topic.withRepeatTitle))}</h4>
              <pre class="jp-code-block">${escapeHtml(dm.formatCodeLines(topic.withRepeat, grade))}</pre>
            </div>
          </div>
          <div class="jp-anim-center-box">
            ${dm.renderGridSvg({ ...topic.map, instructions: partialRepeat }, grade)}
            <div class="jp-anim-controls-bar">
              <span class="jp-iter-pill">${this.txt(`Movimientos ejecutados: ${repSteps} de 4`)}</span>
              <button type="button" class="jp-btn-anim" id="btn-jp-anim-t4">
                ▶️ ${this.txt('Animar REPETIR 4 VECES')}
              </button>
            </div>
          </div>
        `;
      } else if (topic.interactiveType === 'interpret_loop') {
        const repsDone = ss.t5Step || 3;
        const partialCode = [{ repeat: repsDone, body: [dm.INSTR.RIGHT, dm.INSTR.UP] }];
        interactiveBody = `
          <div class="jp-review-split">
            <div>
              <pre class="jp-code-block jp-code-hero">${escapeHtml(dm.formatCodeLines(topic.code, grade))}</pre>
              <ul class="jp-bullets">
                ${topic.bullets.map(b => `<li>✨ ${escapeHtml(this.txt(b))}</li>`).join('')}
              </ul>
              <button type="button" class="jp-btn-anim" id="btn-jp-anim-t5">
                ▶️ ${this.txt('Ver ejecución repetición por repetición')}
              </button>
            </div>
            <div class="jp-visual-stage">
              ${dm.renderGridSvg({ ...topic.map, instructions: partialCode }, grade)}
              <div class="jp-stage-caption">🔁 ${this.txt(`Repeticiones mostradas: ${repsDone} de 3`)}</div>
            </div>
          </div>
        `;
      }

      const attemptsLeft = MAX_ATTEMPTS - this.state.attemptsUsed;
      const canStartExam = attemptsLeft > 0 && !this.state.passedEarned;

      return `
        <div class="jp-container">
          <div class="jp-topbar">
            <button type="button" class="jp-btn-back" id="btn-jp-review-home">
              ⬅️ ${this.txt('Volver al Menú Principal')}
            </button>
            <div class="jp-brand-pill" id="jp-review-logo-home" role="button" tabindex="0" title="${this.txt('Volver al inicio — Agüita del Limay')}">
              <img src="img/logo.png" alt="Agüita del Limay" class="jp-mini-logo" onerror="this.style.display='none'">
              <span>${this.txt('MISIÓN: PROGRAMADORES')}</span>
            </div>
            <div class="jp-student-chip">
              👤 ${escapeHtml(this.txt(stuLabel))}
            </div>
            <div class="jp-attempt-chip">
              📝 ${this.txt(`Intentos usados: ${this.state.attemptsUsed} de ${MAX_ATTEMPTS}`)}
            </div>
          </div>

          <div class="jp-section-header">
            <div class="jp-bity-mini">${renderBityAvatar('normal')}</div>
            <div>
              <span class="jp-section-pill">📚 ${this.txt('REPASO DE CONOCIMIENTOS')}</span>
              <h2>${this.txt('Estudiá con Bity antes de rendir el examen')}</h2>
            </div>
            <div class="jp-header-cta">
              ${this.state.passedEarned ? `
                <button type="button" class="jp-btn-gold" id="btn-jp-go-cert-top">
                  🏅 ${this.txt('VER MI CERTIFICADO')}
                </button>
              ` : (canStartExam ? `
                <button type="button" class="jp-btn-exam-go" id="btn-jp-start-exam-top">
                  ✍️ ${this.txt(`Comenzar examen (${this.state.attemptsUsed + 1} de ${MAX_ATTEMPTS})`)}
                </button>
              ` : `
                <span class="jp-max-attempts-badge">${this.txt('Completaste los 3 intentos')}</span>
              `)}
            </div>
          </div>

          <div class="jp-topics-tabs" role="tablist">
            ${topics.map((tp, idx) => `
              <button type="button" class="jp-topic-tab ${idx === tIdx ? 'active' : ''}" data-topic-idx="${idx}">
                <span class="jp-tab-num">${idx + 1}</span>
                <span>${escapeHtml(this.txt(tp.title))}</span>
              </button>
            `).join('')}
          </div>

          <div class="jp-topic-card">
            <div class="jp-topic-badge">${escapeHtml(this.txt(topic.badge))}</div>
            <h3 class="jp-topic-title">${escapeHtml(this.txt(topic.title))}</h3>
            <p class="jp-definition-box">${escapeHtml(this.txt(topic.definition))}</p>
            <p class="jp-extra-text">${escapeHtml(this.txt(topic.extraText))}</p>
            ${interactiveBody}

            <div class="jp-topic-footer">
              <button type="button" class="jp-btn-secondary" id="btn-jp-prev-topic" ${tIdx === 0 ? 'disabled' : ''}>
                ⬅️ ${this.txt('Tema anterior')}
              </button>
              ${tIdx < topics.length - 1 ? `
                <button type="button" class="jp-btn-primary" id="btn-jp-next-topic">
                  ${this.txt('Siguiente tema')} ➡️
                </button>
              ` : (canStartExam ? `
                <button type="button" class="jp-btn-exam-go" id="btn-jp-start-exam-bottom">
                  ✍️ ${this.txt('¡Estoy listo! Comenzar examen')}
                </button>
              ` : (this.state.passedEarned ? `
                <button type="button" class="jp-btn-gold" id="btn-jp-go-cert-bottom">
                  🏅 ${this.txt('VER MI CERTIFICADO')}
                </button>
              ` : ''))}
            </div>
          </div>
        </div>
      `;
    }

    renderExamHtml() {
      const q = this.state.questions[this.state.currentQIdx];
      if (!q) return '';
      const qNum = this.state.currentQIdx + 1;
      const total = this.state.questions.length;
      const pct = Math.round((qNum / total) * 100);
      const grade = this.getActiveGrade();
      const isG1 = grade === 1;

      const catLabels = {
        instrucciones: 'Instrucciones',
        algoritmos: 'Algoritmos y orden',
        interpretacion: 'Interpretación de códigos',
        repeticiones: 'Repeticiones'
      };

      let interactiveArea = '';
      let canSubmit = false;

      if (q.qType === 'order_steps') {
        canSubmit = !this.state.questionSubmitted && this.state.orderedTiles.length > 0;
        const usedIds = new Set(this.state.orderedTiles.map(t => t.tileId));
        interactiveArea = `
          <div class="jp-order-workspace">
            <div class="jp-order-col jp-order-col-pool">
              <div class="jp-order-panel-title">📥 ${this.txt('INSTRUCCIONES DISPONIBLES')}</div>
              <p class="jp-mini-hint">${this.txt('Seleccioná las instrucciones necesarias en orden para guiar a Bity:')}</p>
              <div class="jp-order-pool">
                ${q.tilesPool.map(t => {
                  const meta = this.getInstructionMeta(t.cmd);
                  const isUsed = usedIds.has(t.tileId);
                  return `
                    <button type="button"
                      class="jp-tile-btn jp-dir-${meta.kind} ${isUsed ? 'in-seq' : ''}"
                      data-tile-id="${escapeHtml(t.tileId)}"
                      ${isUsed || this.state.questionSubmitted ? 'disabled' : ''}>
                      <span class="jp-tile-icon" aria-hidden="true">${meta.icon}</span>
                      <span class="jp-tile-text">${escapeHtml(t.cmd)}</span>
                      <span class="jp-tile-action-badge" aria-hidden="true">${isUsed ? '✓' : '+'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="jp-order-col jp-order-col-seq">
              <div class="jp-order-seq-head">
                <div class="jp-order-panel-title">
                  🧩 ${this.txt('MI ALGORITMO')}
                  <span class="jp-order-count-pill">${this.state.orderedTiles.length}</span>
                </div>
                <div class="jp-order-tools">
                  <button type="button" class="jp-mini-tool" id="btn-jp-order-undo" ${this.state.questionSubmitted || this.state.orderedTiles.length === 0 ? 'disabled' : ''}>↩️ ${this.txt('Deshacer')}</button>
                  <button type="button" class="jp-mini-tool" id="btn-jp-order-clear" ${this.state.questionSubmitted || this.state.orderedTiles.length === 0 ? 'disabled' : ''}>🗑️ ${this.txt('Limpiar')}</button>
                </div>
              </div>

              <ol class="jp-ordered-list" id="jp-ordered-list">
                ${this.state.orderedTiles.length === 0
                  ? `<li class="jp-order-empty">${this.txt('Todavía no seleccionaste instrucciones')}</li>`
                  : this.state.orderedTiles.map((t, i) => {
                      const meta = this.getInstructionMeta(t.cmd);
                      const isLast = i === this.state.orderedTiles.length - 1;
                      return `
                        <li class="jp-ordered-item jp-dir-${meta.kind}"
                            data-seq-idx="${i}"
                            draggable="${this.state.questionSubmitted ? 'false' : 'true'}">
                          <span class="jp-drag-handle" aria-hidden="true" title="${this.txt('Arrastrar para reordenar')}">⋮⋮</span>
                          <span class="jp-seq-num">${i + 1}</span>
                          <span class="jp-tile-icon" aria-hidden="true">${meta.icon}</span>
                          <span class="jp-seq-cmd">${escapeHtml(t.cmd)}</span>
                          <div class="jp-seq-controls">
                            <button type="button" class="jp-seq-btn jp-seq-up" data-move-up="${i}" title="${this.txt('Subir paso')}" ${this.state.questionSubmitted || i === 0 ? 'disabled' : ''}>▲</button>
                            <button type="button" class="jp-seq-btn jp-seq-down" data-move-down="${i}" title="${this.txt('Bajar paso')}" ${this.state.questionSubmitted || isLast ? 'disabled' : ''}>▼</button>
                            <button type="button" class="jp-seq-btn jp-seq-remove" data-remove-idx="${i}" title="${this.txt('Eliminar paso')}" ${this.state.questionSubmitted ? 'disabled' : ''}>✕</button>
                          </div>
                        </li>
                      `;
                    }).join('')}
              </ol>
            </div>
          </div>
        `;
      } else if (q.qType === 'repeat_multi_visual') {
        canSubmit = !this.state.questionSubmitted && this.state.selectedIndices.length > 0;
        interactiveArea = `
          <div class="jp-visual-options-grid">
            ${q.options.map((opt, idx) => {
              const isSel = this.state.selectedIndices.includes(idx);
              let cls = isSel ? 'selected' : '';
              if (this.state.questionSubmitted) {
                if (opt.isCorrect) cls += ' opt-correct';
                else if (isSel && !opt.isCorrect) cls += ' opt-wrong';
              }
              return `
                <button type="button" class="jp-visual-opt-btn ${cls}" data-opt-idx="${idx}" ${this.state.questionSubmitted ? 'disabled' : ''}>
                  <span class="jp-opt-letter">${opt.letter}</span>
                  <div class="jp-visual-opt-svg">${opt.svgHtml}</div>
                  <span class="jp-visual-opt-caption">${escapeHtml(opt.caption)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else {
        canSubmit = !this.state.questionSubmitted && this.state.selectedIndices.length > 0;
        interactiveArea = `
          <div class="jp-text-options-list ${q.multiSelect ? 'jp-multi-list' : ''}">
            ${q.options.map((opt, idx) => {
              const isSel = this.state.selectedIndices.includes(idx);
              let cls = isSel ? 'selected' : '';
              if (this.state.questionSubmitted) {
                if (opt.isCorrect) cls += ' opt-correct';
                else if (isSel && !opt.isCorrect) cls += ' opt-wrong';
              }
              const icon = q.multiSelect ? (isSel ? '☑️' : '⬜') : opt.letter;
              return `
                <button type="button" class="jp-opt-btn ${cls}" data-opt-idx="${idx}" ${this.state.questionSubmitted ? 'disabled' : ''}>
                  <span class="jp-opt-letter">${icon}</span>
                  <span class="jp-opt-text ${opt.text.includes('\n') ? 'jp-opt-code-text' : ''}">${escapeHtml(opt.text)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      const bityExpr = this.state.questionSubmitted
        ? (this.state.questionFeedback && this.state.questionFeedback.isCorrect ? 'happy' : 'worried')
        : 'thinking';

      return `
        <div class="jp-container jp-exam-container">
          <div class="jp-topbar">
            <button type="button" class="jp-btn-back" id="btn-jp-abort-exam">
              ⬅️ ${this.txt('Salir del examen')}
            </button>
            <div class="jp-attempt-chip jp-attempt-active">
              📝 ${this.txt(`Intento ${this.state.attemptsUsed} de ${MAX_ATTEMPTS}`)}
            </div>
            <div class="jp-student-chip">
              👤 ${escapeHtml(this.txt(`${this.state.student.name} · ${GRADE_LABELS[grade]}`))}
            </div>
          </div>

          <div class="jp-exam-progress-wrap">
            <div class="jp-exam-progress-top">
              <span>${this.txt(`Pregunta ${qNum} de ${total}`)}</span>
              <span>${this.txt(catLabels[q.category] || q.category)} · ${pct}%</span>
            </div>
            <div class="jp-progress-track">
              <div class="jp-progress-fill" style="width:${pct}%;"></div>
            </div>
          </div>

          <div class="jp-question-card ${isG1 ? 'jp-q-large' : ''}">
            <div class="jp-q-head">
              <div class="jp-bity-mini">${renderBityAvatar(bityExpr)}</div>
              <div>
                <span class="jp-cat-pill">${escapeHtml(this.txt(catLabels[q.category] || q.category))}</span>
                ${q.hintBadge ? `<span class="jp-multi-hint">✨ ${escapeHtml(this.txt(q.hintBadge))}</span>` : ''}
              </div>
            </div>

            <div class="jp-q-stimulus">
              ${(q.directionGuide || /horizontal|vertical/i.test(q.question || '')) ? this.renderDirectionGuideHtml() : ''}
              ${(q.qType === 'order_steps' && this.state.questionSubmitted && this.state.orderSimSvg)
                ? `<div class="jp-q-map-wrap">${this.state.orderSimSvg}</div>`
                : (q.mapSvg ? `<div class="jp-q-map-wrap">${q.mapSvg}</div>` : '')}
              ${q.codeSnippet ? `<pre class="jp-code-block jp-q-code">${escapeHtml(q.codeSnippet)}</pre>` : ''}
            </div>

            <h3 class="jp-q-prompt">${escapeHtml(q.question)}</h3>

            ${interactiveArea}

            ${this.state.questionFeedback ? `
              <div class="jp-q-feedback ${this.state.questionFeedback.isCorrect ? 'correct' : 'wrong'}" role="status">
                <div class="jp-feedback-icon" aria-hidden="true">
                  ${this.state.questionFeedback.isCorrect
                    ? `<svg viewBox="0 0 36 36" width="34" height="34"><circle cx="18" cy="18" r="16" fill="#10b981"/><path d="M11 18.5l5 5 10-11" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
                    : `<svg viewBox="0 0 36 36" width="34" height="34"><circle cx="18" cy="18" r="16" fill="#f59e0b"/><path d="M18 10v10M18 24.5v1.5" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/></svg>`}
                </div>
                <div class="jp-feedback-copy">
                  <strong class="jp-feedback-headline">${escapeHtml(this.state.questionFeedback.headline || '')}</strong>
                  <p>${escapeHtml(this.state.questionFeedback.text)}</p>
                </div>
              </div>
            ` : ''}

            <div class="jp-q-footer">
              ${!this.state.questionSubmitted ? `
                <button type="button" class="jp-btn-primary" id="btn-jp-confirm-answer" ${canSubmit ? '' : 'disabled'}>
                  ✅ ${this.txt('Confirmar respuesta')}
                </button>
              ` : `
                <button type="button" class="jp-btn-exam-go jp-btn-next-question" id="btn-jp-next-question">
                  <span>${this.state.currentQIdx + 1 < total ? this.txt('Siguiente pregunta') : this.txt('Ver resultado final')}</span>
                  <svg class="jp-btn-next-arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              `}
            </div>
          </div>
        </div>
      `;
    }

    renderResultHtml() {
      const total = this.state.questions.length || 10;
      const score = this.state.correctCount;
      const pct = Math.round((score / total) * 100);
      const passed = this.state.lastResultPassed;
      const attemptsLeft = MAX_ATTEMPTS - this.state.attemptsUsed;

      return `
        <div class="jp-container">
          <div class="jp-topbar">
            <button type="button" class="jp-btn-back" id="btn-jp-result-home">
              ⬅️ ${this.txt('Volver al Menú Principal')}
            </button>
            <div class="jp-attempt-chip">
              📝 ${this.txt(`Intento ${this.state.attemptsUsed} de ${MAX_ATTEMPTS}`)}
            </div>
          </div>

          <div class="jp-result-card ${passed ? 'passed' : 'failed'}">
            <div class="jp-result-bity">${renderBityAvatar(passed ? 'happy' : 'worried')}</div>
            <span class="jp-hero-tag">${passed ? `★ ${this.txt('¡EXAMEN APROBADO!')}` : `📚 ${this.txt('SEGUÍ PRACTICANDO')}`}</span>
            <h2 class="jp-result-title">
              ${passed
                ? this.txt(`¡Felicitaciones, ${this.state.student.name}!`)
                : this.txt(`¡Buen esfuerzo, ${this.state.student.name}!`)}
            </h2>

            <div class="jp-score-banner">
              <div class="jp-score-big">${score} / ${total}</div>
              <div class="jp-score-pct">${pct}% ${this.txt('de respuestas correctas')}</div>
              <div class="jp-score-req">${this.txt('Nota de aprobación: al menos 8 de 10 (80%)')}</div>
            </div>

            <p class="jp-result-msg">
              ${passed
                ? this.txt('Demostraste tus conocimientos sobre instrucciones, algoritmos y repeticiones en Misión: Programadores. ¡Tu certificado "¡SOY UN PROGRAMADOR!" ya está listo!')
                : (attemptsLeft > 0
                  ? this.txt(`Podés revisar nuevamente la teoría y probar el intento ${this.state.attemptsUsed + 1} de ${MAX_ATTEMPTS}.`)
                  : this.txt('Utilizaste los 3 intentos de esta sesión. ¡No te desanimes! Podés volver a repasar con Bity todas las veces que quieras para seguir aprendiendo.'))}
            </p>

            <div class="jp-result-actions">
              ${this.state.passedEarned ? `
                <button type="button" class="jp-btn-gold" id="btn-jp-view-certificate">
                  🏅 ${this.txt('GENERAR CERTIFICADO')}
                </button>
              ` : ''}

              ${!passed && attemptsLeft > 0 ? `
                <button type="button" class="jp-btn-secondary" id="btn-jp-back-review">
                  📚 ${this.txt('Revisar nuevamente la teoría')}
                </button>
                <button type="button" class="jp-btn-exam-go" id="btn-jp-retry-attempt">
                  🔄 ${this.txt(`Intentar nuevamente (${this.state.attemptsUsed + 1} de ${MAX_ATTEMPTS})`)}
                </button>
              ` : ''}

              ${!passed && attemptsLeft <= 0 ? `
                <button type="button" class="jp-btn-secondary" id="btn-jp-back-review-only">
                  📚 ${this.txt('Volver a estudiar el repaso')}
                </button>
              ` : ''}

              <button type="button" class="jp-btn-back" id="btn-jp-finish-home">
                🏠 ${this.txt('VOLVER AL INICIO')}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    renderCertificateHtml() {
      const c = this.state.certificateData;
      if (!c) return this.renderResultHtml();
      const gradeDisplay = c.gradeName || GRADE_LABELS[c.gradeNum] || `${c.gradeNum}.º`;
      const coursePart = c.division ? ` y curso ${c.division}` : '';
      const certParagraph = `Se certifica que ${c.studentName} del grado ${gradeDisplay}${coursePart}, ha completado satisfactoriamente Misión: Programadores, demostrando conocimientos iniciales sobre instrucciones, algoritmos y repeticiones.`;
      const sigSvg = generateDecorativeSignatureSvg(c.signatureSeed);

      return `
        <div class="jp-container jp-cert-page-wrap">
          <div class="jp-cert-toolbar jp-no-print">
            <button type="button" class="jp-btn-primary" id="btn-jp-print-cert">
              🖨️ ${this.txt('IMPRIMIR CERTIFICADO')}
            </button>
            <button type="button" class="jp-btn-secondary" id="btn-jp-cert-back-home">
              🏠 ${this.txt('VOLVER AL INICIO')}
            </button>
            <span class="jp-print-tip">${this.txt('Podés elegir "Guardar como PDF" desde la ventana de impresión.')}</span>
          </div>

          <article id="jp-certificate-sheet" class="jp-certificate-sheet">
            <div class="jp-cert-inner-border">
              <div class="jp-cert-corner jp-cert-corner-tl" aria-hidden="true">{ } ★</div>
              <div class="jp-cert-corner jp-cert-corner-tr" aria-hidden="true">★ &lt;/&gt;</div>

              <div class="jp-cert-header">
                <img src="img/logo.png" alt="Logo oficial Agüita del Limay" class="jp-cert-logo" id="jp-cert-logo-home" role="button" tabindex="0" title="${this.txt('Volver al inicio — Agüita del Limay')}">
                <div class="jp-cert-school-info">
                  <span class="jp-cert-platform">${this.txt('PLATAFORMA EDUCATIVA · AGÜITA DEL LIMAY')}</span>
                  <span class="jp-cert-module-sub">${this.txt('MISIÓN: PROGRAMADORES')}</span>
                </div>
                <div class="jp-cert-bity-seal">
                  ${renderBityAvatar('happy')}
                </div>
              </div>

              <div class="jp-cert-body">
                <div class="jp-cert-ribbon">★ ${this.txt('CERTIFICADO OFICIAL')} ★</div>
                <h1 class="jp-cert-title">${this.txt('¡SOY UN PROGRAMADOR!')}</h1>
                <div class="jp-cert-level-subtitle">${this.txt('NIVEL INICIAL')}</div>
                <span class="jp-cert-granted-lbl">${this.txt('SE OTORGA EL PRESENTE CERTIFICADO A:')}</span>

                <div class="jp-cert-student-name">${escapeHtml(this.txt(c.studentName))}</div>

                <p class="jp-cert-desc">${escapeHtml(this.txt(certParagraph))}</p>

                <div class="jp-cert-meta-row">
                  <div class="jp-cert-meta-box">
                    <span class="jp-meta-lbl">${this.txt('GRADO Y DIVISIÓN')}</span>
                    <strong>${escapeHtml(this.txt(`${gradeDisplay}${c.division ? ` · ${c.division}` : ''}`))}</strong>
                  </div>
                  <div class="jp-cert-meta-box">
                    <span class="jp-meta-lbl">${this.txt('FECHA DE APROBACIÓN')}</span>
                    <strong>${escapeHtml(this.txt(c.dateFormatted))}</strong>
                  </div>
                  <div class="jp-cert-meta-box">
                    <span class="jp-meta-lbl">${this.txt('CALIFICACIÓN OBTENIDA')}</span>
                    <strong>${c.score} / ${c.total} (${Math.round((c.score / c.total) * 100)}%)</strong>
                  </div>
                </div>
              </div>

              <div class="jp-cert-footer">
                <div class="jp-cert-seal-badge">
                  <span>🤖 ⭐</span>
                  <small>${this.txt('¡SOY UN PROGRAMADOR! · NIVEL INICIAL')}</small>
                </div>

                <div class="jp-cert-tech-emblem" aria-hidden="true">
                  <span>▶ REPETIR</span>
                  <span>{ } CÓDIGO</span>
                </div>

                <div class="jp-cert-sign-block">
                  ${sigSvg}
                  <div class="jp-cert-sign-line"></div>
                  <div class="jp-cert-teacher-name">${this.txt('Prof. Ismael Sena')}</div>
                  <div class="jp-cert-teacher-role">${this.txt('Docente')}</div>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    }

    // ========================================================
    // VINCULACIÓN DE EVENTOS
    // ========================================================

    bindWelcomeEvents() {
      const btnHome = document.getElementById('btn-jp-back-home');
      if (btnHome) btnHome.onclick = () => this.exitToHome();
      const pillHome = document.getElementById('jp-welcome-logo-home');
      if (pillHome) {
        pillHome.onclick = () => this.exitToHome();
        pillHome.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.exitToHome(); } };
      }

      const btnEnterMission = document.getElementById('btn-jp-enter-mission');
      if (btnEnterMission) {
        btnEnterMission.onclick = () => {
          this.state.welcomeStep = 'form';
          playSfx('click');
          this.render();
          setTimeout(() => {
            const inp = document.getElementById('jp-input-name');
            if (inp && typeof inp.focus === 'function') inp.focus();
          }, 40);
        };
      }

      const selGrade = document.getElementById('jp-select-grade');
      if (selGrade) {
        selGrade.onchange = () => {
          const inpName = document.getElementById('jp-input-name');
          const inpDiv = document.getElementById('jp-input-division');
          this.state.student.name = inpName ? inpName.value : this.state.student.name;
          this.state.student.grade = selGrade.value;
          this.state.student.division = inpDiv ? inpDiv.value : this.state.student.division;
          this.state.formError = '';
          this.render();
        };
      }

      const form = document.getElementById('jp-id-form');
      if (form) {
        form.onsubmit = (e) => {
          e.preventDefault();
          const nameVal = document.getElementById('jp-input-name')?.value || '';
          const gradeVal = document.getElementById('jp-select-grade')?.value || '';
          const divVal = document.getElementById('jp-input-division')?.value || '';
          this.submitIdentification(nameVal, gradeVal, divVal);
        };
      }

      const btnCert = document.getElementById('btn-jp-open-saved-cert');
      if (btnCert) btnCert.onclick = () => this.openCertificate();

      const btnNew = document.getElementById('btn-jp-new-student');
      if (btnNew) btnNew.onclick = () => this.resetForNewStudent();
    }

    bindReviewEvents() {
      const btnHome = document.getElementById('btn-jp-review-home');
      if (btnHome) btnHome.onclick = () => this.exitToHome();
      const pillHome = document.getElementById('jp-review-logo-home');
      if (pillHome) {
        pillHome.onclick = () => this.exitToHome();
        pillHome.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.exitToHome(); } };
      }

      document.querySelectorAll('.jp-topic-tab').forEach(btn => {
        btn.onclick = () => {
          this.stopReviewAnimation();
          this.state.reviewTopicIndex = parseInt(btn.getAttribute('data-topic-idx'), 10) || 0;
          playSfx('click');
          this.render();
        };
      });

      document.querySelectorAll('.jp-action-btn').forEach(btn => {
        btn.onclick = () => {
          const cmd = btn.getAttribute('data-action-cmd');
          const topic = dataMod().THEORY_TOPICS[0];
          const found = topic.actions.find(a => a.cmd === cmd);
          if (found) {
            this.state.reviewSimState.activeActionCmd = found;
            playSfx('click');
            this.render();
          }
        };
      });

      const btnPrev = document.getElementById('btn-jp-prev-topic');
      if (btnPrev) {
        btnPrev.onclick = () => {
          if (this.state.reviewTopicIndex > 0) {
            this.stopReviewAnimation();
            this.state.reviewTopicIndex--;
            playSfx('click');
            this.render();
          }
        };
      }

      const btnNext = document.getElementById('btn-jp-next-topic');
      if (btnNext) {
        btnNext.onclick = () => {
          if (this.state.reviewTopicIndex < dataMod().THEORY_TOPICS.length - 1) {
            this.stopReviewAnimation();
            this.state.reviewTopicIndex++;
            playSfx('click');
            this.render();
          }
        };
      }

      const startExamTop = document.getElementById('btn-jp-start-exam-top');
      if (startExamTop) startExamTop.onclick = () => this.startExamAttempt();
      const startExamBot = document.getElementById('btn-jp-start-exam-bottom');
      if (startExamBot) startExamBot.onclick = () => this.startExamAttempt();

      const btnCertTop = document.getElementById('btn-jp-go-cert-top');
      if (btnCertTop) btnCertTop.onclick = () => this.openCertificate();
      const btnCertBot = document.getElementById('btn-jp-go-cert-bottom');
      if (btnCertBot) btnCertBot.onclick = () => this.openCertificate();

      // Animaciones paso a paso dentro de los temas
      const btnBackpack = document.getElementById('btn-jp-anim-backpack');
      if (btnBackpack) {
        btnBackpack.onclick = () => {
          this.stopReviewAnimation();
          this.state.reviewSimState.backpackStep = 1;
          this.render();
          this.state.reviewAnimTimer = setInterval(() => {
            if (this.state.reviewSimState.backpackStep < 4) {
              this.state.reviewSimState.backpackStep++;
              this.render();
            } else {
              this.stopReviewAnimation();
            }
          }, 800);
        };
      }

      const btnAnimT3 = document.getElementById('btn-jp-anim-t3');
      if (btnAnimT3) {
        btnAnimT3.onclick = () => {
          this.stopReviewAnimation();
          this.state.reviewSimState.t3GoodStep = 1;
          this.state.reviewSimState.t3BadStep = 1;
          this.render();
          this.state.reviewAnimTimer = setInterval(() => {
            if (this.state.reviewSimState.t3GoodStep < 3) {
              this.state.reviewSimState.t3GoodStep++;
              this.state.reviewSimState.t3BadStep++;
              this.render();
            } else {
              this.stopReviewAnimation();
            }
          }, 700);
        };
      }

      const btnAnimT4 = document.getElementById('btn-jp-anim-t4');
      if (btnAnimT4) {
        btnAnimT4.onclick = () => {
          this.stopReviewAnimation();
          this.state.reviewSimState.t4Step = 1;
          this.render();
          this.state.reviewAnimTimer = setInterval(() => {
            if (this.state.reviewSimState.t4Step < 4) {
              this.state.reviewSimState.t4Step++;
              this.render();
            } else {
              this.stopReviewAnimation();
            }
          }, 650);
        };
      }

      const btnAnimT5 = document.getElementById('btn-jp-anim-t5');
      if (btnAnimT5) {
        btnAnimT5.onclick = () => {
          this.stopReviewAnimation();
          this.state.reviewSimState.t5Step = 1;
          this.render();
          this.state.reviewAnimTimer = setInterval(() => {
            if (this.state.reviewSimState.t5Step < 3) {
              this.state.reviewSimState.t5Step++;
              this.render();
            } else {
              this.stopReviewAnimation();
            }
          }, 750);
        };
      }
    }

    bindExamEvents() {
      const btnAbort = document.getElementById('btn-jp-abort-exam');
      if (btnAbort) btnAbort.onclick = () => this.exitToHome();

      document.querySelectorAll('.jp-opt-btn, .jp-visual-opt-btn').forEach(btn => {
        btn.onclick = () => {
          const idx = parseInt(btn.getAttribute('data-opt-idx'), 10);
          if (!Number.isNaN(idx)) this.toggleOptionSelection(idx);
        };
      });

      document.querySelectorAll('.jp-tile-btn').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-tile-id');
          if (id) this.pickOrderTile(id);
        };
      });

      const btnUndo = document.getElementById('btn-jp-order-undo');
      if (btnUndo) btnUndo.onclick = () => this.undoOrderTile();
      const btnClear = document.getElementById('btn-jp-order-clear');
      if (btnClear) btnClear.onclick = () => this.clearOrderTiles();

      document.querySelectorAll('.jp-seq-up').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-move-up'), 10);
          if (!Number.isNaN(idx)) this.moveOrderTile(idx, idx - 1);
        };
      });

      document.querySelectorAll('.jp-seq-down').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-move-down'), 10);
          if (!Number.isNaN(idx)) this.moveOrderTile(idx, idx + 1);
        };
      });

      document.querySelectorAll('.jp-seq-remove').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-remove-idx'), 10);
          if (!Number.isNaN(idx)) this.removeOrderTileAt(idx);
        };
      });

      // Arrastrar y soltar en "MI ALGORITMO"
      let draggedIdx = null;
      document.querySelectorAll('.jp-ordered-item[draggable="true"]').forEach(item => {
        item.addEventListener('dragstart', (e) => {
          draggedIdx = parseInt(item.getAttribute('data-seq-idx'), 10);
          item.classList.add('is-dragging');
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(draggedIdx));
          }
        });
        item.addEventListener('dragover', (e) => {
          e.preventDefault();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
          item.classList.add('is-drag-over');
        });
        item.addEventListener('dragleave', () => {
          item.classList.remove('is-drag-over');
        });
        item.addEventListener('drop', (e) => {
          e.preventDefault();
          item.classList.remove('is-drag-over');
          const targetIdx = parseInt(item.getAttribute('data-seq-idx'), 10);
          const rawFrom = draggedIdx !== null ? draggedIdx : parseInt(e.dataTransfer ? e.dataTransfer.getData('text/plain') : '', 10);
          draggedIdx = null;
          if (!Number.isNaN(rawFrom) && !Number.isNaN(targetIdx) && rawFrom !== targetIdx) {
            this.moveOrderTile(rawFrom, targetIdx);
          }
        });
        item.addEventListener('dragend', () => {
          draggedIdx = null;
          document.querySelectorAll('.jp-ordered-item').forEach(el => el.classList.remove('is-dragging', 'is-drag-over'));
        });
      });

      const btnConfirm = document.getElementById('btn-jp-confirm-answer');
      if (btnConfirm) btnConfirm.onclick = () => this.submitCurrentAnswer();

      const btnNext = document.getElementById('btn-jp-next-question');
      if (btnNext) btnNext.onclick = () => this.nextQuestion();
    }

    bindResultEvents() {
      const btnHome1 = document.getElementById('btn-jp-result-home');
      if (btnHome1) btnHome1.onclick = () => this.exitToHome();
      const btnHome2 = document.getElementById('btn-jp-finish-home');
      if (btnHome2) btnHome2.onclick = () => this.exitToHome();

      const btnCert = document.getElementById('btn-jp-view-certificate');
      if (btnCert) btnCert.onclick = () => this.openCertificate();

      const btnReview1 = document.getElementById('btn-jp-back-review');
      if (btnReview1) btnReview1.onclick = () => { this.state.view = 'review'; this.render(); };
      const btnReview2 = document.getElementById('btn-jp-back-review-only');
      if (btnReview2) btnReview2.onclick = () => { this.state.view = 'review'; this.render(); };

      const btnRetry = document.getElementById('btn-jp-retry-attempt');
      if (btnRetry) btnRetry.onclick = () => this.startExamAttempt();
    }

    bindCertificateEvents() {
      const btnPrint = document.getElementById('btn-jp-print-cert');
      if (btnPrint) btnPrint.onclick = () => this.printCertificate();

      const btnHome = document.getElementById('btn-jp-cert-back-home');
      if (btnHome) btnHome.onclick = () => this.exitToHome();
      const certLogoHome = document.getElementById('jp-cert-logo-home');
      if (certLogoHome) {
        certLogoHome.onclick = () => this.exitToHome();
        certLogoHome.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.exitToHome(); } };
      }
    }
  }

  function cleanStringHash(str) {
    let h = 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    }
    return Math.abs(h);
  }

  const instance = new JovensProgramadoresController();
  if (typeof window !== 'undefined') {
    window.JovensProgramadoresController = JovensProgramadoresController;
    window.jovenesProgramadoresModule = instance;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { JovensProgramadoresController, jovenesProgramadoresModule: instance };
  }
})(typeof window !== 'undefined' ? window : global);
