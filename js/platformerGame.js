/**
 * platformerGame.js - Desafío final: Instrucciones (Etapa 2)
 * Videojuego educativo de plataformas 2D con Bity.
 *
 * Características de la Etapa 2:
 * - 3 niveles jugables con temática, longitud y mecánicas diferenciadas:
 *   1. El valle de los robots (Introductorio, saltos suaves, cielo diurno)
 *   2. La fábrica mecánica (Plataformas móviles horizontales/verticales, peligros industriales)
 *   3. El planeta de Bity (Cosmos, plataformas flotantes móviles, mayor exigencia, nave estelar)
 * - Progresión de campaña: desbloqueo secuencial (Nivel 1 -> 2 -> 3) con persistencia en localStorage.
 * - Selector de niveles interactivo con candados para niveles bloqueados.
 * - Plataformas móviles donde Bity se desplaza solidariamente al estar encima.
 * - Banco de más de 240 preguntas pedagógicas con selección aleatoria y prevención de repetición inmediata.
 * - Adaptación de dificultad y contenidos por grado escolar (1.° a 5.° grado).
 * - Sistema de 3 vidas, cronómetro general de 3 minutos y temporizador matemático de 30 segundos.
 */

class BityPlatformerGame {
  constructor(options = {}) {
    this.container = options.container;
    this.grade = parseInt(options.grade) || 1;
    this.isGradeOne = this.grade === 1;
    this.onComplete = options.onComplete || (() => {});
    this.onBack = options.onBack || (() => {});
    this.onPlaySound = options.onPlaySound || (() => {});

    // Motor de preguntas pedagógicas con historial anti-repetición
    this.questionManager = window.BityQuestionManager
      ? new window.BityQuestionManager()
      : null;

    // Dimensiones lógicas del canvas
    this.viewWidth = 800;
    this.viewHeight = 450;
    this.cameraX = 0;

    // Estado de la campaña y persistencia de niveles desbloqueados
    this.storageKey = `lego_bity_plat_progress_g${this.grade}`;
    this.loadProgress();

    // Nivel actual (1, 2, 3 para campaña base; 4 Bosque y 5 Playa disponibles libremente)
    this.currentLevelIndex = options.initialLevel || 1;
    if (this.currentLevelIndex < 4 && this.currentLevelIndex > this.unlockedLevel) {
      this.currentLevelIndex = this.unlockedLevel;
    }

    // Estado del juego
    this.isStarted = false;
    this.isRunning = false;
    this.isPausedForModal = false;
    this.isGameOver = false;
    this.isVictory = false;

    // Vidas y tiempo global
    this.maxLives = 3;
    this.lives = 3;
    this.timeLimitSeconds = 180; // 3 minutos
    this.timeRemaining = 180;
    this.globalTimerInterval = null;

    // Temporizador de preguntas (30s matemática / 60s desafíos Bosque y Playa)
    this.mathTimerInterval = null;
    this.mathTimerDuration = 30;
    this.mathTimeRemaining = 30;
    this.activeQuestionResolved = false;

    // Sistema de audio y preferencia del usuario
    this.soundEnabled = (typeof localStorage !== 'undefined' && localStorage.getItem('lego_bity_plat_sound') === 'false') ? false : true;
    this.audioCtx = null;
    this.stormRainNode = null;
    this.stormRainGain = null;

    // Estado de despegue cinemático para la nave del Nivel 3
    this.isTakingOff = false;
    this.takeoffTimer = 0;
    this.shipOffsetY = 0;

    // Peligros, clima, decoración y animales ambientales
    this.hazards = [];
    this.puddles = [];
    this.sceneryProps = [];
    this.sceneryAnimals = [];
    this.weather = { isRaining: false, raindrops: [], lightningTimer: 0, lightningAlpha: 0, thunderTimer: 0 };
    this.checkpointZones = [];

    // Puntaje y preguntas respondidas en el nivel actual
    this.score = 0;
    this.questionsAnswered = {
      flower: false,
      mushroom: false,
      mushroom2: false,
      math: false
    };

    // Teclas / Controles
    this.keys = {
      left: false,
      right: false,
      jump: false
    };

    // Efectos y partículas
    this.particles = [];
    this.floatingTexts = [];

    // Cargar la configuración del nivel actual
    this.loadLevelConfig(this.currentLevelIndex);

    // Montar la estructura HTML
    this.mount();

    // Vincular eventos de teclado
    this.bindEvents();

    // Iniciar loop de animación en modo reposo
    this.lastFrameTime = performance.now();
    this.animationFrameId = requestAnimationFrame((t) => this.gameLoop(t));

    // Mostrar modal inicial de briefing o selector
    this.showBriefingModal();
  }

  // ========================================================
  // PERSISTENCIA DEL PROGRESO DE CAMPAÑA
  // ========================================================

  loadProgress() {
    try {
      const dataStr = localStorage.getItem(this.storageKey);
      if (dataStr) {
        const parsed = JSON.parse(dataStr);
        this.unlockedLevel = parsed.unlockedLevel || 1;
        this.completedLevels = Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [];
        return;
      }
    } catch (e) {
      console.warn('Error reading platformer progress:', e);
    }
    this.unlockedLevel = 1;
    this.completedLevels = [];
  }

  saveProgress() {
    try {
      const payload = {
        unlockedLevel: this.unlockedLevel,
        completedLevels: this.completedLevels,
        lastUpdated: Date.now()
      };
      localStorage.setItem(this.storageKey, JSON.stringify(payload));
    } catch (e) {
      console.warn('Error saving platformer progress:', e);
    }
  }

  unlockNextLevel() {
    if (!this.completedLevels.includes(this.currentLevelIndex)) {
      this.completedLevels.push(this.currentLevelIndex);
    }
    if (this.currentLevelIndex < 3) {
      this.unlockedLevel = Math.max(this.unlockedLevel, this.currentLevelIndex + 1);
    } else if (this.currentLevelIndex === 3) {
      this.unlockedLevel = 3;
    }
    this.saveProgress();
  }

  // ========================================================
  // CONFIGURACIÓN DE LOS CINCO NIVELES
  // ========================================================

  loadLevelConfig(levelNum) {
    this.currentLevelIndex = levelNum;
    this.isVictory = false;
    this.isGameOver = false;
    this.isPausedForModal = false;
    this.activeQuestionResolved = false;
    this.lives = this.maxLives;
    this.timeRemaining = this.timeLimitSeconds;
    this.score = 0;
    this.sceneryProps = [];
    this.sceneryAnimals = [];
    this.questionsAnswered = {
      flower: false,
      mushroom: false,
      mushroom2: false,
      math: false
    };

    // Modificador de velocidad según el grado escolar
    // 1.° grado más calmo (0.85); 5.° grado más ágil (1.35)
    const gradeSpeedScale = 0.75 + this.grade * 0.12;

    if (levelNum === 1) {
      // ----------------------------------------------------
      // NIVEL 1: EL VALLE DE LOS ROBOTS
      // ----------------------------------------------------
      this.levelName = this.isGradeOne ? 'EL VALLE DE LOS ROBOTS' : 'El valle de los robots';
      this.theme = 'valley';
      this.worldWidth = 2200;
      this.worldHeight = 450;
      this.timeLimitSeconds = 180;
      this.timeRemaining = 180;
      this.checkpointZones = [
        { x: 0, cp: { x: 60, y: 342 } },
        { x: 790, cp: { x: 810, y: 342 } },
        { x: 1610, cp: { x: 1630, y: 342 } }
      ];
      this.safeCheckpoint = { x: 60, y: 342 };
      this.hazards = [];
      this.puddles = [];
      this.weather = { isRaining: false, raindrops: [], lightningTimer: 0, lightningAlpha: 0, thunderTimer: 0 };

      // Segmentos de suelo (2 pozos sencillos: 130px y 140px)
      this.groundSegments = [
        { x: 0, y: 390, w: 660, h: 60 },
        { x: 790, y: 390, w: 680, h: 60 },
        { x: 1610, y: 390, w: 590, h: 60 }
      ];

      // Plataformas estáticas
      this.platforms = [
        { x: 220, y: 310, w: 130, h: 22, type: 'tech' },
        { x: 540, y: 290, w: 100, h: 22, type: 'tech' },
        { x: 380, y: 350, w: 40, h: 40, type: 'solid_brick' },
        { x: 860, y: 300, w: 140, h: 22, type: 'tech' },
        { x: 1140, y: 310, w: 100, h: 22, type: 'tech' },
        { x: 1280, y: 240, w: 130, h: 22, type: 'tech' }, // Plataforma de la batería
        { x: 1490, y: 310, w: 90, h: 22, type: 'tech' },  // Cruce sobre pozo 2
        { x: 1720, y: 300, w: 130, h: 22, type: 'tech' }
      ];

      // Bloque misterioso golpeable
      this.bumpBlocks = [
        { x: 440, y: 260, w: 42, h: 42, bumped: false, animOffsetY: 0, bumpTimer: 0 }
      ];

      // Coleccionables
      this.collectibles = [
        { id: 'c_flower', type: 'flower', cat: 'instrucciones', x: 260, y: 268, w: 36, h: 36, collected: false, icon: '🌸' },
        { id: 'c_mush', type: 'mushroom', cat: 'programacion', x: 1020, y: 348, w: 36, h: 36, collected: false, icon: '🍄' },
        { id: 'c_batt', type: 'battery', cat: 'matematica', x: 1330, y: 198, w: 36, h: 36, collected: false, icon: '🔋' }
      ];

      // Enemigos (1 terrestre lento, 1 dron predecible)
      this.enemies = [
        { type: 'ground', x: 880, y: 350, w: 38, h: 40, minX: 840, maxX: 1080, speed: 1.5 * gradeSpeedScale, dir: 1, facing: 'right' },
        { type: 'drone', x: 1680, baseY: 200, y: 200, w: 42, h: 32, minX: 1660, maxX: 1960, speed: 1.8 * gradeSpeedScale, dir: 1, angle: 0 }
      ];

      // Meta al final
      this.goal = { x: 2040, y: 250, w: 70, h: 140, type: 'beacon' };

    } else if (levelNum === 2) {
      // ----------------------------------------------------
      // NIVEL 2: LA FÁBRICA MECÁNICA
      // ----------------------------------------------------
      this.levelName = this.isGradeOne ? 'LA FÁBRICA MECÁNICA' : 'La fábrica mecánica';
      this.theme = 'factory';
      this.worldWidth = 2600;
      this.worldHeight = 450;
      this.timeLimitSeconds = 180;
      this.timeRemaining = 180;
      this.checkpointZones = [
        { x: 0, cp: { x: 60, y: 342 } },
        { x: 740, cp: { x: 760, y: 342 } },
        { x: 1400, cp: { x: 1420, y: 342 } },
        { x: 2060, cp: { x: 2080, y: 342 } }
      ];
      this.safeCheckpoint = { x: 60, y: 342 };
      this.hazards = [];
      this.puddles = [];
      this.weather = { isRaining: false, raindrops: [], lightningTimer: 0, lightningAlpha: 0, thunderTimer: 0 };

      // Suelo industrial con 3 pozos de magma/residuos
      this.groundSegments = [
        { x: 0, y: 390, w: 560, h: 60 },
        { x: 740, y: 390, w: 480, h: 60 },
        { x: 1400, y: 390, w: 480, h: 60 },
        { x: 2060, y: 390, w: 540, h: 60 }
      ];

      // Plataformas con PLATAFORMAS MÓVILES
      this.platforms = [
        // Plataformas estáticas
        { x: 200, y: 310, w: 120, h: 22, type: 'metal' },
        { x: 400, y: 250, w: 110, h: 22, type: 'metal' },
        { x: 800, y: 290, w: 130, h: 22, type: 'metal' },
        { x: 1020, y: 230, w: 120, h: 22, type: 'metal' },
        { x: 1460, y: 290, w: 130, h: 22, type: 'metal' },
        { x: 2120, y: 300, w: 130, h: 22, type: 'metal' },

        // PLATAFORMA MÓVIL 1 (horizontal sobre pozo 1: x 560 a 740)
        {
          x: 580, y: 310, w: 90, h: 22, type: 'metal',
          isMoving: true, axis: 'x', minX: 570, maxX: 720,
          speedX: 1.6 * gradeSpeedScale, dirX: 1, vx: 0, vy: 0
        },

        // PLATAFORMA MÓVIL 2 (horizontal sobre pozo 2: x 1220 a 1400)
        {
          x: 1230, y: 300, w: 90, h: 22, type: 'metal',
          isMoving: true, axis: 'x', minX: 1230, maxX: 1380,
          speedX: 1.8 * gradeSpeedScale, dirX: 1, vx: 0, vy: 0
        },

        // PLATAFORMA MÓVIL 3 (ascensor vertical industrial)
        {
          x: 1720, y: 310, w: 85, h: 22, type: 'metal',
          isMoving: true, axis: 'y', minY: 180, maxY: 320,
          speedY: 1.5 * gradeSpeedScale, dirY: -1, vx: 0, vy: 0
        }
      ];

      // Bloques misteriosos interactivos
      this.bumpBlocks = [
        { x: 420, y: 190, w: 42, h: 42, bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 1540, y: 230, w: 42, h: 42, bumped: false, animOffsetY: 0, bumpTimer: 0 }
      ];

      // Coleccionables (4 preguntas: Flor, Hongo, Chip de Algoritmo, Batería matemática)
      this.collectibles = [
        { id: 'c_flower', type: 'flower', cat: 'instrucciones', x: 240, y: 268, w: 36, h: 36, collected: false, icon: '🌸' },
        { id: 'c_mush1', type: 'mushroom', cat: 'programacion', x: 860, y: 248, w: 36, h: 36, collected: false, icon: '🍄' },
        { id: 'c_mush2', type: 'algo_chip', cat: 'algoritmos', x: 1480, y: 248, w: 36, h: 36, collected: false, icon: '🧩' },
        { id: 'c_batt', type: 'battery', cat: 'matematica', x: 1745, y: 140, w: 36, h: 36, collected: false, icon: '🔋' }
      ];

      // Enemigos (2 terrestres, 2 drones)
      this.enemies = [
        { type: 'ground', x: 840, y: 350, w: 38, h: 40, minX: 760, maxX: 1040, speed: 1.8 * gradeSpeedScale, dir: 1, facing: 'right' },
        { type: 'ground', x: 1440, y: 350, w: 38, h: 40, minX: 1410, maxX: 1680, speed: 2.1 * gradeSpeedScale, dir: 1, facing: 'right' },
        { type: 'drone', x: 1040, baseY: 180, y: 180, w: 42, h: 32, minX: 980, maxX: 1200, speed: 2.0 * gradeSpeedScale, dir: 1, angle: 0 },
        { type: 'drone', x: 2140, baseY: 210, y: 210, w: 42, h: 32, minX: 2080, maxX: 2380, speed: 2.4 * gradeSpeedScale, dir: 1, angle: 1.5 }
      ];

      // Meta: Compuerta de extracción de la fábrica
      this.goal = { x: 2440, y: 250, w: 70, h: 140, type: 'airlock' };

    } else if (levelNum === 3) {
      // ----------------------------------------------------
      // NIVEL 3: EL PLANETA DE BITY (DESAFÍO CUMBRE - 5 ZONAS)
      // ----------------------------------------------------
      this.levelName = this.isGradeOne ? 'EL PLANETA DE BITY (TORMENTA CÓSMICA)' : 'El planeta de Bity: Tormenta Cósmica';
      this.theme = 'alien_planet';
      this.worldWidth = 4400; // 69.2% más extenso que Nivel 2 (2600px)
      this.worldHeight = 450;
      this.timeLimitSeconds = 240; // 4 minutos para explorar las 5 zonas
      this.timeRemaining = 240;

      // Zonas de checkpoint seguro sobre suelo firme (uno por cada zona de juego)
      this.checkpointZones = [
        { x: 0, cp: { x: 60, y: 342 } },       // Zona 1: Bosque bajo la lluvia
        { x: 900, cp: { x: 920, y: 342 } },    // Zona 2: El puente inundado
        { x: 1800, cp: { x: 1840, y: 342 } },  // Zona 3: La fábrica eléctrica
        { x: 2750, cp: { x: 2780, y: 342 } },  // Zona 4: La montaña de las tormentas
        { x: 3700, cp: { x: 3740, y: 342 } }   // Zona 5: La meta final
      ];
      this.safeCheckpoint = { x: 60, y: 342 };

      // Segmentos de suelo a lo largo de las 5 zonas continuas
      this.groundSegments = [
        // Zona 1: El bosque bajo la lluvia (0 a 900)
        { x: 0, y: 390, w: 900, h: 60 },
        // Zona 2: El puente inundado (900 a 1800, con pozo inundado 1050 a 1320)
        { x: 900, y: 390, w: 150, h: 60 },
        { x: 1320, y: 390, w: 480, h: 60 },
        // Zona 3: La fábrica eléctrica (1800 a 2750, con pozo 2180 a 2320)
        { x: 1800, y: 390, w: 380, h: 60 },
        { x: 2320, y: 390, w: 430, h: 60 },
        // Zona 4: La montaña de las tormentas (2750 a 3700, con pozo 3060 a 3220)
        { x: 2750, y: 390, w: 310, h: 60 },
        { x: 3220, y: 390, w: 480, h: 60 },
        // Zona 5: La meta final (3700 a 4400)
        { x: 3700, y: 390, w: 700, h: 60 }
      ];

      // Charcos con agua reflectante y ondas en el suelo
      this.puddles = [
        { x: 340, y: 388, w: 75, h: 8 },
        { x: 700, y: 388, w: 85, h: 8 },
        { x: 960, y: 388, w: 65, h: 8 },
        { x: 1480, y: 388, w: 100, h: 8 },
        { x: 3860, y: 388, w: 90, h: 8 }
      ];

      // Plataformas estáticas y móviles distribuidas en las 5 zonas
      this.platforms = [
        // Zona 1: Bosque bajo la lluvia (x: 0 a 900)
        { x: 180, y: 310, w: 120, h: 22, type: 'crystal' },
        { x: 400, y: 250, w: 110, h: 22, type: 'crystal' },
        { x: 640, y: 290, w: 120, h: 22, type: 'crystal' },

        // Zona 2: El puente inundado (x: 900 a 1800)
        { x: 1060, y: 320, w: 70, h: 22, type: 'crystal' },
        // Plataforma móvil horizontal sobre el puente inundado
        {
          x: 1150, y: 290, w: 85, h: 22, type: 'crystal',
          isMoving: true, axis: 'x', minX: 1140, maxX: 1260,
          speedX: 1.6 * gradeSpeedScale, dirX: 1, vx: 0, vy: 0
        },
        { x: 1380, y: 290, w: 120, h: 22, type: 'crystal' },
        { x: 1560, y: 230, w: 110, h: 22, type: 'crystal' },

        // Zona 3: La fábrica eléctrica (x: 1800 a 2750)
        // Plataforma móvil horizontal
        {
          x: 1940, y: 290, w: 90, h: 22, type: 'crystal',
          isMoving: true, axis: 'x', minX: 1920, maxX: 2100,
          speedX: 1.8 * gradeSpeedScale, dirX: 1, vx: 0, vy: 0
        },
        // Ascensor vertical sobre el foso de la fábrica
        {
          x: 2220, y: 300, w: 85, h: 22, type: 'crystal',
          isMoving: true, axis: 'y', minY: 180, maxY: 320,
          speedY: 1.7 * gradeSpeedScale, dirY: -1, vx: 0, vy: 0
        },
        { x: 2380, y: 240, w: 130, h: 22, type: 'crystal' },
        { x: 2580, y: 280, w: 120, h: 22, type: 'crystal' },

        // Zona 4: La montaña de las tormentas (x: 2750 a 3700)
        { x: 2840, y: 310, w: 110, h: 22, type: 'crystal' },
        { x: 2980, y: 240, w: 100, h: 22, type: 'crystal' },
        // Plataforma móvil horizontal sobre el abismo de montaña
        {
          x: 3080, y: 270, w: 85, h: 22, type: 'crystal',
          isMoving: true, axis: 'x', minX: 3070, maxX: 3200,
          speedX: 2.0 * gradeSpeedScale, dirX: 1, vx: 0, vy: 0
        },
        // Ascensor vertical hacia la cumbre
        {
          x: 3320, y: 280, w: 85, h: 22, type: 'crystal',
          isMoving: true, axis: 'y', minY: 160, maxY: 300,
          speedY: 1.8 * gradeSpeedScale, dirY: -1, vx: 0, vy: 0
        },
        { x: 3460, y: 180, w: 130, h: 22, type: 'crystal' }, // Cumbre donde se ubica la batería matemática
        { x: 3620, y: 270, w: 100, h: 22, type: 'crystal' },

        // Zona 5: La meta final (x: 3700 a 4400)
        { x: 3900, y: 300, w: 110, h: 22, type: 'crystal' }
      ];

      // Bloques misteriosos interactivos
      this.bumpBlocks = [
        { x: 420, y: 180, w: 42, h: 42, bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 1580, y: 160, w: 42, h: 42, bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 3000, y: 170, w: 42, h: 42, bumped: false, animOffsetY: 0, bumpTimer: 0 }
      ];

      // Campos eléctricos de peligro (ciclo: inactivo -> advertencia -> activo)
      this.hazards = [
        {
          id: 'gate_1',
          name: 'Campo Eléctrico 1',
          x: 2120, y: 310, w: 26, h: 80,
          cycleTime: 5.0, timer: 0.0, state: 'inactive'
        },
        {
          id: 'gate_2',
          name: 'Campo Eléctrico 2',
          x: 2520, y: 310, w: 26, h: 80,
          cycleTime: 5.0, timer: 2.5, state: 'active'
        },
        {
          id: 'gate_3',
          name: 'Campo Eléctrico 3',
          x: 3260, y: 310, w: 26, h: 80,
          cycleTime: 5.0, timer: 1.2, state: 'inactive'
        }
      ];

      // Coleccionables pedagógicos (4 preguntas diferenciadas)
      this.collectibles = [
        { id: 'c_flower', type: 'flower', cat: 'instrucciones', x: 220, y: 268, w: 36, h: 36, collected: false, icon: '🌸' },
        { id: 'c_mush1', type: 'mushroom', cat: 'programacion', x: 1420, y: 248, w: 36, h: 36, collected: false, icon: '🍄' },
        { id: 'c_mush2', type: 'algo_chip', cat: 'algoritmos', x: 2420, y: 198, w: 36, h: 36, collected: false, icon: '🧩' },
        { id: 'c_batt', type: 'battery', cat: 'matematica', x: 3500, y: 138, w: 36, h: 36, collected: false, icon: '🔋' }
      ];

      // Enemigos extraterrestres (4 terrestres + 3 drones)
      this.enemies = [
        // Zona 1: Robot terrestre calmo
        { type: 'ground', x: 620, y: 350, w: 38, h: 40, minX: 520, maxX: 820, speed: 1.8 * gradeSpeedScale, dir: 1, facing: 'right' },
        // Zona 2: Dron sobre puente + Robot terrestre
        { type: 'drone', x: 1120, baseY: 170, y: 170, w: 42, h: 32, minX: 1060, maxX: 1280, speed: 2.0 * gradeSpeedScale, dir: 1, angle: 0 },
        { type: 'ground', x: 1480, y: 350, w: 38, h: 40, minX: 1360, maxX: 1700, speed: 2.1 * gradeSpeedScale, dir: 1, facing: 'right' },
        // Zona 3: Dron con cono de escáner + Robot terrestre
        { type: 'drone', x: 2000, baseY: 180, y: 180, w: 42, h: 32, minX: 1920, maxX: 2160, speed: 2.2 * gradeSpeedScale, dir: 1, angle: 1.2 },
        { type: 'ground', x: 2420, y: 350, w: 38, h: 40, minX: 2360, maxX: 2660, speed: 2.3 * gradeSpeedScale, dir: 1, facing: 'right' },
        // Zona 4: Dron veloz de tormenta + Robot terrestre
        { type: 'drone', x: 3240, baseY: 160, y: 160, w: 42, h: 32, minX: 3160, maxX: 3400, speed: 2.6 * gradeSpeedScale, dir: 1, angle: 2.4 },
        { type: 'ground', x: 3360, y: 350, w: 38, h: 40, minX: 3280, maxX: 3640, speed: 2.4 * gradeSpeedScale, dir: 1, facing: 'right' }
      ];

      // Meta: Cohete intergaláctico reparado de Bity (en Zona 5, con despegue especial)
      this.goal = { x: 4200, y: 230, w: 90, h: 160, type: 'spaceship_storm' };

      // Clima de tormenta continua (100 gotas recicladas y relámpagos distantes)
      this.weather = {
        isRaining: true,
        raindrops: [],
        lightningTimer: 4.0,
        lightningAlpha: 0,
        thunderTimer: 0
      };
      for (let i = 0; i < 100; i++) {
        this.weather.raindrops.push({
          x: Math.random() * (this.worldWidth + 200) - 100,
          y: Math.random() * this.viewHeight,
          len: Math.random() * 12 + 10,
          speedY: Math.random() * 4 + 11,
          speedX: -1.5,
          alpha: Math.random() * 0.4 + 0.35
        });
      }
    } else if (levelNum === 4) {
      // ----------------------------------------------------
      // NIVEL 4: EL BOSQUE MISTERIOSO (REPETICIONES)
      // ----------------------------------------------------
      this.levelName = this.isGradeOne ? 'EL BOSQUE MISTERIOSO' : 'El Bosque Misterioso';
      this.theme = 'forest';
      this.worldWidth = 3200;
      this.worldHeight = 450;
      this.timeLimitSeconds = 240;
      this.timeRemaining = 240;

      this.checkpointZones = [
        { x: 0, cp: { x: 60, y: 342 } },
        { x: 800, cp: { x: 840, y: 342 } },
        { x: 1620, cp: { x: 1660, y: 342 } },
        { x: 2450, cp: { x: 2490, y: 342 } }
      ];
      this.safeCheckpoint = { x: 60, y: 342 };
      this.hazards = [];
      this.puddles = [];
      this.weather = { isRaining: false, raindrops: [], lightningTimer: 0, lightningAlpha: 0, thunderTimer: 0 };

      this.groundSegments = [
        { x: 0, y: 390, w: 700, h: 60 },
        { x: 790, y: 390, w: 730, h: 60 },
        { x: 1620, y: 390, w: 740, h: 60 },
        { x: 2460, y: 390, w: 740, h: 60 }
      ];

      this.platforms = [
        // Zona 1: Primeros troncos, piedra y hongo inicial
        { x: 230, y: 356, w: 42, h: 34, type: 'solid_brick', subtype: 'log' },
        { x: 350, y: 300, w: 120, h: 20, type: 'branch' },
        { x: 500, y: 270, w: 110, h: 20, type: 'branch' },
        { x: 710, y: 315, w: 75, h: 18, type: 'branch' },

        // Zona 2: Sendero elevado y plataformas móviles entre copas
        { x: 980, y: 354, w: 40, h: 36, type: 'solid_brick', subtype: 'stone' },
        { x: 1120, y: 295, w: 115, h: 20, type: 'branch' },
        { x: 1270, y: 240, w: 120, h: 20, type: 'branch' },
        { x: 1525, y: 310, w: 90, h: 18, isMoving: true, axis: 'x', minX: 1490, maxX: 1585, speedX: 1.3 * gradeSpeedScale, dirX: 1, vx: 0, vy: 0 },

        // Zona 3: Claro profundo del bosque con troncos y puente colgante
        { x: 1790, y: 352, w: 44, h: 38, type: 'solid_brick', subtype: 'log' },
        { x: 1900, y: 290, w: 110, h: 20, type: 'branch' },
        { x: 2045, y: 225, w: 115, h: 20, type: 'branch' },
        { x: 2220, y: 275, w: 100, h: 18, isMoving: true, axis: 'y', minY: 220, maxY: 325, speedY: 1.25 * gradeSpeedScale, dirY: 1, vx: 0, vy: 0 },
        { x: 2375, y: 310, w: 75, h: 18, type: 'branch' },

        // Zona 4: Último tramo hacia el portal del bosque
        { x: 2640, y: 354, w: 42, h: 36, type: 'solid_brick', subtype: 'stone' },
        { x: 2780, y: 260, w: 130, h: 20, type: 'branch' },
        { x: 2945, y: 305, w: 95, h: 18, type: 'branch' }
      ];

      this.bumpBlocks = [
        { x: 390, y: 215, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 1160, y: 210, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 1940, y: 205, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 2820, y: 175, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 }
      ];

      // Hongos especiales distribuidos en las 4 zonas (60s de tiempo cada uno)
      this.collectibles = [
        { id: 'c_flower', x: 535, y: 230, w: 34, h: 34, type: 'forest_mushroom', variant: 'crimson', icon: '🍄', cat: 'repeticiones_bosque', difficulty: 'facil', timedSeconds: 60, collected: false },
        { id: 'c_mush1', x: 1310, y: 200, w: 34, h: 34, type: 'forest_mushroom', variant: 'amber', icon: '🍄', cat: 'repeticiones_bosque', difficulty: 'medio', timedSeconds: 60, collected: false },
        { id: 'c_mush2', x: 2085, y: 185, w: 34, h: 34, type: 'forest_mushroom', variant: 'violet', icon: '🍄', cat: 'repeticiones_bosque', difficulty: 'medio', timedSeconds: 60, collected: false },
        { id: 'c_batt', x: 2830, y: 220, w: 34, h: 34, type: 'forest_mushroom', variant: 'golden', icon: '🍄', cat: 'repeticiones_bosque', difficulty: 'avanzado', timedSeconds: 60, collected: false }
      ];

      // Animales con colisión real: lobos/perros que caminan, se detienen y cambian dirección + murciélagos con alas animadas
      this.enemies = [
        { type: 'wolf', x: 340, y: 356, w: 46, h: 34, minX: 310, maxX: 630, speed: 1.45 * gradeSpeedScale, dir: 1, facing: 'right', pauseTimer: 0, pauseDuration: 0.75, stepPhase: 0 },
        { type: 'wolf', x: 1080, y: 356, w: 46, h: 34, minX: 1050, maxX: 1450, speed: 1.65 * gradeSpeedScale, dir: -1, facing: 'left', pauseTimer: 0, pauseDuration: 0.7, stepPhase: 1.2 },
        { type: 'wolf', x: 1890, y: 356, w: 46, h: 34, minX: 1860, maxX: 2290, speed: 1.75 * gradeSpeedScale, dir: 1, facing: 'right', pauseTimer: 0, pauseDuration: 0.65, stepPhase: 2.1 },
        { type: 'wolf', x: 2720, y: 356, w: 46, h: 34, minX: 2700, maxX: 2990, speed: 1.85 * gradeSpeedScale, dir: -1, facing: 'left', pauseTimer: 0, pauseDuration: 0.6, stepPhase: 0.5 },
        { type: 'bat', x: 1180, baseY: 165, y: 165, w: 42, h: 28, minX: 1050, maxX: 1420, speed: 1.85 * gradeSpeedScale, dir: 1, facing: 'right', angle: 0.2, wingPhase: 0 },
        { type: 'bat', x: 2250, baseY: 170, y: 170, w: 42, h: 28, minX: 1960, maxX: 2380, speed: 2.05 * gradeSpeedScale, dir: -1, facing: 'left', angle: 1.4, wingPhase: 1.1 }
      ];

      // Palomas voladoras ambientales en lo alto del bosque
      this.sceneryAnimals = [
        { type: 'dove', x: 180, y: 82, baseY: 82, w: 34, h: 22, minX: 80, maxX: 980, speed: 1.35, dir: 1, wingPhase: 0.2 },
        { type: 'dove', x: 1420, y: 68, baseY: 68, w: 34, h: 22, minX: 1050, maxX: 2250, speed: 1.5, dir: -1, wingPhase: 1.8 },
        { type: 'dove', x: 2520, y: 78, baseY: 78, w: 34, h: 22, minX: 2150, maxX: 3120, speed: 1.4, dir: 1, wingPhase: 0.9 }
      ];

      // Elementos escénicos en múltiples planos del bosque
      this.sceneryProps = [
        { kind: 'tree', x: 120, y: 390, scale: 1.15, shade: 'emerald' },
        { kind: 'bush', x: 175, y: 390, scale: 1.0 },
        { kind: 'flower', x: 295, y: 390, color: '#f472b6' },
        { kind: 'deco_mushroom', x: 470, y: 390 },
        { kind: 'tree', x: 615, y: 390, scale: 0.95, shade: 'pine' },
        { kind: 'stone', x: 665, y: 390, scale: 1.0 },
        { kind: 'tree', x: 860, y: 390, scale: 1.25, shade: 'oak' },
        { kind: 'bush', x: 930, y: 390, scale: 1.1 },
        { kind: 'flower', x: 1040, y: 390, color: '#facc15' },
        { kind: 'trunk', x: 1210, y: 390 },
        { kind: 'tree', x: 1410, y: 390, scale: 1.05, shade: 'pine' },
        { kind: 'deco_mushroom', x: 1485, y: 390 },
        { kind: 'tree', x: 1695, y: 390, scale: 1.2, shade: 'emerald' },
        { kind: 'bush', x: 1750, y: 390, scale: 0.95 },
        { kind: 'flower', x: 1965, y: 390, color: '#38bdf8' },
        { kind: 'stone', x: 2155, y: 390, scale: 1.15 },
        { kind: 'tree', x: 2300, y: 390, scale: 1.0, shade: 'oak' },
        { kind: 'tree', x: 2545, y: 390, scale: 1.3, shade: 'pine' },
        { kind: 'trunk', x: 2605, y: 390 },
        { kind: 'flower', x: 2775, y: 390, color: '#f472b6' },
        { kind: 'bush', x: 2915, y: 390, scale: 1.05 },
        { kind: 'deco_mushroom', x: 3005, y: 390 }
      ];

      this.goal = { x: 3070, y: 250, w: 76, h: 140, type: 'forest_arch' };

    } else {
      // ----------------------------------------------------
      // NIVEL 5: AVENTURA EN LA PLAYA (REPETICIONES)
      // ----------------------------------------------------
      this.levelName = this.isGradeOne ? 'AVENTURA EN LA PLAYA' : 'Aventura en la Playa';
      this.theme = 'beach';
      this.worldWidth = 3400;
      this.worldHeight = 450;
      this.timeLimitSeconds = 240;
      this.timeRemaining = 240;

      this.checkpointZones = [
        { x: 0, cp: { x: 60, y: 342 } },
        { x: 840, cp: { x: 880, y: 342 } },
        { x: 1720, cp: { x: 1760, y: 342 } },
        { x: 2580, cp: { x: 2620, y: 342 } }
      ];
      this.safeCheckpoint = { x: 60, y: 342 };
      this.hazards = [];
      this.puddles = [];
      this.weather = { isRaining: false, raindrops: [], lightningTimer: 0, lightningAlpha: 0, thunderTimer: 0 };

      this.groundSegments = [
        { x: 0, y: 390, w: 720, h: 60 },
        { x: 840, y: 390, w: 760, h: 60 },
        { x: 1720, y: 390, w: 740, h: 60 },
        { x: 2580, y: 390, w: 820, h: 60 }
      ];

      this.platforms = [
        // Zona 1: Pasarelas playeras, roca costera y estrella de mar especial
        { x: 250, y: 356, w: 44, h: 34, type: 'solid_brick', subtype: 'beach_rock' },
        { x: 385, y: 300, w: 110, h: 18, type: 'wood_dock' },
        { x: 515, y: 265, w: 110, h: 18, type: 'wood_dock' },
        { x: 735, y: 318, w: 88, h: 18, isMoving: true, axis: 'x', minX: 715, maxX: 795, speedX: 1.25 * gradeSpeedScale, dirX: 1, vx: 0, vy: 0 },

        // Zona 2: Muelle alto y roca señalizada
        { x: 1015, y: 354, w: 42, h: 36, type: 'solid_brick', subtype: 'beach_rock' },
        { x: 1135, y: 295, w: 115, h: 18, type: 'wood_dock' },
        { x: 1280, y: 235, w: 115, h: 18, type: 'wood_dock' },
        { x: 1615, y: 315, w: 90, h: 18, isMoving: true, axis: 'x', minX: 1595, maxX: 1685, speedX: 1.45 * gradeSpeedScale, dirX: -1, vx: 0, vy: 0 },

        // Zona 3: Bahía tropical con balsa elevadora y objeto enterrado
        { x: 1890, y: 352, w: 44, h: 38, type: 'solid_brick', subtype: 'beach_rock' },
        { x: 2010, y: 288, w: 105, h: 18, type: 'wood_dock' },
        { x: 2170, y: 230, w: 110, h: 18, isMoving: true, axis: 'y', minY: 220, maxY: 325, speedY: 1.3 * gradeSpeedScale, dirY: 1, vx: 0, vy: 0 },
        { x: 2475, y: 312, w: 88, h: 18, type: 'wood_dock' },

        // Zona 4: Arena final y caracola hacia el faro
        { x: 2770, y: 354, w: 42, h: 36, type: 'solid_brick', subtype: 'beach_rock' },
        { x: 2885, y: 255, w: 120, h: 18, type: 'wood_dock' },
        { x: 3045, y: 300, w: 100, h: 18, type: 'wood_dock' }
      ];

      this.bumpBlocks = [
        { x: 420, y: 215, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 1175, y: 210, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 2045, y: 200, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 },
        { x: 2925, y: 170, w: 38, h: 38, reward: 'coin', bumped: false, animOffsetY: 0, bumpTimer: 0 }
      ];

      // Elementos especiales de playa con preguntas de REPETICIONES (60s cada una)
      this.collectibles = [
        { id: 'c_flower', x: 555, y: 225, w: 34, h: 34, type: 'beach_star', icon: '🌟', cat: 'repeticiones_playa', difficulty: 'facil', timedSeconds: 60, collected: false },
        { id: 'c_mush1', x: 1320, y: 195, w: 34, h: 34, type: 'beach_rock', icon: '🪨', cat: 'repeticiones_playa', difficulty: 'medio', timedSeconds: 60, collected: false },
        { id: 'c_mush2', x: 2145, y: 342, w: 36, h: 34, type: 'beach_treasure', icon: '🧭', cat: 'repeticiones_playa', difficulty: 'medio', timedSeconds: 60, collected: false },
        { id: 'c_batt', x: 2930, y: 215, w: 34, h: 34, type: 'beach_shell', icon: '🐚', cat: 'repeticiones_playa', difficulty: 'avanzado', timedSeconds: 60, collected: false }
      ];

      // Animales con colisión real: cangrejos, tortugas en arena y gaviotas en vuelo rasante
      this.enemies = [
        { type: 'crab', x: 390, y: 360, w: 40, h: 30, minX: 350, maxX: 660, speed: 1.7 * gradeSpeedScale, dir: 1, facing: 'right', clawPhase: 0 },
        { type: 'turtle', x: 1120, y: 358, w: 46, h: 32, minX: 1085, maxX: 1520, speed: 1.15 * gradeSpeedScale, dir: -1, facing: 'left', stepPhase: 0 },
        { type: 'crab', x: 1980, y: 360, w: 40, h: 30, minX: 1950, maxX: 2380, speed: 1.95 * gradeSpeedScale, dir: 1, facing: 'right', clawPhase: 1.4 },
        { type: 'turtle', x: 2860, y: 358, w: 46, h: 32, minX: 2840, maxX: 3170, speed: 1.3 * gradeSpeedScale, dir: -1, facing: 'left', stepPhase: 0.8 },
        { type: 'seagull', x: 1240, baseY: 165, y: 165, w: 42, h: 28, minX: 1080, maxX: 1470, speed: 2.0 * gradeSpeedScale, dir: 1, facing: 'right', angle: 0.4, wingPhase: 0 },
        { type: 'seagull', x: 2300, baseY: 175, y: 175, w: 42, h: 28, minX: 2040, maxX: 2450, speed: 2.15 * gradeSpeedScale, dir: -1, facing: 'left', angle: 1.1, wingPhase: 1.2 }
      ];

      // Peces saltando/nadando en el mar y gaviotas lejanas decorativas
      this.sceneryAnimals = [
        { type: 'fish', x: 755, y: 416, baseY: 416, minX: 735, maxX: 815, speed: 0.75, dir: 1, color: '#f97316', jumpPhase: 0.2 },
        { type: 'fish', x: 1645, y: 418, baseY: 418, minX: 1615, maxX: 1705, speed: 0.85, dir: -1, color: '#ec4899', jumpPhase: 1.7 },
        { type: 'fish', x: 2510, y: 416, baseY: 416, minX: 2475, maxX: 2565, speed: 0.8, dir: 1, color: '#facc15', jumpPhase: 2.8 },
        { type: 'seagull_bg', x: 260, y: 74, baseY: 74, minX: 120, maxX: 1100, speed: 1.25, dir: 1, wingPhase: 0.5 },
        { type: 'seagull_bg', x: 1850, y: 65, baseY: 65, minX: 1350, maxX: 2600, speed: 1.35, dir: -1, wingPhase: 2.0 }
      ];

      // Props de playa: palmeras mecidas por el viento, sombrillas, castillos, caracoles, rocas y estrellas
      this.sceneryProps = [
        { kind: 'palm', x: 135, y: 390, scale: 1.1, phase: 0 },
        { kind: 'umbrella', x: 205, y: 390, color: '#ef4444' },
        { kind: 'seashell', x: 325, y: 390 },
        { kind: 'sandcastle', x: 615, y: 390 },
        { kind: 'palm', x: 920, y: 390, scale: 1.2, phase: 1.2 },
        { kind: 'starfish_deco', x: 975, y: 390 },
        { kind: 'umbrella', x: 1475, y: 390, color: '#3b82f6' },
        { kind: 'beach_stone', x: 1545, y: 390 },
        { kind: 'palm', x: 1810, y: 390, scale: 1.05, phase: 2.1 },
        { kind: 'sandcastle', x: 2295, y: 390 },
        { kind: 'seashell', x: 2395, y: 390 },
        { kind: 'umbrella', x: 2685, y: 390, color: '#eab308' },
        { kind: 'palm', x: 3115, y: 390, scale: 1.25, phase: 0.7 },
        { kind: 'starfish_deco', x: 3175, y: 390 }
      ];

      this.goal = { x: 3245, y: 245, w: 74, h: 145, type: 'beach_lighthouse' };
    }

    // Inicializar jugador Bity
    this.initPlayer();
  }

  initPlayer() {
    this.player = {
      x: 60,
      y: 342,
      w: 34,
      h: 46,
      vx: 0,
      vy: 0,
      speed: 4.2,
      jumpForce: -11.5,
      gravity: 0.55,
      grounded: false,
      ridingPlatform: null,
      facing: 'right',
      invulnerable: 0,
      walkFrame: 0
    };
  }

  // ========================================================
  // MONTAJE DEL DOM Y CONTROLES
  // ========================================================

  mount() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div class="bity-platformer-wrapper">
        <!-- HUD Superior con indicador de los 3 niveles -->
        <div class="bity-plat-hud">
          <div class="plat-hud-left">
            <button type="button" class="btn-plat-back" id="btn-plat-exit">
              <span>⬅️</span> ${this.isGradeOne ? 'VOLVER' : 'Volver'}
            </button>
            <button type="button" class="btn-plat-levels-nav" id="btn-plat-levels-modal">
              <span>🗺️</span> ${this.isGradeOne ? 'NIVELES' : 'Niveles'}
            </button>
            <button type="button" class="btn-plat-sound-toggle" id="btn-plat-sound-toggle" title="${this.soundEnabled ? 'Silenciar audio' : 'Activar audio'}">
              ${this.soundEnabled ? '🔊' : '🔇'}
            </button>
            <div class="plat-hud-lives" id="plat-hud-lives-box" title="Vidas de Bity">
              <span class="plat-hud-label">${this.isGradeOne ? 'VIDAS:' : 'Vidas:'}</span>
              <span class="plat-hud-hearts" id="plat-hearts-display">❤️❤️❤️</span>
            </div>
          </div>

          <div class="plat-hud-center">
            <div class="plat-level-indicator-badge">
              <span class="plat-level-name-label" id="plat-hud-level-name">${this.levelName}</span>
              <div class="plat-level-steps-track" id="plat-level-steps-track">
                <span class="step-dot ${this.currentLevelIndex === 1 ? 'active' : (this.completedLevels.includes(1) ? 'done' : '')}">1</span>
                <span class="step-dot ${this.currentLevelIndex === 2 ? 'active' : (this.completedLevels.includes(2) ? 'done' : (this.unlockedLevel >= 2 ? 'unlocked' : 'locked'))}">2</span>
                <span class="step-dot ${this.currentLevelIndex === 3 ? 'active' : (this.completedLevels.includes(3) ? 'done' : (this.unlockedLevel >= 3 ? 'unlocked' : 'locked'))}">3</span>
                <span class="step-dot ${this.currentLevelIndex === 4 ? 'active' : (this.completedLevels.includes(4) ? 'done' : 'unlocked')}" title="El Bosque Misterioso">4</span>
                <span class="step-dot ${this.currentLevelIndex === 5 ? 'active' : (this.completedLevels.includes(5) ? 'done' : 'unlocked')}" title="Aventura en la Playa">5</span>
              </div>
            </div>
            <div class="plat-hud-timer-box" id="plat-timer-container">
              <span class="plat-timer-icon">⏱️</span>
              <span class="plat-hud-timer-digits" id="plat-timer-digits">03:00</span>
            </div>
          </div>

          <div class="plat-hud-right">
            <div class="plat-hud-score">
              <span class="plat-score-icon">⭐</span>
              <span id="plat-score-val">${this.score}</span>
            </div>
            <div class="plat-hud-status-icons" id="plat-collectibles-status">
              <span id="badge-obj-flower" class="plat-badge-pending" title="Desafío 1">${this.currentLevelIndex === 4 ? '🍄' : (this.currentLevelIndex === 5 ? '🌟' : '🌸')}</span>
              <span id="badge-obj-mushroom" class="plat-badge-pending" title="Desafío 2">${this.currentLevelIndex === 5 ? '🪨' : '🍄'}</span>
              <span id="badge-obj-algo" class="plat-badge-pending" title="Desafío 3" style="${this.currentLevelIndex >= 2 ? '' : 'display:none;'}">${this.currentLevelIndex === 4 ? '🍄' : (this.currentLevelIndex === 5 ? '🧭' : '🧩')}</span>
              <span id="badge-obj-battery" class="plat-badge-pending" title="Desafío 4">${this.currentLevelIndex === 4 ? '🍄' : (this.currentLevelIndex === 5 ? '🐚' : '🔋')}</span>
            </div>
          </div>
        </div>

        <!-- Contenedor del Canvas -->
        <div class="bity-plat-canvas-container" id="plat-canvas-wrapper">
          <canvas id="bity-plat-canvas" width="800" height="450"></canvas>

          <!-- Modales superpuestos -->
          <div id="plat-modal-overlay" class="plat-modal-overlay" style="display: flex;">
            <div id="plat-modal-content" class="plat-modal-card">
              <!-- Contenido inyectado dinámicamente -->
            </div>
          </div>

          <!-- Controles táctiles para celulares y tablets -->
          <div class="plat-touch-controls" id="plat-touch-controls">
            <div class="plat-touch-left-group">
              <button type="button" class="plat-touch-btn" id="touch-btn-left" aria-label="Mover a la izquierda">
                ◀
              </button>
              <button type="button" class="plat-touch-btn" id="touch-btn-right" aria-label="Mover a la derecha">
                ▶
              </button>
            </div>
            <div class="plat-touch-right-group">
              <button type="button" class="plat-touch-btn plat-touch-btn-jump" id="touch-btn-jump" aria-label="Saltar">
                ⬆ ${this.isGradeOne ? 'SALTAR' : 'Saltar'}
              </button>
            </div>
          </div>
        </div>

        <!-- Barra inferior de ayuda de controles -->
        <div class="plat-controls-legend">
          <span>⌨️ <strong>${this.isGradeOne ? 'CONTROLES:' : 'Controles:'}</strong> ⬅️ / ➡️ o [A] / [D] para caminar · Espacio o ⬆️ o [W] para saltar</span>
        </div>
      </div>
    `;

    this.canvas = document.getElementById('bity-plat-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.modalOverlay = document.getElementById('plat-modal-overlay');
    this.modalContent = document.getElementById('plat-modal-content');

    // Botón volver
    const btnExit = document.getElementById('btn-plat-exit');
    if (btnExit) {
      btnExit.onclick = () => {
        this.destroy();
        this.onBack();
      };
    }

    // Botón selector de niveles
    const btnLevels = document.getElementById('btn-plat-levels-modal');
    if (btnLevels) {
      btnLevels.onclick = () => {
        this.showLevelSelectModal();
      };
    }

    // Botón activar / silenciar audio
    const btnSound = document.getElementById('btn-plat-sound-toggle');
    if (btnSound) {
      btnSound.onclick = () => {
        this.toggleSound();
      };
    }

    // Vincular controles táctiles
    this.bindTouchControls();
  }

  bindTouchControls() {
    const bindTouch = (btn, onPress, onRelease) => {
      if (!btn || typeof btn.addEventListener !== 'function') return;
      const start = (e) => {
        e.preventDefault();
        onPress();
      };
      const end = (e) => {
        e.preventDefault();
        onRelease();
      };
      btn.addEventListener('touchstart', start, { passive: false });
      btn.addEventListener('touchend', end, { passive: false });
      btn.addEventListener('touchcancel', end, { passive: false });
      btn.addEventListener('mousedown', start);
      btn.addEventListener('mouseup', end);
      btn.addEventListener('mouseleave', end);
    };

    const bLeft = document.getElementById('touch-btn-left');
    const bRight = document.getElementById('touch-btn-right');
    const bJump = document.getElementById('touch-btn-jump');

    bindTouch(bLeft, () => { this.keys.left = true; }, () => { this.keys.left = false; });
    bindTouch(bRight, () => { this.keys.right = true; }, () => { this.keys.right = false; });
    bindTouch(bJump, () => {
      this.keys.jump = true;
      this.tryJump();
    }, () => {
      this.keys.jump = false;
    });
  }

  bindEvents() {
    this._onKeyDown = (e) => {
      if (this.isPausedForModal || this.isGameOver || !this.isRunning) return;

      if (['ArrowLeft', 'KeyA'].includes(e.code)) {
        this.keys.left = true;
        e.preventDefault();
      }
      if (['ArrowRight', 'KeyD'].includes(e.code)) {
        this.keys.right = true;
        e.preventDefault();
      }
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) {
        if (!this.keys.jump) {
          this.tryJump();
        }
        this.keys.jump = true;
        e.preventDefault();
      }
    };

    this._onKeyUp = (e) => {
      if (['ArrowLeft', 'KeyA'].includes(e.code)) this.keys.left = false;
      if (['ArrowRight', 'KeyD'].includes(e.code)) this.keys.right = false;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) this.keys.jump = false;
    };

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('keydown', this._onKeyDown);
      window.addEventListener('keyup', this._onKeyUp);
    }
  }

  tryJump() {
    if (this.player && this.player.grounded && this.isRunning && !this.isPausedForModal) {
      this.player.vy = this.player.jumpForce;
      this.player.grounded = false;
      this.player.ridingPlatform = null;
      this.playSound('jump');
      this.createJumpParticles(this.player.x + this.player.w / 2, this.player.y + this.player.h);
    }
  }

  playSound(type) {
    if (window.MagicAudioEngine && !window.MagicAudioEngine.isEnabled()) return;
    if (window.MagicAudioEngine && window.MagicAudioEngine.isEnabled()) {
      if (type === 'fanfare' || type === 'levelComplete') { window.MagicAudioEngine.playVictory(); return; }
      else if (type === 'wrong' || type === 'hit') { window.MagicAudioEngine.playIncorrect(); return; }
      else if (type === 'coin' || type === 'pop') { window.MagicAudioEngine.playCorrect(); return; }
    }
    if (!this.soundEnabled) return;
    if (this.onPlaySound) {
      try {
        this.onPlaySound(type);
      } catch (err) {
        console.warn('Sound error:', err);
      }
    }
  }

  // ========================================================
  // SISTEMA DE AUDIO PROCEDURAL Y AMBIENTE DE TORMENTA
  // ========================================================

  initAudio() {
    if (this.audioCtx) return;
    try {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    } catch (e) {
      console.warn('Web Audio not available:', e);
    }
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    try {
      localStorage.setItem('lego_bity_plat_sound', this.soundEnabled ? 'true' : 'false');
    } catch (e) {}

    const btn = document.getElementById('btn-plat-sound-toggle');
    if (btn) {
      btn.textContent = this.soundEnabled ? '🔊' : '🔇';
      btn.title = this.soundEnabled ? 'Silenciar audio' : 'Activar audio';
    }

    if (this.soundEnabled) {
      this.initAudio();
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      if (this.currentLevelIndex === 3 && this.isRunning && !this.isPausedForModal) {
        this.startStormAmbience();
      }
    } else {
      this.stopStormAmbience();
    }
  }

  startStormAmbience() {
    if (!this.soundEnabled || typeof window === 'undefined') return;
    this.initAudio();
    if (!this.audioCtx) return;

    if (this.stormRainNode) return;

    try {
      const bufferSize = this.audioCtx.sampleRate * 2;
      const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
        b6 = white * 0.115926;
      }

      const whiteNoise = this.audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 850;

      const gain = this.audioCtx.createGain();
      if (gain.gain && typeof gain.gain.setValueAtTime === 'function') {
        gain.gain.setValueAtTime(0.01, this.audioCtx.currentTime);
      }
      if (gain.gain && typeof gain.gain.linearRampToValueAtTime === 'function') {
        gain.gain.linearRampToValueAtTime(0.09, this.audioCtx.currentTime + 1.2);
      }

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      whiteNoise.start(0);
      this.stormRainNode = whiteNoise;
      this.stormRainGain = gain;
    } catch (err) {
      console.warn('Storm audio error:', err);
    }
  }

  stopStormAmbience() {
    if (this.stormRainGain && this.audioCtx) {
      try {
        if (this.stormRainGain.gain && typeof this.stormRainGain.gain.linearRampToValueAtTime === 'function') {
          this.stormRainGain.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.4);
        }
        setTimeout(() => {
          if (this.stormRainNode) {
            try { this.stormRainNode.stop(); } catch (e) {}
            this.stormRainNode = null;
            this.stormRainGain = null;
          }
        }, 500);
      } catch (e) {
        if (this.stormRainNode) {
          try { this.stormRainNode.stop(); } catch (err) {}
          this.stormRainNode = null;
          this.stormRainGain = null;
        }
      }
    }
  }

  playThunderSound() {
    if (!this.soundEnabled || typeof window === 'undefined') return;
    this.initAudio();
    if (!this.audioCtx) return;

    try {
      const t = this.audioCtx.currentTime;
      const osc1 = this.audioCtx.createOscillator();
      const osc2 = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(55, t);
      osc1.frequency.exponentialRampToValueAtTime(25, t + 1.8);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(70, t);
      osc2.frequency.exponentialRampToValueAtTime(30, t + 1.8);

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 180;

      if (gain.gain && typeof gain.gain.setValueAtTime === 'function') {
        gain.gain.setValueAtTime(0.01, t);
      }
      if (gain.gain && typeof gain.gain.linearRampToValueAtTime === 'function') {
        gain.gain.linearRampToValueAtTime(0.16, t + 0.15);
      }
      if (gain.gain && typeof gain.gain.exponentialRampToValueAtTime === 'function') {
        gain.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
      }

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 1.9);
      osc2.stop(t + 1.9);
    } catch (e) {}
  }

  // ========================================================
  // CRONÓMETRO GENERAL Y TEMPORIZADOR MATEMÁTICO
  // ========================================================

  startGlobalTimer() {
    this.stopGlobalTimer();

    this.globalTimerInterval = setInterval(() => {
      if (!this.isStarted || this.isGameOver || this.isVictory) return;
      if (this.currentLevelIndex >= 4 && this.isPausedForModal) return;

      if (this.timeRemaining > 0) {
        this.timeRemaining--;
        this.updateHud();

        if (this.timeRemaining === 0) {
          this.handleGlobalTimeout();
        }
      }
    }, 1000);
  }

  stopGlobalTimer() {
    if (this.globalTimerInterval) {
      clearInterval(this.globalTimerInterval);
      this.globalTimerInterval = null;
    }
  }

  handleGlobalTimeout() {
    this.stopGlobalTimer();
    this.stopMathTimer();
    this.isGameOver = true;
    this.isRunning = false;
    this.playSound('wrong');
    this.showDefeatScreen('time_out');
  }

  startMathTimer(durationSeconds = 30) {
    this.stopMathTimer();
    this.mathTimerDuration = durationSeconds;
    this.mathTimeRemaining = durationSeconds;
    this.activeQuestionResolved = false;
    this.updateMathTimerDisplay();

    this.mathTimerInterval = setInterval(() => {
      if (this.isGameOver || this.isVictory || this.activeQuestionResolved) {
        this.stopMathTimer();
        return;
      }

      if (this.mathTimeRemaining > 0) {
        this.mathTimeRemaining--;
        this.updateMathTimerDisplay();

        if (this.mathTimeRemaining === 0) {
          this.stopMathTimer();
          this.handleMathTimeout();
        }
      }
    }, 1000);
  }

  stopMathTimer() {
    if (this.mathTimerInterval) {
      clearInterval(this.mathTimerInterval);
      this.mathTimerInterval = null;
    }
  }

  updateMathTimerDisplay() {
    const bar = document.getElementById('plat-math-progress-bar');
    const digits = document.getElementById('plat-math-timer-digits');
    const total = this.mathTimerDuration || 30;
    if (bar) {
      const pct = Math.max(0, (this.mathTimeRemaining / total) * 100);
      bar.style.width = `${pct}%`;
      if (this.mathTimeRemaining <= 10) {
        bar.style.backgroundColor = '#ef4444';
      } else if (this.mathTimeRemaining <= Math.round(total * 0.45)) {
        bar.style.backgroundColor = '#f59e0b';
      } else {
        bar.style.backgroundColor = '#10b981';
      }
    }
    if (digits) {
      digits.textContent = `${this.mathTimeRemaining}s`;
    }
  }

  handleMathTimeout() {
    if (this.activeQuestionResolved) return;
    this.activeQuestionResolved = true;
    this.stopMathTimer();

    if (this.modalContent) {
      const btns = this.modalContent.querySelectorAll('.plat-opt-btn');
      btns.forEach(b => { b.disabled = true; });
      const feedbackBox = document.getElementById('plat-q-feedback');
      if (feedbackBox) {
        feedbackBox.className = 'plat-q-feedback feedback-wrong';
        feedbackBox.innerHTML = this.isGradeOne
          ? '⏰ ¡SE ACABÓ EL TIEMPO! -1 VIDA'
          : '⏰ ¡Se acabó el tiempo! Perdés 1 vida.';
      }
    }

    this.playSound('wrong');
    this.addFloatingText(this.player.x, this.player.y - 15, this.isGradeOne ? '¡TIEMPO AGOTADO! -1 VIDA' : '¡Tiempo agotado! -1 vida', '#ef4444');
    setTimeout(() => {
      if (this.isPausedForModal) {
        this.hideModal();
        this.takeDamage('question_timeout');
      }
    }, 650);
  }

  // ========================================================
  // SISTEMA DE VIDAS, DAÑO Y REAPARICIÓN
  // ========================================================

  takeDamage(reason = 'enemy') {
    if (this.player.invulnerable > 0 || this.isGameOver || this.isVictory) {
      return;
    }

    this.lives--;
    this.updateHud();
    this.playSound('hit');

    // Partículas de impacto
    this.createSparkles(this.player.x + this.player.w / 2, this.player.y + this.player.h / 2, '#ef4444', 20);

    if (this.lives <= 0) {
      this.lives = 0;
      this.updateHud();
      this.isGameOver = true;
      this.isRunning = false;
      this.stopMathTimer();
      this.showDefeatScreen('lives_depleted');
      return;
    }

    // Período de invulnerabilidad (90 frames ~ 1.5s)
    this.player.invulnerable = 90;

    // Reaparecer en posición segura
    this.player.x = this.safeCheckpoint.x;
    this.player.y = this.safeCheckpoint.y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.grounded = false;
    this.player.ridingPlatform = null;

    // Resetear posiciones de patrulla de enemigos
    for (const en of this.enemies) {
      if (['ground', 'wolf', 'crab', 'turtle'].includes(en.type)) {
        en.x = en.minX + 20;
        en.dir = 1;
        en.facing = 'right';
        if (en.pauseTimer !== undefined) en.pauseTimer = 0;
      } else if (['drone', 'bat', 'seagull'].includes(en.type)) {
        en.x = en.minX + 20;
        en.dir = 1;
        if (en.facing) en.facing = 'right';
      }
    }

    this.addFloatingText(
      this.player.x,
      this.player.y - 20,
      this.isGradeOne ? `¡CUIDADO! TE QUEDAN ${this.lives} VIDAS` : `¡Cuidado! Te quedan ${this.lives} vidas`,
      '#f59e0b'
    );
  }

  // ========================================================
  // BUCLE PRINCIPAL DE JUEGO Y FÍSICA
  // ========================================================

  gameLoop(currentTime) {
    const dt = Math.min((currentTime - this.lastFrameTime) / 1000, 0.1);
    this.lastFrameTime = currentTime;

    if (this.isRunning && !this.isPausedForModal && !this.isGameOver && !this.isVictory) {
      if (this.isTakingOff) {
        this.updateTakeoff(dt);
      } else {
        this.updatePlatforms();
        this.updatePhysics();
        this.updateEnemies(dt);
        this.updateHazards(dt);
      }
      this.updateSceneryAnimals(dt);
      this.updateWeather(dt);
      this.updateParticles();
      this.updateCamera();
    } else if (!this.isPausedForModal && !this.isGameOver && !this.isVictory) {
      this.updateSceneryAnimals(dt);
    }

    this.render();

    this.animationFrameId = requestAnimationFrame((t) => this.gameLoop(t));
  }

  /**
   * Actualiza el movimiento de las plataformas móviles (horizontal y vertical)
   */
  updatePlatforms() {
    for (const plat of this.platforms) {
      if (plat.isMoving) {
        if (plat.axis === 'x') {
          plat.vx = plat.speedX * plat.dirX;
          plat.x += plat.vx;
          if (plat.x >= plat.maxX) {
            plat.x = plat.maxX;
            plat.dirX = -1;
          } else if (plat.x <= plat.minX) {
            plat.x = plat.minX;
            plat.dirX = 1;
          }
        } else if (plat.axis === 'y') {
          plat.vy = plat.speedY * plat.dirY;
          plat.y += plat.vy;
          if (plat.y >= plat.maxY) {
            plat.y = plat.maxY;
            plat.dirY = -1;
          } else if (plat.y <= plat.minY) {
            plat.y = plat.minY;
            plat.dirY = 1;
          }
        }
      }
    }
  }

  updatePhysics() {
    const p = this.player;

    // Invulnerabilidad decreciente
    if (p.invulnerable > 0) {
      p.invulnerable--;
    }

    // Animación de rebote de los bloques golpeables
    for (const bb of this.bumpBlocks) {
      if (bb.bumpTimer > 0) {
        bb.bumpTimer--;
        bb.animOffsetY = -Math.sin((bb.bumpTimer / 12) * Math.PI) * 10;
        if (bb.bumpTimer === 0) {
          bb.animOffsetY = 0;
        }
      }
    }

    // Si Bity está sobre una plataforma móvil, desplazarse con ella
    if (p.grounded && p.ridingPlatform && p.ridingPlatform.isMoving) {
      if (p.ridingPlatform.axis === 'x') {
        p.x += p.ridingPlatform.vx;
      } else if (p.ridingPlatform.axis === 'y') {
        p.y += p.ridingPlatform.vy;
      }
    }

    // 1. Movimiento horizontal por teclado
    p.vx = 0;
    if (this.keys.left) {
      p.vx = -p.speed;
      p.facing = 'left';
      p.walkFrame += 0.25;
    }
    if (this.keys.right) {
      p.vx = p.speed;
      p.facing = 'right';
      p.walkFrame += 0.25;
    }

    // Gravedad
    p.vy += p.gravity;
    if (p.vy > 12) p.vy = 12;

    // Movimiento horizontal con colisión sólida
    const nextX = p.x + p.vx;
    let colX = false;

    if (nextX < 0) {
      p.x = 0;
      colX = true;
    }
    if (nextX + p.w > this.worldWidth) {
      p.x = this.worldWidth - p.w;
      colX = true;
    }

    if (!colX) {
      for (const plat of this.platforms) {
        if (plat.type === 'solid_brick') {
          if (
            nextX < plat.x + plat.w &&
            nextX + p.w > plat.x &&
            p.y < plat.y + plat.h &&
            p.y + p.h > plat.y
          ) {
            colX = true;
            break;
          }
        }
      }
      if (!colX) {
        p.x = nextX;
      }
    }

    // 2. Movimiento vertical con colisión
    const nextY = p.y + p.vy;
    p.grounded = false;
    let landedPlatform = null;

    // A) Colisión con el suelo (con pozos)
    for (const g of this.groundSegments) {
      if (p.x + p.w > g.x && p.x < g.x + g.w) {
        if (p.y + p.h <= g.y + 10 && nextY + p.h >= g.y) {
          p.y = g.y - p.h;
          p.vy = 0;
          p.grounded = true;
          landedPlatform = null;
          break;
        }
      }
    }

    // B) Colisión con plataformas flotantes y móviles (unidireccional desde arriba)
    if (!p.grounded) {
      for (const plat of this.platforms) {
        if (p.x + p.w > plat.x && p.x < plat.x + plat.w) {
          if (p.y + p.h <= plat.y + 12 && nextY + p.h >= plat.y && p.vy >= 0) {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.grounded = true;
            landedPlatform = plat;
            break;
          }
        }
      }
    }

    // C) Colisión con los bloques golpeables desde abajo
    for (const bb of this.bumpBlocks) {
      if (p.x + p.w > bb.x && p.x < bb.x + bb.w) {
        // Aterrizar encima
        if (p.y + p.h <= bb.y + 10 && nextY + p.h >= bb.y && p.vy >= 0) {
          p.y = bb.y - p.h;
          p.vy = 0;
          p.grounded = true;
          landedPlatform = null;
        }
        // Golpear desde abajo con la cabeza
        else if (p.y >= bb.y + bb.h - 8 && nextY <= bb.y + bb.h && p.vy < 0) {
          p.y = bb.y + bb.h;
          p.vy = 1;
          this.triggerBumpBlock(bb);
        }
      }
    }

    p.ridingPlatform = landedPlatform;

    if (!p.grounded) {
      p.y = nextY;
    }

    // D) Detección de caída en pozo
    if (p.y > this.viewHeight + 35) {
      this.playSound('wrong');
      this.takeDamage('pit');
      return;
    }

    // E) Actualizar checkpoint seguro según avance de Bity en suelo firme
    if (p.grounded && Array.isArray(this.checkpointZones)) {
      for (let i = this.checkpointZones.length - 1; i >= 0; i--) {
        const zone = this.checkpointZones[i];
        if (p.x >= zone.x) {
          this.safeCheckpoint = { x: zone.cp.x, y: zone.cp.y };
          break;
        }
      }
    }

    // F) Interacción con coleccionables
    this.checkCollectibleCollisions();

    // G) Interacción con la meta
    this.checkGoalCollision();
  }

  triggerBumpBlock(bb) {
    bb.bumpTimer = 12;
    this.playSound('coin');

    if (!bb.bumped) {
      bb.bumped = true;
      this.score += 10;
      this.updateHud();

      this.createSparkles(bb.x + bb.w / 2, bb.y, '#ffd700', 18);
      this.addFloatingText(bb.x - 10, bb.y - 20, '+10 Moneda 🟡', '#ffd700');
    } else {
      this.createSparkles(bb.x + bb.w / 2, bb.y + bb.h, '#94a3b8', 6);
    }
  }

  checkCollectibleCollisions() {
    if (this.isPausedForModal || this.isGameOver || this.isVictory) return;
    const p = this.player;

    for (const c of this.collectibles) {
      if (!c.collected) {
        if (
          p.x + p.w > c.x &&
          p.x < c.x + c.w &&
          p.y + p.h > c.y &&
          p.y < c.y + c.h
        ) {
          this.handleCollectiblePickup(c);
          break;
        }
      }
    }
  }

  handleCollectiblePickup(item) {
    if (this.isPausedForModal) return;
    item.collected = true;
    this.activeQuestionResolved = false;
    this.playSound('pop');
    this.createSparkles(item.x + item.w / 2, item.y + item.h / 2, item.glow || '#38bdf8', 16);

    // Detener movimiento temporalmente
    this.isPausedForModal = true;
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.player.vx = 0;

    // Seleccionar pregunta aleatoria del banco (con dificultad progresiva para Bosque/Playa)
    let cat = item.cat || 'instrucciones';
    if (item.type === 'flower') cat = 'instrucciones';
    else if (item.type === 'battery') cat = 'matematica';

    const questionObj = this.questionManager
      ? this.questionManager.getQuestion(this.grade, cat, this.currentLevelIndex, item.difficulty || null)
      : null;

    if (item.type === 'battery') {
      this.showMathQuestionModal(questionObj, item);
    } else {
      this.showStandardQuestionModal(questionObj, item);
    }
  }

  checkGoalCollision() {
    const p = this.player;
    const g = this.goal;

    if (
      p.x + p.w > g.x &&
      p.x < g.x + g.w &&
      p.y + p.h > g.y &&
      p.y < g.y + g.h
    ) {
      if (this.currentLevelIndex === 3) {
        if (!this.isTakingOff) {
          this.startTakeoffSequence();
        }
      } else {
        this.triggerVictory();
      }
    }
  }

  startTakeoffSequence() {
    this.isTakingOff = true;
    this.takeoffTimer = 0;
    this.shipOffsetY = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.playSound('fanfare');
    this.addFloatingText(this.goal.x + 40, this.goal.y - 30, '🚀 ¡DESPEGUE INTERGALÁCTICO!', '#facc15');
  }

  updateTakeoff(dt) {
    this.takeoffTimer += dt;
    this.shipOffsetY = Math.pow(this.takeoffTimer / 1.6, 2) * -350;

    // Partículas de ignición y propulsión debajo del cohete
    const emitX = this.goal.x + 45;
    const emitY = this.goal.y + 145 + this.shipOffsetY;
    for (let i = 0; i < 4; i++) {
      this.particles.push({
        x: emitX + (Math.random() - 0.5) * 24,
        y: emitY,
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 4 + 3,
        color: Math.random() < 0.6 ? '#f97316' : '#facc15',
        life: 0.7,
        size: Math.random() * 5 + 3
      });
    }

    if (this.takeoffTimer >= 1.6) {
      this.isTakingOff = false;
      this.triggerVictory();
    }
  }

  updateHazards(dt) {
    if (!this.hazards || this.hazards.length === 0) return;
    const p = this.player;

    for (const h of this.hazards) {
      h.timer += dt;
      const cycle = h.timer % h.cycleTime;

      if (cycle < 2.5) {
        h.state = 'inactive';
      } else if (cycle < 3.5) {
        h.state = 'warning';
        if (Math.random() < 0.25) {
          this.particles.push({
            x: h.x + Math.random() * h.w,
            y: h.y + Math.random() * h.h,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            color: '#facc15',
            life: 0.35,
            size: 2.5
          });
        }
      } else {
        h.state = 'active';
        // Colisión con Bity si está activo
        if (
          p.x + p.w > h.x &&
          p.x < h.x + h.w &&
          p.y + p.h > h.y &&
          p.y < h.y + h.h
        ) {
          if (p.invulnerable <= 0) {
            this.playSound('wrong');
            this.createSparkles(p.x + p.w / 2, p.y + p.h / 2, '#38bdf8', 22);
            this.addFloatingText(
              h.x - 10,
              h.y - 15,
              this.isGradeOne ? '⚡ ¡DESCARGA ELÉCTRICA!' : '⚡ ¡Descarga eléctrica!',
              '#ef4444'
            );
            this.takeDamage('electric_hazard');
          }
        }
      }
    }
  }

  updateWeather(dt) {
    if (!this.weather || !this.weather.isRaining) return;

    const camL = this.cameraX - 100;
    const camR = this.cameraX + this.viewWidth + 100;

    for (const drop of this.weather.raindrops) {
      drop.x += drop.speedX;
      drop.y += drop.speedY;

      if (drop.y > this.viewHeight || drop.x < camL) {
        drop.y = -15;
        drop.x = camL + Math.random() * (camR - camL + 150);
      }
    }

    // Temporizador de relámpagos distantes
    this.weather.lightningTimer -= dt;
    if (this.weather.lightningTimer <= 0) {
      this.weather.lightningAlpha = 0.35;
      this.weather.lightningTimer = Math.random() * 5 + 6;
      if (this.soundEnabled) {
        this.playThunderSound();
      }
    }

    if (this.weather.lightningAlpha > 0) {
      this.weather.lightningAlpha *= 0.88;
      if (this.weather.lightningAlpha < 0.01) {
        this.weather.lightningAlpha = 0;
      }
    }
  }

  updateEnemies(dt = 0.016) {
    const p = this.player;

    for (const en of this.enemies) {
      if (en.type === 'ground') {
        en.x += en.speed * en.dir;
        if (en.x > en.maxX) {
          en.x = en.maxX;
          en.dir = -1;
          en.facing = 'left';
        } else if (en.x < en.minX) {
          en.x = en.minX;
          en.dir = 1;
          en.facing = 'right';
        }

        // Colisión con Bity
        if (
          p.x + p.w > en.x + 4 &&
          p.x < en.x + en.w - 4 &&
          p.y + p.h > en.y + 6 &&
          p.y < en.y + en.h
        ) {
          this.takeDamage('ground_enemy');
        }
      } else if (en.type === 'drone') {
        en.x += en.speed * en.dir;
        en.angle += 0.05;
        en.y = en.baseY + Math.sin(en.angle) * 26;

        if (en.x > en.maxX) {
          en.x = en.maxX;
          en.dir = -1;
        } else if (en.x < en.minX) {
          en.x = en.minX;
          en.dir = 1;
        }

        // Colisión con Bity
        if (
          p.x + p.w > en.x + 4 &&
          p.x < en.x + en.w - 4 &&
          p.y + p.h > en.y + 4 &&
          p.y < en.y + en.h - 4
        ) {
          this.takeDamage('flying_drone');
        }
      } else if (en.type === 'wolf') {
        // Perros/lobos: caminan, se detienen brevemente y cambian de dirección
        if (en.pauseTimer && en.pauseTimer > 0) {
          en.pauseTimer = Math.max(0, en.pauseTimer - dt);
        } else {
          en.x += en.speed * en.dir;
          en.stepPhase = (en.stepPhase || 0) + 0.22;
          if (en.x >= en.maxX) {
            en.x = en.maxX;
            en.dir = -1;
            en.facing = 'left';
            en.pauseTimer = en.pauseDuration || 0.7;
          } else if (en.x <= en.minX) {
            en.x = en.minX;
            en.dir = 1;
            en.facing = 'right';
            en.pauseTimer = en.pauseDuration || 0.7;
          }
        }

        if (
          p.x + p.w > en.x + 5 &&
          p.x < en.x + en.w - 5 &&
          p.y + p.h > en.y + 6 &&
          p.y < en.y + en.h
        ) {
          this.takeDamage('forest_wolf');
        }
      } else if (en.type === 'bat') {
        // Murciélagos que aletean por la zona superior del bosque
        en.x += en.speed * en.dir;
        en.angle = (en.angle || 0) + 0.055;
        en.wingPhase = (en.wingPhase || 0) + 0.26;
        en.y = en.baseY + Math.sin(en.angle) * 24;

        if (en.x >= en.maxX) {
          en.x = en.maxX;
          en.dir = -1;
          en.facing = 'left';
        } else if (en.x <= en.minX) {
          en.x = en.minX;
          en.dir = 1;
          en.facing = 'right';
        }

        if (
          p.x + p.w > en.x + 4 &&
          p.x < en.x + en.w - 4 &&
          p.y + p.h > en.y + 4 &&
          p.y < en.y + en.h - 4
        ) {
          this.takeDamage('forest_bat');
        }
      } else if (en.type === 'crab' || en.type === 'turtle') {
        // Cangrejos y tortugas caminando por la arena
        en.x += en.speed * en.dir;
        if (en.type === 'crab') {
          en.clawPhase = (en.clawPhase || 0) + 0.24;
        } else {
          en.stepPhase = (en.stepPhase || 0) + 0.16;
        }
        if (en.x >= en.maxX) {
          en.x = en.maxX;
          en.dir = -1;
          en.facing = 'left';
        } else if (en.x <= en.minX) {
          en.x = en.minX;
          en.dir = 1;
          en.facing = 'right';
        }

        if (
          p.x + p.w > en.x + 5 &&
          p.x < en.x + en.w - 5 &&
          p.y + p.h > en.y + 6 &&
          p.y < en.y + en.h
        ) {
          this.takeDamage(en.type === 'crab' ? 'beach_crab' : 'beach_turtle');
        }
      } else if (en.type === 'seagull') {
        // Gaviotas volando en vuelo rasante
        en.x += en.speed * en.dir;
        en.angle = (en.angle || 0) + 0.05;
        en.wingPhase = (en.wingPhase || 0) + 0.22;
        en.y = en.baseY + Math.sin(en.angle) * 22;

        if (en.x >= en.maxX) {
          en.x = en.maxX;
          en.dir = -1;
          en.facing = 'left';
        } else if (en.x <= en.minX) {
          en.x = en.minX;
          en.dir = 1;
          en.facing = 'right';
        }

        if (
          p.x + p.w > en.x + 5 &&
          p.x < en.x + en.w - 5 &&
          p.y + p.h > en.y + 4 &&
          p.y < en.y + en.h - 4
        ) {
          this.takeDamage('beach_seagull');
        }
      }
    }
  }

  updateSceneryAnimals(dt = 0.016) {
    if (!this.sceneryAnimals || this.sceneryAnimals.length === 0) return;

    for (const sa of this.sceneryAnimals) {
      if (sa.type === 'dove' || sa.type === 'seagull_bg') {
        sa.x += sa.speed * sa.dir;
        sa.wingPhase = (sa.wingPhase || 0) + 0.18 + dt * 2;
        sa.y = sa.baseY + Math.sin(sa.wingPhase * 0.4) * 10;
        if (sa.x >= sa.maxX) {
          sa.x = sa.maxX;
          sa.dir = -1;
        } else if (sa.x <= sa.minX) {
          sa.x = sa.minX;
          sa.dir = 1;
        }
      } else if (sa.type === 'fish') {
        sa.x += sa.speed * sa.dir;
        sa.jumpPhase = (sa.jumpPhase || 0) + 0.05 + dt * 0.6;
        // Ocasionalmente da un pequeño salto fuera del agua
        const leapWave = Math.sin(sa.jumpPhase);
        sa.y = leapWave > 0.65 ? sa.baseY - (leapWave - 0.65) * 75 : sa.baseY + Math.sin(sa.jumpPhase * 2.5) * 4;
        if (sa.x >= sa.maxX) {
          sa.x = sa.maxX;
          sa.dir = -1;
        } else if (sa.x <= sa.minX) {
          sa.x = sa.minX;
          sa.dir = 1;
        }
      }
    }
  }

  updateCamera() {
    const targetCamX = this.player.x - this.viewWidth / 3;
    const maxCamX = this.worldWidth - this.viewWidth;
    this.cameraX = Math.max(0, Math.min(targetCamX, maxCamX));
  }

  updateParticles() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.life -= 0.035;
      if (pt.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y -= 0.8;
      ft.alpha -= 0.025;
      if (ft.alpha <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  createSparkles(x, y, color = '#38bdf8', count = 12) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5;
      const speed = Math.random() * 3 + 1.5;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: 1.0,
        size: Math.random() * 4 + 3
      });
    }
  }

  createJumpParticles(x, y) {
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 16,
        y: y - 2,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 1.5 + 0.5,
        color: '#94a3b8',
        life: 0.6,
        size: Math.random() * 3 + 2
      });
    }
  }

  addFloatingText(x, y, text, color = '#ffd700') {
    this.floatingTexts.push({
      x,
      y,
      text,
      color,
      alpha: 1.0
    });
  }

  // ========================================================
  // RENDERIZADO EN CANVAS Y TEMÁTICAS VISUALES
  // ========================================================

  render() {
    if (!this.ctx) return;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, this.viewWidth, this.viewHeight);

    ctx.save();
    ctx.translate(-Math.round(this.cameraX), 0);

    // 1. Fondo temático según nivel
    this.renderBackground(ctx);

    // 1.5. Elementos escénicos en múltiples planos y fauna ambiental (Bosque / Playa)
    this.renderSceneryProps(ctx);
    this.renderSceneryAnimals(ctx);

    // 2. Charcos de lluvia en el suelo (Nivel 3)
    this.renderPuddles(ctx);

    // 3. Suelo y pozos
    this.renderGround(ctx);

    // 4. Plataformas flotantes y móviles
    this.renderPlatforms(ctx);

    // 5. Campos eléctricos de peligro (Nivel 3)
    this.renderHazards(ctx);

    // 6. Bloques misteriosos
    this.renderBumpBlocks(ctx);

    // 7. Coleccionables
    this.renderCollectibles(ctx);

    // 8. Meta
    this.renderGoal(ctx);

    // 9. Enemigos
    this.renderEnemies(ctx);

    // 10. Jugador Bity
    this.renderBity(ctx);

    // 11. Partículas y textos flotantes
    this.renderEffects(ctx);

    // 12. Clima / Lluvia y relámpago
    this.renderWeather(ctx);

    ctx.restore();
  }

  renderPuddles(ctx) {
    if (!this.puddles || this.puddles.length === 0) return;

    for (const pud of this.puddles) {
      if (pud.x + pud.w < this.cameraX - 60 || pud.x > this.cameraX + this.viewWidth + 60) continue;

      ctx.save();
      // Superficie oscura del charco
      ctx.fillStyle = 'rgba(30, 27, 75, 0.85)';
      ctx.beginPath();
      ctx.ellipse(pud.x + pud.w / 2, pud.y + pud.h / 2, pud.w / 2, pud.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Reflejo violeta cósmico del cielo
      ctx.fillStyle = 'rgba(168, 85, 247, 0.28)';
      ctx.beginPath();
      ctx.ellipse(pud.x + pud.w / 2, pud.y + pud.h / 2, pud.w / 2.6, pud.h / 3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ondas concéntricas animadas producidas por gotas
      const wavePhase = (Date.now() / 420 + pud.x * 0.04) % 2;
      if (wavePhase < 1.0) {
        ctx.strokeStyle = `rgba(186, 230, 253, ${0.45 * (1.0 - wavePhase)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(
          pud.x + pud.w / 2,
          pud.y + pud.h / 2,
          (pud.w / 2) * wavePhase,
          (pud.h / 2) * wavePhase,
          0, 0, Math.PI * 2
        );
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  renderHazards(ctx) {
    if (!this.hazards || this.hazards.length === 0) return;

    for (const h of this.hazards) {
      if (h.x + h.w < this.cameraX - 60 || h.x > this.cameraX + this.viewWidth + 60) continue;

      ctx.save();

      // Postes emisores metálicos superior e inferior
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(h.x + 3, h.y, h.w - 6, 12);
      ctx.fillRect(h.x + 3, h.y + h.h - 12, h.w - 6, 12);

      ctx.fillStyle = '#475569';
      ctx.fillRect(h.x + 1, h.y + 4, h.w - 2, 4);
      ctx.fillRect(h.x + 1, h.y + h.h - 8, h.w - 2, 4);

      if (h.state === 'inactive') {
        // Indicador tenue seguro (verde)
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(h.x + h.w / 2, h.y + 6, 3, 0, Math.PI * 2);
        ctx.arc(h.x + h.w / 2, h.y + h.h - 6, 3, 0, Math.PI * 2);
        ctx.fill();

      } else if (h.state === 'warning') {
        // Indicador ámbar intermitente
        const warnGlow = Math.sin(Date.now() / 80) * 0.4 + 0.6;
        ctx.fillStyle = `rgba(245, 158, 11, ${warnGlow})`;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(h.x + h.w / 2, h.y + 6, 4, 0, Math.PI * 2);
        ctx.arc(h.x + h.w / 2, h.y + h.h - 6, 4, 0, Math.PI * 2);
        ctx.fill();

        // Línea punteada de advertencia
        ctx.strokeStyle = `rgba(250, 204, 21, ${warnGlow * 0.55})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(h.x + h.w / 2, h.y + 12);
        ctx.lineTo(h.x + h.w / 2, h.y + h.h - 12);
        ctx.stroke();
        ctx.setLineDash([]);

      } else if (h.state === 'active') {
        // Descarga de plasma eléctrico de alta tensión
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(h.x + h.w / 2, h.y + 6, 4, 0, Math.PI * 2);
        ctx.arc(h.x + h.w / 2, h.y + h.h - 6, 4, 0, Math.PI * 2);
        ctx.fill();

        // Resplandor de área peligrosa
        ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.fillRect(h.x + 2, h.y + 12, h.w - 4, h.h - 24);

        // Rayo zig-zag neon
        ctx.strokeStyle = '#38bdf8';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 12;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(h.x + h.w / 2, h.y + 12);

        const segments = 6;
        const segH = (h.h - 24) / segments;
        for (let s = 1; s < segments; s++) {
          const jitter = (Math.random() - 0.5) * (h.w - 8);
          ctx.lineTo(h.x + h.w / 2 + jitter, h.y + 12 + s * segH);
        }
        ctx.lineTo(h.x + h.w / 2, h.y + h.h - 12);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  renderWeather(ctx) {
    if (!this.weather || !this.weather.isRaining) return;

    // 1. Destello tenue de relámpago en el cielo
    if (this.weather.lightningAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(186, 230, 253, ${this.weather.lightningAlpha})`;
      ctx.fillRect(this.cameraX, 0, this.viewWidth, this.viewHeight);
      ctx.restore();
    }

    // 2. Trazado continuo de lluvia
    ctx.save();
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const drop of this.weather.raindrops) {
      if (drop.x >= this.cameraX - 50 && drop.x <= this.cameraX + this.viewWidth + 50) {
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.speedX * (drop.len / drop.speedY), drop.y + drop.len);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  renderBackground(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, this.viewHeight);

    if (this.theme === 'valley') {
      // Nivel 1: Valle cibernético diurno
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(0.55, '#1e293b');
      sky.addColorStop(1, '#0284c7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, this.worldWidth, this.viewHeight);

      // Colinas verdes suaves
      ctx.fillStyle = '#0369a1';
      for (let hx = -100; hx < this.worldWidth; hx += 320) {
        ctx.beginPath();
        ctx.moveTo(hx, 390);
        ctx.quadraticCurveTo(hx + 160, 260, hx + 320, 390);
        ctx.fill();
      }

      // Nubes cibernéticas blancas
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      for (let cx = 80; cx < this.worldWidth; cx += 360) {
        ctx.beginPath();
        ctx.arc(cx, 70, 26, 0, Math.PI * 2);
        ctx.arc(cx + 25, 65, 32, 0, Math.PI * 2);
        ctx.arc(cx + 52, 70, 24, 0, Math.PI * 2);
        ctx.fill();
      }

    } else if (this.theme === 'factory') {
      // Nivel 2: Fábrica mecánica industrial (óxido, cromo, tonos cálidos oscuros)
      sky.addColorStop(0, '#0c0a09');
      sky.addColorStop(0.6, '#1c1917');
      sky.addColorStop(1, '#78350f');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, this.worldWidth, this.viewHeight);

      // Vigas y tuberías industriales de fondo
      ctx.fillStyle = 'rgba(68, 64, 60, 0.45)';
      for (let bx = 0; bx < this.worldWidth; bx += 220) {
        ctx.fillRect(bx, 0, 18, 390);
        ctx.fillRect(bx - 30, 140, 80, 12);
      }

      // Engranajes gigantes de fondo
      ctx.fillStyle = 'rgba(217, 119, 6, 0.12)';
      for (let gx = 150; gx < this.worldWidth; gx += 450) {
        ctx.beginPath();
        ctx.arc(gx, 120, 65, 0, Math.PI * 2);
        ctx.fill();
      }

    } else if (this.theme === 'forest') {
      // Nivel 4: El Bosque Misterioso (cielo esmeralda, neblina cálida, arboleda multicapa)
      sky.addColorStop(0, '#071f1a');
      sky.addColorStop(0.45, '#0f3b2e');
      sky.addColorStop(0.85, '#1b5e43');
      sky.addColorStop(1, '#2d7a55');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, this.worldWidth, this.viewHeight);

      // Rayos de luz suaves filtrándose entre las copas
      ctx.save();
      for (let lx = 90; lx < this.worldWidth; lx += 380) {
        const beamGrad = ctx.createLinearGradient(lx, 0, lx + 80, 390);
        beamGrad.addColorStop(0, 'rgba(187, 247, 208, 0.14)');
        beamGrad.addColorStop(1, 'rgba(187, 247, 208, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx + 55, 0);
        ctx.lineTo(lx + 150, 390);
        ctx.lineTo(lx + 45, 390);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Plano lejano de pinos y colinas boscosas
      ctx.fillStyle = '#0c3125';
      for (let tx = -40; tx < this.worldWidth + 120; tx += 140) {
        ctx.beginPath();
        ctx.moveTo(tx, 390);
        ctx.lineTo(tx + 55, 195);
        ctx.lineTo(tx + 110, 390);
        ctx.fill();
      }

      // Luciérnagas o motas mágicas del bosque flotando suavemente
      const t = Date.now() / 700;
      ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
      for (let fx = 60; fx < this.worldWidth; fx += 185) {
        const fy = 180 + ((fx * 31) % 140) + Math.sin(t + fx * 0.03) * 14;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(t + fx) * 8, fy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

    } else if (this.theme === 'beach') {
      // Nivel 5: Aventura en la Playa (cielo soleado, nubes, sol, mar con olas animadas)
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(0.5, '#38bdf8');
      sky.addColorStop(1, '#bae6fd');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, this.worldWidth, this.viewHeight);

      // Sol radiante siguiendo suavemente la cámara
      const sunX = this.cameraX + 690;
      const sunY = 72;
      const sunPulse = Math.sin(Date.now() / 600) * 4;
      ctx.fillStyle = 'rgba(253, 224, 71, 0.25)';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 48 + sunPulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 31, 0, Math.PI * 2);
      ctx.fill();

      // Nubes blancas suaves desplazándose
      const cloudDrift = (Date.now() / 90) % 420;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      for (let cx = -180 + cloudDrift; cx < this.worldWidth + 200; cx += 420) {
        ctx.beginPath();
        ctx.arc(cx, 82, 22, 0, Math.PI * 2);
        ctx.arc(cx + 22, 74, 28, 0, Math.PI * 2);
        ctx.arc(cx + 48, 82, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      // Océano de fondo y canal entre islas con olas animadas
      const waveT = Date.now() / 360;
      ctx.fillStyle = '#0369a1';
      ctx.fillRect(0, 342, this.worldWidth, 108);

      // Primera capa de olas turquesa animadas
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.moveTo(0, 450);
      for (let x = 0; x <= this.worldWidth + 40; x += 40) {
        const wy = 356 + Math.sin(x * 0.028 + waveT) * 6;
        ctx.lineTo(x, wy);
      }
      ctx.lineTo(this.worldWidth, 450);
      ctx.closePath();
      ctx.fill();

      // Segunda capa de espuma blanca en la cresta de las olas
      ctx.fillStyle = 'rgba(224, 242, 254, 0.65)';
      ctx.beginPath();
      ctx.moveTo(0, 450);
      for (let x = 0; x <= this.worldWidth + 32; x += 32) {
        const wy = 374 + Math.sin(x * 0.035 - waveT * 1.15) * 5;
        ctx.lineTo(x, wy);
      }
      ctx.lineTo(this.worldWidth, 450);
      ctx.closePath();
      ctx.fill();

    } else {
      // Nivel 3: El planeta de Bity (Tormenta cósmica alienígena con lluvia, nubes y atmósfera electrizante)
      sky.addColorStop(0, '#060310');
      sky.addColorStop(0.45, '#15102a');
      sky.addColorStop(0.8, '#261b47');
      sky.addColorStop(1, '#3b1d60');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, this.worldWidth, this.viewHeight);

      // Estrellas lejanas a través de la tormenta
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      for (let x = 20; x < this.worldWidth; x += 110) {
        const y = ((x * 47) % 180) + 15;
        ctx.fillRect(x, y, 2, 2);
      }

      // Nubes de tormenta cósmica rodantes
      const cloudOffset = (Date.now() / 60) % 400;
      ctx.fillStyle = 'rgba(30, 27, 75, 0.55)';
      for (let cx = -200 + cloudOffset; cx < this.worldWidth + 200; cx += 320) {
        ctx.beginPath();
        ctx.arc(cx, 40, 70, 0, Math.PI * 2);
        ctx.arc(cx + 80, 50, 90, 0, Math.PI * 2);
        ctx.arc(cx + 170, 45, 75, 0, Math.PI * 2);
        ctx.fill();
      }

      // Capa secundaria de nubes de tormenta más oscuras
      ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
      for (let cx = -100 - cloudOffset * 0.5; cx < this.worldWidth + 200; cx += 420) {
        ctx.beginPath();
        ctx.arc(cx, 70, 60, 0, Math.PI * 2);
        ctx.arc(cx + 90, 85, 80, 0, Math.PI * 2);
        ctx.arc(cx + 180, 75, 65, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nebulosa púrpura electrizante
      ctx.fillStyle = 'rgba(192, 132, 252, 0.12)';
      for (let nx = 300; nx < this.worldWidth; nx += 750) {
        ctx.beginPath();
        ctx.arc(nx, 130, 110, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cordillera de cristales alienígenas en la lejanía
      ctx.fillStyle = '#2e1065';
      for (let cx = -80; cx < this.worldWidth; cx += 260) {
        ctx.beginPath();
        ctx.moveTo(cx, 390);
        ctx.lineTo(cx + 80, 210);
        ctx.lineTo(cx + 160, 390);
        ctx.fill();
      }
    }
  }

  renderSceneryProps(ctx) {
    if (!this.sceneryProps || this.sceneryProps.length === 0) return;
    const t = Date.now() / 650;

    for (const pr of this.sceneryProps) {
      if (pr.x < this.cameraX - 180 || pr.x > this.cameraX + this.viewWidth + 180) continue;
      ctx.save();

      if (pr.kind === 'tree') {
        const s = pr.scale || 1;
        // Tronco
        ctx.fillStyle = '#5c3a21';
        ctx.fillRect(pr.x - 10 * s, pr.y - 95 * s, 20 * s, 95 * s);
        if (pr.shade === 'pine') {
          ctx.fillStyle = '#14532d';
          for (let layer = 0; layer < 3; layer++) {
            const ly = pr.y - (55 + layer * 35) * s;
            const lw = (54 - layer * 10) * s;
            ctx.beginPath();
            ctx.moveTo(pr.x - lw, ly);
            ctx.lineTo(pr.x, ly - 54 * s);
            ctx.lineTo(pr.x + lw, ly);
            ctx.closePath();
            ctx.fill();
          }
        } else {
          ctx.fillStyle = pr.shade === 'oak' ? '#15803d' : '#166534';
          ctx.beginPath();
          ctx.arc(pr.x, pr.y - 110 * s, 40 * s, 0, Math.PI * 2);
          ctx.arc(pr.x - 26 * s, pr.y - 92 * s, 28 * s, 0, Math.PI * 2);
          ctx.arc(pr.x + 26 * s, pr.y - 92 * s, 28 * s, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (pr.kind === 'bush') {
        const s = pr.scale || 1;
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(pr.x - 14 * s, pr.y - 12 * s, 14 * s, 0, Math.PI * 2);
        ctx.arc(pr.x + 14 * s, pr.y - 12 * s, 14 * s, 0, Math.PI * 2);
        ctx.arc(pr.x, pr.y - 20 * s, 18 * s, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.kind === 'flower') {
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(pr.x - 1, pr.y - 16, 2, 16);
        ctx.fillStyle = pr.color || '#f472b6';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 18, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 18, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.kind === 'deco_mushroom') {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(pr.x - 4, pr.y - 14, 8, 14);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 14, 11, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(pr.x - 4, pr.y - 20, 3, 3);
        ctx.fillRect(pr.x + 2, pr.y - 18, 3, 3);
      } else if (pr.kind === 'stone' || pr.kind === 'beach_stone') {
        const s = pr.scale || 1;
        ctx.fillStyle = pr.kind === 'beach_stone' ? '#78716c' : '#64748b';
        ctx.beginPath();
        ctx.ellipse(pr.x, pr.y - 8 * s, 18 * s, 11 * s, 0, Math.PI, 0);
        ctx.fill();
      } else if (pr.kind === 'trunk') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(pr.x - 20, pr.y - 14, 40, 14);
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.ellipse(pr.x + 20, pr.y - 7, 4, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.kind === 'palm') {
        // Palmera mecida por el viento de la playa
        const s = pr.scale || 1;
        const sway = Math.sin(t + (pr.phase || 0)) * 7;
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 11 * s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pr.x, pr.y);
        ctx.quadraticCurveTo(pr.x + 12 * s, pr.y - 70 * s, pr.x + sway, pr.y - 135 * s);
        ctx.stroke();

        const topX = pr.x + sway;
        const topY = pr.y - 135 * s;
        // Cocos
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.arc(topX - 6, topY + 6, 5, 0, Math.PI * 2);
        ctx.arc(topX + 6, topY + 6, 5, 0, Math.PI * 2);
        ctx.fill();

        // Hojas de palmera animadas
        ctx.fillStyle = '#16a34a';
        const angles = [-2.5, -1.9, -1.1, -0.5, 0.2, 0.7];
        for (const a of angles) {
          ctx.save();
          ctx.translate(topX, topY);
          ctx.rotate(a + sway * 0.02);
          ctx.beginPath();
          ctx.ellipse(26 * s, 0, 28 * s, 7 * s, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (pr.kind === 'umbrella') {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(pr.x - 2, pr.y - 54, 4, 54);
        ctx.fillStyle = pr.color || '#ef4444';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 46, 30, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 46, 16, Math.PI, 0);
        ctx.fill();
      } else if (pr.kind === 'sandcastle') {
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(pr.x - 22, pr.y - 26, 44, 26);
        ctx.fillRect(pr.x - 24, pr.y - 38, 12, 38);
        ctx.fillRect(pr.x + 12, pr.y - 38, 12, 38);
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 8, 8, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(pr.x - 1, pr.y - 42, 2, 16);
        ctx.beginPath();
        ctx.moveTo(pr.x + 1, pr.y - 42);
        ctx.lineTo(pr.x + 13, pr.y - 37);
        ctx.lineTo(pr.x + 1, pr.y - 32);
        ctx.fill();
      } else if (pr.kind === 'seashell') {
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 6, 9, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (pr.kind === 'starfish_deco') {
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y - 6, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  renderSceneryAnimals(ctx) {
    if (!this.sceneryAnimals || this.sceneryAnimals.length === 0) return;

    for (const sa of this.sceneryAnimals) {
      if (sa.x < this.cameraX - 80 || sa.x > this.cameraX + this.viewWidth + 80) continue;
      ctx.save();
      ctx.translate(sa.x, sa.y);

      if (sa.type === 'dove' || sa.type === 'seagull_bg') {
        const flap = Math.sin(sa.wingPhase || 0) * 9;
        if (sa.dir < 0) ctx.scale(-1, 1);
        ctx.fillStyle = sa.type === 'dove' ? '#f8fafc' : '#e2e8f0';
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        // Alas batiendo
        ctx.strokeStyle = sa.type === 'dove' ? '#e2e8f0' : '#94a3b8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-2, -1);
        ctx.quadraticCurveTo(-8, -14 + flap, -16, -4 + flap);
        ctx.moveTo(2, -1);
        ctx.quadraticCurveTo(8, -14 + flap, 15, -4 + flap);
        ctx.stroke();
        // Pico
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(11, -2, 5, 3);
      } else if (sa.type === 'fish') {
        if (sa.dir < 0) ctx.scale(-1, 1);
        ctx.fillStyle = sa.color || '#f97316';
        ctx.beginPath();
        ctx.ellipse(0, 0, 11, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        // Cola del pez
        ctx.beginPath();
        ctx.moveTo(-9, 0);
        ctx.lineTo(-16, -6);
        ctx.lineTo(-16, 6);
        ctx.closePath();
        ctx.fill();
        // Ojo
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(6, -1.5, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  renderGround(ctx) {
    for (const g of this.groundSegments) {
      if (this.theme === 'valley') {
        // Césped cibernético verde
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(g.x, g.y, g.w, g.h);
        ctx.fillStyle = '#10b981';
        ctx.fillRect(g.x, g.y, g.w, 12);
        ctx.fillStyle = '#34d399';
        ctx.fillRect(g.x, g.y, g.w, 3);
      } else if (this.theme === 'factory') {
        // Superficie metálica con franja de seguridad amarilla/negra
        ctx.fillStyle = '#292524';
        ctx.fillRect(g.x, g.y, g.w, g.h);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(g.x, g.y, g.w, 12);
        // Rayas de precaución
        ctx.fillStyle = '#0c0a09';
        for (let sx = g.x; sx < g.x + g.w; sx += 24) {
          ctx.beginPath();
          ctx.moveTo(sx, g.y);
          ctx.lineTo(sx + 10, g.y + 12);
          ctx.lineTo(sx + 18, g.y + 12);
          ctx.lineTo(sx + 8, g.y);
          ctx.fill();
        }
      } else if (this.theme === 'forest') {
        // Tierra húmeda del bosque con sendero y césped musgoso
        ctx.fillStyle = '#451a03';
        ctx.fillRect(g.x, g.y, g.w, g.h);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(g.x, g.y + 16, g.w, 10);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(g.x, g.y, g.w, 13);
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(g.x, g.y, g.w, 3);
      } else if (this.theme === 'beach') {
        // Arena dorada cálida con orilla suave
        ctx.fillStyle = '#d97706';
        ctx.fillRect(g.x, g.y, g.w, g.h);
        ctx.fillStyle = '#fcd34d';
        ctx.fillRect(g.x, g.y, g.w, 18);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(g.x, g.y, g.w, 4);
      } else {
        // Suelo alienígena violeta con borde de neón magenta
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(g.x, g.y, g.w, g.h);
        ctx.fillStyle = '#a855f7';
        ctx.fillRect(g.x, g.y, g.w, 12);
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(g.x, g.y, g.w, 3);
      }
    }
  }

  renderPlatforms(ctx) {
    for (const p of this.platforms) {
      ctx.save();
      if (p.isMoving) {
        // Plataforma móvil con indicación luminosa y flechas
        ctx.fillStyle = this.theme === 'factory' ? '#b45309'
          : (this.theme === 'alien_planet' ? '#7e22ce'
          : (this.theme === 'forest' ? '#78350f'
          : (this.theme === 'beach' ? '#b45309' : '#0284c7')));
        ctx.fillRect(p.x, p.y, p.w, p.h);

        // Borde brillante pulsante
        ctx.fillStyle = this.theme === 'forest' ? '#4ade80' : '#facc15';
        ctx.fillRect(p.x, p.y, p.w, 4);

        // Flechas indicadoras de movimiento
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const arrow = p.axis === 'x' ? '↔️' : '↕️';
        ctx.fillText(arrow, p.x + p.w / 2, p.y + p.h / 2);

      } else if (p.type === 'solid_brick') {
        if (p.subtype === 'log') {
          // Tronco caído del bosque
          ctx.fillStyle = '#78350f';
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 8);
          ctx.fill();
          ctx.fillStyle = '#16a34a';
          ctx.fillRect(p.x + 4, p.y, p.w - 8, 5);
        } else if (p.subtype === 'stone' || p.subtype === 'beach_rock') {
          // Roca sólida del bosque o costa
          ctx.fillStyle = p.subtype === 'beach_rock' ? '#78716c' : '#64748b';
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 10);
          ctx.fill();
          ctx.fillStyle = p.subtype === 'beach_rock' ? '#a8a29e' : '#94a3b8';
          ctx.fillRect(p.x + 6, p.y + 3, p.w - 14, 5);
        } else {
          // Bloque sólido estilo Lego tech
          ctx.fillStyle = '#0284c7';
          ctx.fillRect(p.x, p.y, p.w, p.h);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(p.x, p.y, p.w, 4);
          ctx.fillStyle = '#0369a1';
          ctx.fillRect(p.x + 8, p.y - 4, 10, 4);
          ctx.fillRect(p.x + 22, p.y - 4, 10, 4);
        }

      } else {
        // Plataforma estándar (ramas en bosque, muelles en playa)
        const baseCol = this.theme === 'factory' ? '#44403c'
          : (this.theme === 'alien_planet' ? '#3b0764'
          : (this.theme === 'forest' ? '#713f12'
          : (this.theme === 'beach' ? '#92400e' : '#0f172a')));
        const rimCol = this.theme === 'factory' ? '#f59e0b'
          : (this.theme === 'alien_planet' ? '#c084fc'
          : (this.theme === 'forest' ? '#22c55e'
          : (this.theme === 'beach' ? '#fde68a' : '#38bdf8')));
        ctx.fillStyle = baseCol;
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = rimCol;
        ctx.fillRect(p.x, p.y, p.w, 4);
      }
      ctx.restore();
    }
  }

  renderBumpBlocks(ctx) {
    for (const bb of this.bumpBlocks) {
      const drawY = bb.y + bb.animOffsetY;
      ctx.save();
      if (!bb.bumped) {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(bb.x, drawY, bb.w, bb.h);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(bb.x, drawY, bb.w, 4);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(bb.x, drawY + bb.h - 4, bb.w, 4);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', bb.x + bb.w / 2, drawY + bb.h / 2);
      } else {
        ctx.fillStyle = '#475569';
        ctx.fillRect(bb.x, drawY, bb.w, bb.h);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(bb.x, drawY, bb.w, 4);

        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⭐', bb.x + bb.w / 2, drawY + bb.h / 2);
      }
      ctx.restore();
    }
  }

  renderCollectibles(ctx) {
    for (const c of this.collectibles) {
      if (!c.collected) {
        const bobOffset = Math.sin(Date.now() / 200 + c.x) * 4;
        const cy = c.y + bobOffset;

        ctx.save();
        // Halo de resplandor según el tipo de objeto
        const haloCol = c.glow ? `${c.glow}44`
          : (c.type === 'flower' ? 'rgba(236, 72, 153, 0.28)'
          : (c.type === 'mushroom' ? 'rgba(234, 179, 8, 0.28)'
          : (c.type === 'algo_chip' ? 'rgba(56, 189, 248, 0.28)'
          : 'rgba(34, 197, 94, 0.28)')));

        ctx.fillStyle = haloCol;
        ctx.beginPath();
        ctx.arc(c.x + c.w / 2, cy + c.h / 2, 22, 0, Math.PI * 2);
        ctx.fill();

        if (c.type === 'forest_mushroom') {
          // Hongo especial luminoso con sombrero pintado y signo de pregunta
          const capColors = { crimson: '#ef4444', amber: '#f59e0b', violet: '#a855f7', golden: '#eab308' };
          const capCol = capColors[c.variant] || '#ef4444';
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(c.x + 11, cy + 16, 12, 15);
          ctx.fillStyle = capCol;
          ctx.beginPath();
          ctx.arc(c.x + 17, cy + 16, 15, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(c.x + 10, cy + 11, 2.5, 0, Math.PI * 2);
          ctx.arc(c.x + 24, cy + 11, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('?', c.x + 17, cy + 25);
        } else {
          ctx.font = '28px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          ctx.shadowBlur = 12;
          ctx.shadowColor = c.glow || (c.type === 'flower' ? '#ec4899'
            : (c.type === 'mushroom' ? '#eab308'
            : (c.type === 'algo_chip' ? '#38bdf8'
            : '#22c55e')));

          ctx.fillText(c.icon, c.x + c.w / 2, cy + c.h / 2);
        }
        ctx.restore();
      }
    }
  }

  renderGoal(ctx) {
    const g = this.goal;
    ctx.save();

    if (g.type === 'spaceship' || g.type === 'spaceship_storm') {
      const drawY = g.y + (this.isTakingOff ? this.shipOffsetY : 0);
      const pulse = Math.sin(Date.now() / 150) * 4;

      // Cuerpo del cohete espacial
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(g.x + 10, drawY + 20, 50, 100, 15);
      ctx.fill();

      // Borde metálico
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Cúpula / Punta roja del cohete
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(g.x + 35, drawY - 15);
      ctx.lineTo(g.x + 60, drawY + 20);
      ctx.lineTo(g.x + 10, drawY + 20);
      ctx.fill();

      // Ventana circular de la cabina
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(g.x + 35, drawY + 50, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(g.x + 35, drawY + 50, 8, 0, Math.PI * 2);
      ctx.fill();

      // Si Bity ya subió a la nave, mostrar sus ojos en la cabina
      if (this.isTakingOff) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(g.x + 30, drawY + 48, 3, 4);
        ctx.fillRect(g.x + 37, drawY + 48, 3, 4);
      }

      // Aletas laterales
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(g.x + 10, drawY + 90);
      ctx.lineTo(g.x - 6, drawY + 120);
      ctx.lineTo(g.x + 10, drawY + 120);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(g.x + 60, drawY + 90);
      ctx.lineTo(g.x + 76, drawY + 120);
      ctx.lineTo(g.x + 60, drawY + 120);
      ctx.fill();

      // Fuego de los propulsores
      const flameH = this.isTakingOff ? 55 + Math.random() * 20 : 25 + pulse;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(g.x + 18, drawY + 120);
      ctx.lineTo(g.x + 35, drawY + 120 + flameH);
      ctx.lineTo(g.x + 52, drawY + 120);
      ctx.fill();

      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(g.x + 24, drawY + 120);
      ctx.lineTo(g.x + 35, drawY + 120 + flameH * 0.65);
      ctx.lineTo(g.x + 46, drawY + 120);
      ctx.fill();

      // Letrero NAVE DE BITY
      if (!this.isTakingOff) {
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 13px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(this.isGradeOne ? 'NAVE DE BITY' : 'Nave de Bity', g.x + 35, drawY - 25);
      }

    } else if (g.type === 'airlock') {
      // Compuerta de extracción de fábrica (Nivel 2)
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(g.x, g.y + 20, g.w, g.h - 20);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(g.x + 8, g.y + 28, g.w - 16, g.h - 36);

      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🚪', g.x + g.w / 2, g.y + 70);

      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 12px Fredoka, sans-serif';
      ctx.fillText(this.isGradeOne ? 'SALIDA' : 'Salida', g.x + g.w / 2, g.y + 12);

    } else if (g.type === 'forest_arch') {
      // Arco mágico del bosque con farol iluminado
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(g.x + 6, g.y + 24, 14, g.h - 24);
      ctx.fillRect(g.x + g.w - 20, g.y + 24, 14, g.h - 24);
      ctx.beginPath();
      ctx.roundRect(g.x, g.y + 14, g.w, 22, 8);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(g.x + 2, g.y + 12, g.w - 4, 6);
      const glow = 0.45 + Math.sin(Date.now() / 220) * 0.2;
      ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
      ctx.beginPath();
      ctx.arc(g.x + g.w / 2, g.y + 72, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏡', g.x + g.w / 2, g.y + 82);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 12px Fredoka, sans-serif';
      ctx.fillText(this.isGradeOne ? 'META BOSQUE' : 'Meta del Bosque', g.x + g.w / 2, g.y + 4);

    } else if (g.type === 'beach_lighthouse') {
      // Faro costero con luz brillante
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(g.x + 18, g.y + 32, 38, g.h - 32);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(g.x + 18, g.y + 52, 38, 18);
      ctx.fillRect(g.x + 18, g.y + 92, 38, 18);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(g.x + 12, g.y + 24, 50, 10);
      const beamAlpha = 0.3 + Math.sin(Date.now() / 250) * 0.15;
      ctx.fillStyle = `rgba(253, 224, 71, ${beamAlpha})`;
      ctx.beginPath();
      ctx.moveTo(g.x + 37, g.y + 18);
      ctx.lineTo(g.x - 45, g.y + 4);
      ctx.lineTo(g.x - 45, g.y + 38);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(g.x + 37, g.y + 18, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.isGradeOne ? 'FARO META' : 'Faro Meta', g.x + g.w / 2, g.y - 2);

    } else {
      // Plataforma con bandera (Nivel 1)
      ctx.fillStyle = '#334155';
      ctx.fillRect(g.x - 10, g.y + g.h - 16, g.w + 20, 16);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(g.x - 10, g.y + g.h - 16, g.w + 20, 4);

      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(g.x + 16, g.y + 20, 6, g.h - 36);

      const wave = Math.sin(Date.now() / 250) * 4;
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(g.x + 22, g.y + 20);
      ctx.lineTo(g.x + 65 + wave, g.y + 35);
      ctx.lineTo(g.x + 22, g.y + 50);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏁', g.x + 40, g.y + 38);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 14px Fredoka, sans-serif';
      ctx.fillText(this.isGradeOne ? 'META' : 'Meta', g.x + 20, g.y + 10);
    }

    ctx.restore();
  }

  renderEnemies(ctx) {
    for (const en of this.enemies) {
      if (en.type === 'ground') {
        ctx.save();
        ctx.translate(en.x, en.y);
        if (en.facing === 'left') {
          ctx.scale(-1, 1);
          ctx.translate(-en.w, 0);
        }

        const bodyColor = this.theme === 'alien_planet' ? '#7e22ce' : (this.theme === 'factory' ? '#b45309' : '#dc2626');
        const eyeColor = this.theme === 'alien_planet' ? '#38bdf8' : '#fef08a';

        // Cuerpo robótico
        ctx.fillStyle = bodyColor;
        ctx.fillRect(4, 12, 30, 20);
        ctx.fillStyle = eyeColor;
        ctx.fillRect(20, 16, 10, 4);

        // Orugas con ruedas giratorias animadas
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(2, 32, 34, 8);
        ctx.fillStyle = '#64748b';
        const wheelRoll = Math.floor(Date.now() / 90) % 4;
        for (let wx = 6; wx < 32; wx += 8) {
          ctx.fillRect(wx + (wheelRoll % 2), 34, 4, 4);
        }

        // Antena pulsante
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(16, 4, 3, 8);
        const antGlow = Math.sin(Date.now() / 140) * 0.35 + 0.65;
        ctx.fillStyle = `rgba(239, 68, 68, ${antGlow})`;
        ctx.beginPath();
        ctx.arc(17.5, 4, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

      } else if (en.type === 'drone') {
        ctx.save();
        ctx.translate(en.x, en.y);

        // Cono de escaneo luminoso hacia abajo
        const sweep = Math.sin(Date.now() / 350) * 8;
        const scanGrad = ctx.createLinearGradient(20, 28, 20 + sweep, 110);
        scanGrad.addColorStop(0, 'rgba(239, 68, 68, 0.35)');
        scanGrad.addColorStop(1, 'rgba(239, 68, 68, 0.0)');
        ctx.fillStyle = scanGrad;
        ctx.beginPath();
        ctx.moveTo(16, 28);
        ctx.lineTo(24, 28);
        ctx.lineTo(38 + sweep, 110);
        ctx.lineTo(2 + sweep, 110);
        ctx.closePath();
        ctx.fill();

        // Hélices animadas con desenfoque de rotación
        const propOffset = Math.sin(Date.now() / 25) * 8;
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(4 - propOffset / 2, 2, 12 + propOffset, 3);
        ctx.fillRect(26 - propOffset / 2, 2, 12 + propOffset, 3);

        const droneColor = this.theme === 'alien_planet' ? '#9333ea' : (this.theme === 'factory' ? '#d97706' : '#4f46e5');
        ctx.fillStyle = droneColor;
        ctx.beginPath();
        ctx.roundRect(4, 10, 34, 18, 6);
        ctx.fill();

        // Lente roja de observación
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(18, 15, 6, 4);

        ctx.restore();

      } else if (en.type === 'wolf') {
        // Perro / lobo del bosque con patas animadas, orejas y cola
        ctx.save();
        ctx.translate(en.x, en.y);
        if (en.facing === 'left') {
          ctx.scale(-1, 1);
          ctx.translate(-en.w, 0);
        }

        const isPaused = en.pauseTimer && en.pauseTimer > 0;
        const step = isPaused ? 0 : Math.sin(en.stepPhase || 0) * 4;

        // Cola
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(4, 18);
        ctx.lineTo(-4, 12 + (isPaused ? Math.sin(Date.now() / 120) * 3 : 0));
        ctx.stroke();

        // Patas animadas
        ctx.fillStyle = '#475569';
        ctx.fillRect(8 + step, 24, 5, 10);
        ctx.fillRect(15 - step, 24, 5, 10);
        ctx.fillRect(27 + step, 24, 5, 10);
        ctx.fillRect(34 - step, 24, 5, 10);

        // Cuerpo
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.roundRect(4, 12, 32, 15, 6);
        ctx.fill();

        // Cabeza, orejas y hocico
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.roundRect(28, 6, 16, 14, 5);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(30, 7);
        ctx.lineTo(33, 0);
        ctx.lineTo(36, 7);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(42, 12, 4, 4);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(36, 10, 3, 3);

        ctx.restore();

      } else if (en.type === 'bat') {
        // Murciélago con alas batiendo en lo alto del bosque
        ctx.save();
        ctx.translate(en.x + en.w / 2, en.y + en.h / 2);
        const flap = Math.sin(en.wingPhase || 0) * 11;

        // Alas oscuras articuladas
        ctx.fillStyle = '#3b0764';
        ctx.beginPath();
        ctx.moveTo(-4, 0);
        ctx.quadraticCurveTo(-16, -16 + flap, -22, 4 + flap * 0.5);
        ctx.lineTo(-6, 5);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(4, 0);
        ctx.quadraticCurveTo(16, -16 + flap, 22, 4 + flap * 0.5);
        ctx.lineTo(6, 5);
        ctx.closePath();
        ctx.fill();

        // Cuerpo y ojos brillantes
        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.ellipse(0, 2, 7, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-4, -2, 2.5, 2.5);
        ctx.fillRect(1.5, -2, 2.5, 2.5);

        ctx.restore();

      } else if (en.type === 'crab') {
        // Cangrejo caminando en la arena con tenazas móviles
        ctx.save();
        ctx.translate(en.x + en.w / 2, en.y + en.h / 2);
        const clawLift = Math.sin(en.clawPhase || 0) * 4;

        // Patas
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 2.5;
        for (let lx = -13; lx <= 13; lx += 8) {
          ctx.beginPath();
          ctx.moveTo(lx, 4);
          ctx.lineTo(lx + (lx < 0 ? -5 : 5), 14);
          ctx.stroke();
        }
        // Tenazas arriba
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(-15, -6 + clawLift, 6, 0, Math.PI * 2);
        ctx.arc(15, -6 - clawLift, 6, 0, Math.PI * 2);
        ctx.fill();
        // Caparazón rojo
        ctx.beginPath();
        ctx.ellipse(0, 2, 15, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        // Ojos saltones
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-5, -9, 3.5, 0, Math.PI * 2);
        ctx.arc(5, -9, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-6, -10, 2, 2);
        ctx.fillRect(4, -10, 2, 2);

        ctx.restore();

      } else if (en.type === 'turtle') {
        // Tortuga marina caminando por la arena
        ctx.save();
        ctx.translate(en.x, en.y);
        if (en.facing === 'left') {
          ctx.scale(-1, 1);
          ctx.translate(-en.w, 0);
        }
        const flipper = Math.sin(en.stepPhase || 0) * 3;
        // Aletas/patas
        ctx.fillStyle = '#15803d';
        ctx.fillRect(8 + flipper, 22, 8, 9);
        ctx.fillRect(26 - flipper, 22, 8, 9);
        // Cabeza verde
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.roundRect(33, 12, 12, 10, 5);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(40, 15, 2.5, 2.5);
        // Caparazón con patrón
        ctx.fillStyle = '#854d0e';
        ctx.beginPath();
        ctx.arc(20, 23, 17, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#ca8a04';
        ctx.beginPath();
        ctx.arc(20, 15, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

      } else if (en.type === 'seagull') {
        // Gaviota volando con alas animadas
        ctx.save();
        ctx.translate(en.x + en.w / 2, en.y + en.h / 2);
        if (en.facing === 'left') ctx.scale(-1, 1);
        const flap = Math.sin(en.wingPhase || 0) * 10;

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-2, -2);
        ctx.quadraticCurveTo(-12, -16 + flap, -19, -2 + flap * 0.6);
        ctx.moveTo(2, -2);
        ctx.quadraticCurveTo(10, -16 + flap, 17, -2 + flap * 0.6);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, 2, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(12, 0, 7, 4);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(7, -1, 2.5, 2.5);

        ctx.restore();
      }
    }
  }

  renderBity(ctx) {
    if (this.isTakingOff) return; // Si Bity abordó la nave, se muestra dentro de ella
    const p = this.player;

    ctx.save();
    ctx.translate(p.x, p.y);

    if (p.invulnerable > 0 && Math.floor(Date.now() / 70) % 2 === 0) {
      ctx.globalAlpha = 0.35;
    }

    if (p.facing === 'left') {
      ctx.scale(-1, 1);
      ctx.translate(-p.w, 0);
    }

    // Aura rojiza tras recibir daño
    if (p.invulnerable > 45) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
      ctx.beginPath();
      ctx.arc(p.w / 2, p.h / 2, 28, 0, Math.PI * 2);
      ctx.fill();
    }

    // 1. Antena
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(15, 0, 4, 8);
    const glow = Math.sin(Date.now() / 150) * 0.3 + 0.7;
    ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
    ctx.beginPath();
    ctx.arc(17, 2, 4, 0, Math.PI * 2);
    ctx.fill();

    // 2. Cabeza robótica (con balanceo al caminar, identidad original intacta)
    const headBob = p.grounded && (this.keys.left || this.keys.right) ? Math.sin(p.walkFrame * 2) * 1.5 : 0;
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.roundRect(4, 8 + headBob, 26, 18, 6);
    ctx.fill();

    // Visor
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(7, 11 + headBob, 20, 11, 3);
    ctx.fill();

    // Ojos LED cyan
    ctx.fillStyle = '#38bdf8';
    const eyeY = (!p.grounded && p.vy >= 0) ? 15 + headBob : 14 + headBob;
    ctx.fillRect(11, eyeY, 4, 5);
    ctx.fillRect(19, eyeY, 4, 5);

    // Gorro rojo de Papá Noel con borde blanco y pompón sobre la cabeza
    ctx.fillStyle = '#d42426';
    ctx.beginPath();
    ctx.moveTo(4, 9 + headBob);
    ctx.lineTo(30, 9 + headBob);
    ctx.lineTo(10, -2 + headBob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(3, 7 + headBob, 28, 3.5);
    ctx.beginPath();
    ctx.arc(9, -2 + headBob, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // 3. Torso con detalles navideños
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(5, 26, 24, 13, 4);
    ctx.fill();

    // Núcleo energético central con marco verde y dorado
    ctx.fillStyle = '#165b33';
    ctx.fillRect(13, 29, 8, 7);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(15, 30, 4, 5);

    // Bufanda navideña roja, verde y dorada en el cuello
    ctx.fillStyle = '#d42426';
    ctx.fillRect(4, 24 + headBob * 0.5, 26, 4);
    ctx.fillStyle = '#165b33';
    ctx.fillRect(10, 24 + headBob * 0.5, 4, 4);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(18, 24 + headBob * 0.5, 4, 4);
    ctx.fillStyle = '#d42426';
    ctx.fillRect(22, 27 + headBob * 0.5, 4, 7);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(22, 32 + headBob * 0.5, 4, 1.5);

    // 4. Piernas / Orugas y llamas propulsoras en salto
    if (!p.grounded && p.vy < 0) {
      // Salto ascendente: propulsores activados bajo las orugas
      const flameH = 9 + Math.random() * 6;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(8, 44);
      ctx.lineTo(17, 44 + flameH);
      ctx.lineTo(26, 44);
      ctx.fill();

      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(11, 44);
      ctx.lineTo(17, 44 + flameH * 0.6);
      ctx.lineTo(23, 44);
      ctx.fill();

      // Orugas plegadas
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(8, 39, 6, 5);
      ctx.fillRect(20, 39, 6, 5);
    } else if (!p.grounded && p.vy >= 0) {
      // Caída: postura amortiguada
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(7, 39, 6, 7);
      ctx.fillRect(21, 39, 6, 7);
    } else {
      // Caminata / parada sobre suelo
      const legSwing = Math.sin(p.walkFrame) * 4;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(8, 39, 6, 7 + legSwing);
      ctx.fillRect(20, 39, 6, 7 - legSwing);
    }

    ctx.restore();
  }

  renderEffects(ctx) {
    for (const pt of this.particles) {
      ctx.save();
      ctx.globalAlpha = pt.life;
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      ctx.restore();
    }

    for (const ft of this.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = ft.alpha;
      ctx.font = 'bold 15px Fredoka, sans-serif';
      ctx.fillStyle = ft.color;
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 4;
      ctx.textAlign = 'center';
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  // ========================================================
  // HUD Y ACTUALIZACIONES DE ESTADO
  // ========================================================

  updateHud() {
    // Vidas
    const heartsEl = document.getElementById('plat-hearts-display');
    if (heartsEl) {
      heartsEl.textContent = '❤️'.repeat(this.lives) + '🖤'.repeat(this.maxLives - this.lives);
    }

    // Cronómetro general
    const timerDigits = document.getElementById('plat-timer-digits');
    const timerBox = document.getElementById('plat-timer-container');
    if (timerDigits) {
      const min = Math.floor(this.timeRemaining / 60);
      const sec = this.timeRemaining % 60;
      timerDigits.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    }
    if (timerBox) {
      if (this.timeRemaining <= 15) {
        timerBox.className = 'plat-hud-timer-box timer-danger';
      } else if (this.timeRemaining <= 45) {
        timerBox.className = 'plat-hud-timer-box timer-warning';
      } else {
        timerBox.className = 'plat-hud-timer-box';
      }
    }

    // Puntaje
    const scoreVal = document.getElementById('plat-score-val');
    if (scoreVal) {
      scoreVal.textContent = this.score;
    }

    // Nombre del nivel y pasos
    const nameEl = document.getElementById('plat-hud-level-name');
    if (nameEl) {
      nameEl.textContent = this.levelName;
    }

    const stepsTrack = document.getElementById('plat-level-steps-track');
    if (stepsTrack) {
      stepsTrack.innerHTML = `
        <span class="step-dot ${this.currentLevelIndex === 1 ? 'active' : (this.completedLevels.includes(1) ? 'done' : '')}">1</span>
        <span class="step-dot ${this.currentLevelIndex === 2 ? 'active' : (this.completedLevels.includes(2) ? 'done' : (this.unlockedLevel >= 2 ? 'unlocked' : 'locked'))}">2</span>
        <span class="step-dot ${this.currentLevelIndex === 3 ? 'active' : (this.completedLevels.includes(3) ? 'done' : (this.unlockedLevel >= 3 ? 'unlocked' : 'locked'))}">3</span>
        <span class="step-dot ${this.currentLevelIndex === 4 ? 'active' : (this.completedLevels.includes(4) ? 'done' : 'unlocked')}" title="El Bosque Misterioso">4</span>
        <span class="step-dot ${this.currentLevelIndex === 5 ? 'active' : (this.completedLevels.includes(5) ? 'done' : 'unlocked')}" title="Aventura en la Playa">5</span>
      `;
    }

    // Badges de coleccionables
    const bFlower = document.getElementById('badge-obj-flower');
    const bMushroom = document.getElementById('badge-obj-mushroom');
    const bAlgo = document.getElementById('badge-obj-algo');
    const bBattery = document.getElementById('badge-obj-battery');

    if (bFlower) {
      bFlower.textContent = this.currentLevelIndex === 4 ? '🍄' : (this.currentLevelIndex === 5 ? '🌟' : '🌸');
      bFlower.className = this.questionsAnswered.flower ? 'plat-badge-done' : 'plat-badge-pending';
    }
    if (bMushroom) {
      bMushroom.textContent = this.currentLevelIndex === 5 ? '🪨' : '🍄';
      bMushroom.className = this.questionsAnswered.mushroom ? 'plat-badge-done' : 'plat-badge-pending';
    }
    if (bAlgo) {
      if (this.currentLevelIndex >= 2) {
        bAlgo.style.display = 'inline-flex';
        bAlgo.textContent = this.currentLevelIndex === 4 ? '🍄' : (this.currentLevelIndex === 5 ? '🧭' : '🧩');
        bAlgo.className = this.questionsAnswered.mushroom2 ? 'plat-badge-done' : 'plat-badge-pending';
      } else {
        bAlgo.style.display = 'none';
      }
    }
    if (bBattery) {
      bBattery.textContent = this.currentLevelIndex === 4 ? '🍄' : (this.currentLevelIndex === 5 ? '🐚' : '🔋');
      bBattery.className = this.questionsAnswered.math ? 'plat-badge-done' : 'plat-badge-pending';
    }
  }

  // ========================================================
  // GESTIÓN DE MODALES: BRIEFING, SELECTOR, PREGUNTAS Y VICTORIAS
  // ========================================================

  showModal(htmlContent) {
    if (!this.modalOverlay || !this.modalContent) return;
    this.stopStormAmbience();
    this.modalContent.innerHTML = htmlContent;
    this.modalOverlay.style.display = 'flex';
  }

  hideModal() {
    if (!this.modalOverlay) return;
    this.modalOverlay.style.display = 'none';
    this.isPausedForModal = false;
    if (this.currentLevelIndex === 3 && this.soundEnabled && this.isRunning && !this.isGameOver && !this.isVictory) {
      this.startStormAmbience();
    }
  }

  showBriefingModal() {
    this.isPausedForModal = true;
    this.isRunning = false;

    const title = this.isGradeOne
      ? `🎮 NIVEL ${this.currentLevelIndex}: ${this.levelName.toUpperCase()}`
      : `🎮 Nivel ${this.currentLevelIndex}: ${this.levelName}`;

    let levelGoalDesc = '';
    if (this.currentLevelIndex === 1) {
      levelGoalDesc = this.isGradeOne
        ? '¡APRENDÉ A CONTROLAR A BITY! SALTÁ LOS PRIMEROS POZOS Y RESPONDÉ LAS PREGUNTAS PARA LLEGAR A LA META.'
        : '¡Familiarizate con los controles! Saltá las plataformas, esquivá al robot y respondé las preguntas.';
    } else if (this.currentLevelIndex === 2) {
      levelGoalDesc = this.isGradeOne
        ? '¡LA FÁBRICA MECÁNICA EXIGE MÁS ATENCIÓN! SUBITE A LAS PLATAFORMAS MÓVILES Y CUIDÁ TUS VIDAS.'
        : '¡Mayor desafío! Calculá tus saltos sobre las plataformas móviles y anticipá los movimientos de los drones.';
    } else if (this.currentLevelIndex === 3) {
      levelGoalDesc = this.isGradeOne
        ? '¡EL DESAFÍO CUMBRE! RECORRÉ LAS 5 ZONAS DEL PLANETA BAJO LA TORMENTA CÓSMICA, ESQUIVÁ LOS CAMPOS ELÉCTRICOS Y DESPEGÁ EN SU NAVE.'
        : '¡Misión final! Recorré las 5 zonas del planeta bajo la tormenta cósmica, superá los campos eléctricos y despegá en la nave.';
    } else if (this.currentLevelIndex === 4) {
      levelGoalDesc = this.isGradeOne
        ? '¡EXPLORÁ EL BOSQUE MISTERIOSO! ESQUIVÁ LOBOS Y MURCIÉLAGOS, Y TOCÁ LOS HONGOS ESPECIALES PARA RESPONDER SOBRE REPETICIONES EN 60 SEGUNDOS.'
        : '¡Adentrate en el Bosque Misterioso! Esquivá los animales del bosque y tocá los hongos especiales para resolver desafíos de REPETICIONES antes de los 60 segundos.';
    } else {
      levelGoalDesc = this.isGradeOne
        ? '¡AVENTURA EN LA PLAYA! CUIDADO CON LOS CANGREJOS, TORTUGAS Y GAVIOTAS. TOCÁ LAS ESTRELLAS Y CARACOLAS PARA RESPONDER SOBRE REPETICIONES.'
        : '¡Disfrutá la Aventura en la Playa! Saltá entre islas y muelles esquivando animales costeros, y resolvé desafíos de REPETICIONES con 60 segundos de tiempo.';
    }

    const briefingHeroIcon = this.currentLevelIndex === 5 ? '🏖️'
      : (this.currentLevelIndex === 4 ? '🌲'
      : (this.currentLevelIndex === 3 ? '🚀'
      : (this.currentLevelIndex === 2 ? '🏭' : '🌿')));

    const html = `
      <div class="plat-briefing-card">
        <div class="plat-briefing-icon">${briefingHeroIcon} 🤖</div>
        <h2 class="plat-modal-title">${title}</h2>
        <p class="plat-briefing-desc">${levelGoalDesc}</p>

        <div class="plat-rules-grid">
          <div class="plat-rule-item">
            <span class="plat-rule-icon">❤️</span>
            <div>
              <strong>${this.isGradeOne ? '3 VIDAS' : '3 Vidas'}</strong>
              <p>${this.isGradeOne ? 'CUIDÁ A BITY DE LOS POZOS Y ENEMIGOS.' : 'Cuidá a Bity de los peligros del escenario.'}</p>
            </div>
          </div>
          <div class="plat-rule-item">
            <span class="plat-rule-icon">⏱️</span>
            <div>
              <strong>${this.isGradeOne ? `${Math.round(this.timeLimitSeconds / 60)} MINUTOS` : `${Math.round(this.timeLimitSeconds / 60)} Minutos`}</strong>
              <p>${this.isGradeOne ? 'EL TIEMPO COMIENZA AL TOCAR EL BOTÓN VERDE.' : 'El cronómetro comenzará al iniciar la misión.'}</p>
            </div>
          </div>
          <div class="plat-rule-item">
            <span class="plat-rule-icon">🎯</span>
            <div>
              <strong>${this.currentLevelIndex >= 4 ? (this.isGradeOne ? 'REPETICIONES (60S)' : 'Repeticiones (60s)') : (this.isGradeOne ? 'PREGUNTAS VARIADAS' : 'Preguntas Dinámicas')}</strong>
              <p>${this.currentLevelIndex >= 4 ? (this.isGradeOne ? 'CADA OBJETO ESPECIAL DA 60 SEGUNDOS PARA RESPONDER.' : 'Cada desafío especial tiene un reloj de 60 segundos.') : (this.isGradeOne ? 'RECOGÉ OBJETOS PARA RESPONDER EJERCICIOS.' : 'Banco aleatorio de preguntas según tu grado.')}</p>
            </div>
          </div>
        </div>

        <div class="plat-actions-row">
          <button type="button" class="btn-plat-start" id="btn-start-platformer-mission">
            🚀 ${this.isGradeOne ? '¡COMENZAR NIVEL!' : '¡Comenzar nivel!'}
          </button>
          <button type="button" class="btn-plat-replay" id="btn-open-levels-menu" style="background:#475569;">
            🗺️ ${this.isGradeOne ? 'VER NIVELES' : 'Ver niveles'}
          </button>
        </div>
      </div>
    `;

    this.showModal(html);

    const btnStart = document.getElementById('btn-start-platformer-mission');
    if (btnStart) {
      btnStart.onclick = () => {
        this.playSound('fanfare');
        this.isStarted = true;
        this.isRunning = true;
        this.hideModal();
        this.startGlobalTimer();
        if (this.currentLevelIndex === 3 && this.soundEnabled) {
          this.startStormAmbience();
        }
      };
    }

    const btnLevels = document.getElementById('btn-open-levels-menu');
    if (btnLevels) {
      btnLevels.onclick = () => {
        this.showLevelSelectModal();
      };
    }
  }

  showLevelSelectModal() {
    this.isPausedForModal = true;
    this.isRunning = false;

    const modalTitle = this.isGradeOne ? '🗺️ SELECCIÓN DE NIVELES' : '🗺️ Selección de Niveles';

    const levelsInfo = [
      {
        num: 1,
        name: this.isGradeOne ? 'NIVEL 1: EL VALLE DE LOS ROBOTS' : 'Nivel 1: El valle de los robots',
        icon: '🌿',
        illustration: '🤖🌱🏁',
        themeClass: 'theme-valley',
        desc: this.isGradeOne ? 'APRENDIZAJE Y FAMILIARIZACIÓN' : 'Aprendizaje y familiarización inicial'
      },
      {
        num: 2,
        name: this.isGradeOne ? 'NIVEL 2: LA FÁBRICA MECÁNICA' : 'Nivel 2: La fábrica mecánica',
        icon: '🏭',
        illustration: '⚙️🔧🚪',
        themeClass: 'theme-factory',
        desc: this.isGradeOne ? 'PLATAFORMAS MÓVILES Y MÁS ENEMIGOS' : 'Plataformas móviles y desafíos industriales'
      },
      {
        num: 3,
        name: this.isGradeOne ? 'NIVEL 3: EL PLANETA DE BITY' : 'Nivel 3: El planeta de Bity',
        icon: '🚀',
        illustration: '⚡🪐🚀',
        themeClass: 'theme-planet',
        desc: this.isGradeOne ? 'DESAFÍO FINAL Y NAVE ESPACIAL' : 'Desafío final con precisión y nave estelar'
      },
      {
        num: 4,
        name: this.isGradeOne ? 'EL BOSQUE MISTERIOSO' : 'El Bosque Misterioso',
        icon: '🌲',
        illustration: '🌲🐺🦇🍄',
        themeClass: 'theme-forest',
        desc: this.isGradeOne ? 'HONGOS MÁGICOS, LOBOS, MURCIÉLAGOS Y REPETICIONES (60S)' : 'Senderos arbolados, animales animados y hongos con retos de Repeticiones'
      },
      {
        num: 5,
        name: this.isGradeOne ? 'AVENTURA EN LA PLAYA' : 'Aventura en la Playa',
        icon: '🏖️',
        illustration: '🌴🦀🐢🐚',
        themeClass: 'theme-beach',
        desc: this.isGradeOne ? 'MAR CON OLAS, CANGREJOS, TORTUGAS Y REPETICIONES (60S)' : 'Islas soleadas, cangrejos, tortugas, gaviotas y desafíos de Repeticiones'
      }
    ];

    let cardsHtml = '';
    for (const lvl of levelsInfo) {
      const isUnlocked = lvl.num >= 4 ? true : lvl.num <= this.unlockedLevel;
      const isCompleted = this.completedLevels.includes(lvl.num);
      const isCurrent = lvl.num === this.currentLevelIndex;

      let badgeText = isCompleted ? '⭐ COMPLETADO' : (isUnlocked ? '🟢 DISPONIBLE' : '🔒 BLOQUEADO');
      if (!this.isGradeOne) {
        badgeText = isCompleted ? '⭐ Completado' : (isUnlocked ? '🟢 Disponible' : '🔒 Bloqueado');
      }

      cardsHtml += `
        <div class="plat-lvl-select-card ${lvl.themeClass} ${isUnlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}" data-lvl="${lvl.num}">
          <div class="plat-lvl-card-top">
            <span class="plat-lvl-icon">${lvl.icon}</span>
            <span class="plat-lvl-status-tag ${isUnlocked ? 'tag-unlocked' : 'tag-locked'}">${badgeText}</span>
          </div>
          <div class="plat-lvl-illustration">${lvl.illustration}</div>
          <h4 class="plat-lvl-title">${lvl.name}</h4>
          <p class="plat-lvl-desc">${lvl.desc}</p>
          <button type="button" class="btn-plat-play-lvl" ${isUnlocked ? '' : 'disabled'}>
            ${isUnlocked ? (this.isGradeOne ? 'JUGAR ESTE NIVEL' : 'Jugar este nivel') : '🔒 Bloqueado'}
          </button>
        </div>
      `;
    }

    const html = `
      <div class="plat-levels-modal-card">
        <h2 class="plat-modal-title">${modalTitle}</h2>
        <p class="plat-briefing-desc">${this.isGradeOne ? 'ELEGÍ UN ESCENARIO PARA JUGAR CON BITY:' : 'Elegí un escenario para explorar con Bity (Bosque y Playa disponibles desde el inicio):'}</p>

        <div class="plat-lvl-grid">
          ${cardsHtml}
        </div>

        <button type="button" class="btn-plat-replay" id="btn-close-levels-modal" style="margin-top:16px;">
          ⬅️ ${this.isGradeOne ? 'VOLVER A LA PARTIDA' : 'Volver a la partida'}
        </button>
      </div>
    `;

    this.showModal(html);

    const cards = this.modalContent.querySelectorAll('.plat-lvl-select-card.unlocked');
    cards.forEach(card => {
      card.onclick = () => {
        const lvlNum = parseInt(card.getAttribute('data-lvl'));
        if (lvlNum && (lvlNum >= 4 || lvlNum <= this.unlockedLevel)) {
          this.switchLevel(lvlNum);
        }
      };
    });

    const btnClose = document.getElementById('btn-close-levels-modal');
    if (btnClose) {
      btnClose.onclick = () => {
        if (this.isStarted && !this.isGameOver && !this.isVictory) {
          this.hideModal();
          this.isRunning = true;
        } else {
          this.showBriefingModal();
        }
      };
    }
  }

  switchLevel(levelNum) {
    this.stopStormAmbience();
    this.stopGlobalTimer();
    this.stopMathTimer();
    this.isTakingOff = false;
    this.takeoffTimer = 0;
    this.shipOffsetY = 0;
    this.loadLevelConfig(levelNum);
    this.mount();
    this.updateHud();
    this.showBriefingModal();
  }

  showStandardQuestionModal(questionObj, item) {
    // Si no vino pregunta desde el banco, generar fallback de emergencia
    const q = questionObj || {
      id: 'fallback_q',
      question: this.isGradeOne ? '¿QUÉ ES UNA INSTRUCCIÓN?' : '¿Qué es una instrucción?',
      options: [
        { label: 'A', text: this.isGradeOne ? 'A. UNA ORDEN CLARA QUE DICE QUÉ HACER.' : 'A. Una orden clara que dice qué hacer.', isCorrect: true },
        { label: 'B', text: this.isGradeOne ? 'B. UN COLOR EN LA PANTALLA.' : 'B. Un color en la pantalla.', isCorrect: false },
        { label: 'C', text: this.isGradeOne ? 'C. UN CABLE APAGADO.' : 'C. Un cable apagado.', isCorrect: false }
      ],
      explanation: 'Una instrucción le indica a la computadora qué acción específica realizar.'
    };

    const timedSeconds = (typeof item === 'object' && item.timedSeconds) ? item.timedSeconds : 0;

    const badgeIcon = (typeof item === 'object' && item.icon)
      ? item.icon
      : (q.category === 'algoritmos' ? '🧩' : (q.category === 'programacion' ? '🍄' : '🌸'));

    const isRepeticionesCat = q.category === 'repeticiones_bosque' || q.category === 'repeticiones_playa';
    const catLabel = isRepeticionesCat
      ? (this.isGradeOne ? 'REPETICIONES' : 'Repeticiones')
      : (q.category === 'algoritmos'
        ? (this.isGradeOne ? 'ALGORITMOS' : 'Algoritmos')
        : (q.category === 'programacion'
          ? (this.isGradeOne ? 'PROGRAMACIÓN' : 'Programación')
          : (this.isGradeOne ? 'INSTRUCCIONES' : 'Instrucciones')));

    const codeBlockHtml = q.codeSnippet
      ? `<pre class="plat-q-code">${q.codeSnippet.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`
      : '';

    const timerHeaderHtml = timedSeconds > 0
      ? `
          <div class="plat-math-countdown-wrap">
            <span class="plat-math-timer-icon">⏳</span>
            <span id="plat-math-timer-digits" class="plat-math-timer-digits">${timedSeconds}s</span>
          </div>
        `
      : `<span style="font-size:0.85rem; color:#94a3b8;">${this.isGradeOne ? `NIVEL ${this.currentLevelIndex}` : `Nivel ${this.currentLevelIndex}`}</span>`;

    const timerBarHtml = timedSeconds > 0
      ? `
        <div class="plat-math-progress-track">
          <div id="plat-math-progress-bar" class="plat-math-progress-bar"></div>
        </div>
      `
      : '';

    const html = `
      <div class="plat-question-card ${timedSeconds > 0 ? 'plat-timed-rep-card' : ''}">
        <div class="plat-q-header">
          <span class="plat-q-badge">${badgeIcon} ${catLabel} · ${this.isGradeOne ? `GRADO ${this.grade}` : `${this.grade}.° Grado`}</span>
          ${timerHeaderHtml}
        </div>
        ${timerBarHtml}
        ${codeBlockHtml}
        <p class="plat-q-enunciado">${q.question}</p>

        <div class="plat-q-options">
          ${q.options.map(opt => `
            <button type="button" class="plat-opt-btn" data-correct="${opt.isCorrect}">
              ${opt.text}
            </button>
          `).join('')}
        </div>
        <div id="plat-q-feedback" class="plat-q-feedback"></div>
      </div>
    `;

    this.showModal(html);
    if (timedSeconds > 0) {
      this.startMathTimer(timedSeconds);
    } else {
      this.activeQuestionResolved = false;
    }
    this.bindQuestionButtons(item, q);
  }

  showMathQuestionModal(questionObj, item) {
    let fallbackMathQ;
    if (this.questionManager && typeof this.questionManager.generateSafeMathQuestion === 'function') {
      const dyn = this.questionManager.generateSafeMathQuestion(this.grade);
      fallbackMathQ = this.questionManager._formatQuestion(dyn, this.isGradeOne);
    } else {
      fallbackMathQ = this.isGradeOne
        ? {
            id: 'fallback_math_g1',
            question: '¡CALCULÁ TU BATERÍA! ¿CUÁNTO ES 5 + 4?',
            options: [
              { label: 'A', text: 'A. 9', isCorrect: true },
              { label: 'B', text: 'B. 7', isCorrect: false },
              { label: 'C', text: 'C. 8', isCorrect: false }
            ],
            explanation: '5 MÁS 4 ES IGUAL A 9.'
          }
        : {
            id: 'fallback_math_std',
            question: '¡Calculá tu batería! ¿Cuánto es 12 + 6?',
            options: [
              { label: 'A', text: 'A. 18', isCorrect: true },
              { label: 'B', text: 'B. 15', isCorrect: false },
              { label: 'C', text: 'C. 20', isCorrect: false }
            ],
            explanation: '12 más 6 es igual a 18.'
          };
    }

    const q = questionObj || fallbackMathQ;

    const html = `
      <div class="plat-question-card plat-math-card">
        <div class="plat-q-header">
          <span class="plat-q-badge plat-q-badge-math">⚡ ${this.isGradeOne ? 'DESAFÍO MATEMÁTICO' : 'Desafío Matemático'}</span>
          <div class="plat-math-countdown-wrap">
            <span class="plat-math-timer-icon">⏳</span>
            <span id="plat-math-timer-digits" class="plat-math-timer-digits">30s</span>
          </div>
        </div>

        <div class="plat-math-progress-track">
          <div id="plat-math-progress-bar" class="plat-math-progress-bar"></div>
        </div>

        <p class="plat-q-enunciado" style="font-size:1.25rem; font-weight:bold; color:#0284c7; margin-top:10px;">${q.question}</p>

        <div class="plat-q-options">
          ${q.options.map(opt => `
            <button type="button" class="plat-opt-btn" data-correct="${opt.isCorrect}">
              ${opt.text}
            </button>
          `).join('')}
        </div>
        <div id="plat-q-feedback" class="plat-q-feedback"></div>
      </div>
    `;

    this.showModal(html);
    this.startMathTimer();
    this.bindQuestionButtons(item || 'battery', q);
  }

  bindQuestionButtons(item, qObj) {
    const btns = this.modalContent.querySelectorAll('.plat-opt-btn');
    const feedbackBox = document.getElementById('plat-q-feedback');

    const itemId = (typeof item === 'object') ? item.id : item;
    const itemType = (typeof item === 'object') ? item.type : item;
    const itemCat = (typeof item === 'object') ? item.cat : (qObj ? qObj.category : item);
    const hasTimer = itemType === 'battery' || itemCat === 'matematica' || (typeof item === 'object' && item.timedSeconds > 0);

    btns.forEach((btn) => {
      btn.onclick = () => {
        if (this.activeQuestionResolved) return;
        this.activeQuestionResolved = true;
        btns.forEach(b => b.disabled = true);
        const isCorrect = btn.getAttribute('data-correct') === 'true';

        if (hasTimer) {
          this.stopMathTimer();
        }

        if (isCorrect) {
          btn.classList.add('opt-correct');
          this.playSound('coin');

          if (itemId === 'c_flower' || itemCat === 'instrucciones') this.questionsAnswered.flower = true;
          else if (itemId === 'c_mush2' || itemCat === 'algoritmos') this.questionsAnswered.mushroom2 = true;
          else if (itemId === 'c_mush' || itemId === 'c_mush1' || itemCat === 'programacion') this.questionsAnswered.mushroom = true;
          else if (itemId === 'c_batt' || itemCat === 'matematica' || itemType === 'battery') this.questionsAnswered.math = true;

          this.score += 20;
          this.updateHud();
          this.createSparkles(this.player.x + this.player.w / 2, this.player.y, '#facc15', 22);

          if (feedbackBox) {
            const bityBadge = typeof getByteAvatarSvg === 'function'
              ? `<span class="plat-q-bity-celebrate">${getByteAvatarSvg('happy')}</span>`
              : '<span class="plat-q-bity-celebrate">🤖🎉</span>';
            feedbackBox.className = 'plat-q-feedback feedback-correct';
            feedbackBox.innerHTML = `${bityBadge}<span>${this.isGradeOne ? '🎉 ¡EXCELENTE! BITY CELEBRA: ' : '🎉 ¡Correcto! ¡Bity celebra! '}${qObj && qObj.explanation ? qObj.explanation : ''}</span>`;
          }

          setTimeout(() => {
            this.hideModal();
          }, 1250);

        } else {
          btn.classList.add('opt-wrong');
          this.playSound('wrong');

          if (feedbackBox) {
            feedbackBox.className = 'plat-q-feedback feedback-wrong';
            feedbackBox.innerHTML = this.isGradeOne
              ? `❌ RESPUESTA INCORRECTA. -1 VIDA. ${qObj && qObj.explanation ? qObj.explanation : ''}`
              : `❌ Respuesta incorrecta. Perdés 1 vida. ${qObj && qObj.explanation ? qObj.explanation : ''}`;
          }

          setTimeout(() => {
            this.hideModal();
            this.takeDamage('wrong_answer');
          }, 1500);
        }
      };
    });
  }

  // ========================================================
  // VICTORIA DE NIVEL Y VICTORIA FINAL DE CAMPAÑA
  // ========================================================

  triggerVictory() {
    if (this.isVictory || this.isGameOver) return;
    this.isVictory = true;
    this.isRunning = false;
    this.stopGlobalTimer();
    this.stopMathTimer();
    this.playSound('fanfare');

    // Desbloquear siguiente nivel
    this.unlockNextLevel();

    const timeUsedSeconds = this.timeLimitSeconds - this.timeRemaining;
    const min = Math.floor(timeUsedSeconds / 60);
    const sec = timeUsedSeconds % 60;
    const timeFormatted = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;

    const maxQuestions = this.currentLevelIndex >= 2 ? 4 : 3;
    const answeredCount = Object.values(this.questionsAnswered).filter(Boolean).length;

    if (this.currentLevelIndex < 3) {
      // ----------------------------------------------------
      // VICTORIA DE NIVEL INTERMEDIO (Nivel 1 o 2)
      // ----------------------------------------------------
      const nextLvlNum = this.currentLevelIndex + 1;
      const title = this.isGradeOne
        ? `🎉 ¡NIVEL ${this.currentLevelIndex} SUPERADO!`
        : `🎉 ¡Nivel ${this.currentLevelIndex} Superado!`;

      const msg = this.isGradeOne
        ? `¡EXCELENTE TRABAJO! COMPLETASTE ${this.levelName.toUpperCase()}. SE HA DESBLOQUEADO EL NIVEL ${nextLvlNum}.`
        : `¡Excelente trabajo! Completaste ${this.levelName}. Ya podés avanzar al Nivel ${nextLvlNum}.`;

      const html = `
        <div class="plat-victory-card">
          <div class="plat-victory-icon">⭐ 🚀</div>
          <h2 class="plat-modal-title plat-title-victory">${title}</h2>
          <p class="plat-victory-desc">${msg}</p>

          <div class="plat-stats-grid">
            <div class="plat-stat-box">
              <span class="plat-stat-icon">⏱️</span>
              <span class="plat-stat-val">${timeFormatted}</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'TIEMPO' : 'Tiempo'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">❤️</span>
              <span class="plat-stat-val">${this.lives} / 3</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'VIDAS' : 'Vidas'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">🎯</span>
              <span class="plat-stat-val">${answeredCount} / ${maxQuestions}</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'PREGUNTAS' : 'Preguntas'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">⭐</span>
              <span class="plat-stat-val">${this.score} pts</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'PUNTAJE' : 'Puntaje'}</span>
            </div>
          </div>

          <div class="plat-actions-row">
            <button type="button" class="btn-plat-finish" id="btn-next-level">
              ▶️ ${this.isGradeOne ? `JUGAR NIVEL ${nextLvlNum}` : `Jugar Nivel ${nextLvlNum}`}
            </button>
            <button type="button" class="btn-plat-replay" id="btn-victory-levels-menu">
              🗺️ ${this.isGradeOne ? 'VER NIVELES' : 'Ver niveles'}
            </button>
            <button type="button" class="btn-plat-start" id="btn-victory-replay-lvl" style="background:#334155;">
              🔄 ${this.isGradeOne ? 'REPETIR' : 'Repetir'}
            </button>
          </div>
        </div>
      `;

      this.showModal(html);

      const btnNext = document.getElementById('btn-next-level');
      if (btnNext) {
        btnNext.onclick = () => {
          this.switchLevel(nextLvlNum);
        };
      }

      const btnMenu = document.getElementById('btn-victory-levels-menu');
      if (btnMenu) {
        btnMenu.onclick = () => {
          this.showLevelSelectModal();
        };
      }

      const btnReplay = document.getElementById('btn-victory-replay-lvl');
      if (btnReplay) {
        btnReplay.onclick = () => {
          this.restartGame();
        };
      }

    } else if (this.currentLevelIndex === 3) {
      // ----------------------------------------------------
      // VICTORIA FINAL DE LA CAMPAÑA (Nivel 3 completado - PANTALLA DE REFLEXIÓN)
      // ----------------------------------------------------
      const html = `
        <div class="plat-victory-card plat-campaign-victory-card plat-reflection-card">
          <!-- Bity celebrando con trofeo y confeti -->
          <div class="plat-celebration-banner">
            <span class="plat-confetti-particle c1">🎄</span>
            <span class="plat-confetti-particle c2">⭐</span>
            <div class="plat-bity-celebrating-avatar" title="¡Bity celebra la victoria!">
              <span class="plat-bity-face" style="width:68px; height:68px; display:inline-flex; align-items:center; justify-content:center;">${typeof getByteAvatarSvg === 'function' ? getByteAvatarSvg('happy') : '🎅🤖'}</span>
              <span class="plat-trophy-badge">🏆</span>
            </div>
            <span class="plat-confetti-particle c3">🎁</span>
            <span class="plat-confetti-particle c4">🚀</span>
          </div>

          <h2 class="plat-modal-title plat-reflection-title">¡MISIÓN CUMPLIDA!</h2>
          <p class="plat-reflection-lead">¡LO LOGRASTE! AYUDASTE A BITY A SUPERAR TODOS LOS DESAFÍOS.</p>

          <div class="plat-classroom-card">
            <div class="plat-classroom-header">
              <span class="plat-classroom-icon">🏫</span>
              <span class="plat-classroom-tag">AHORA CONTÁ EN CLASSROOM:</span>
            </div>
            <p class="plat-classroom-prompt">¿QUÉ APRENDISTE DURANTE ESTA AVENTURA?</p>
          </div>

          <div class="plat-stats-grid">
            <div class="plat-stat-box">
              <span class="plat-stat-icon">⏱️</span>
              <span class="plat-stat-val">${timeFormatted}</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'TIEMPO' : 'Tiempo'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">❤️</span>
              <span class="plat-stat-val">${this.lives} / 3</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'VIDAS' : 'Vidas'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">🎯</span>
              <span class="plat-stat-val">${answeredCount} / ${maxQuestions}</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'PREGUNTAS' : 'Preguntas'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">⭐</span>
              <span class="plat-stat-val">${this.score} pts</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'PUNTAJE' : 'Puntaje'}</span>
            </div>
          </div>

          <div class="plat-actions-row">
            <button type="button" class="btn-plat-finish" id="btn-plat-complete-campaign">
              🏆 ${this.isGradeOne ? 'FINALIZAR DESAFÍO' : 'Finalizar desafío'}
            </button>
            <button type="button" class="btn-plat-replay" id="btn-campaign-levels-menu" style="background:#475569;">
              🗺️ ${this.isGradeOne ? 'VER NIVELES' : 'Ver niveles'}
            </button>
            <button type="button" class="btn-plat-start" id="btn-plat-replay-campaign" style="background:#0284c7;">
              🔄 ${this.isGradeOne ? 'JUGAR DE NUEVO' : 'Jugar de nuevo'}
            </button>
          </div>
        </div>
      `;

      this.showModal(html);

      const btnFinish = document.getElementById('btn-plat-complete-campaign');
      if (btnFinish) {
        btnFinish.onclick = () => {
          this.destroy();
          this.onComplete({
            score: this.score,
            level: 3,
            timeUsed: timeUsedSeconds,
            livesRemaining: this.lives
          });
        };
      }

      const btnLevelsMenu = document.getElementById('btn-campaign-levels-menu');
      if (btnLevelsMenu) {
        btnLevelsMenu.onclick = () => {
          this.showLevelSelectModal();
        };
      }

      const btnReplay = document.getElementById('btn-plat-replay-campaign');
      if (btnReplay) {
        btnReplay.onclick = () => {
          this.switchLevel(1);
        };
      }

    } else {
      // ----------------------------------------------------
      // VICTORIA DE NIVELES TEMÁTICOS NUEVOS (Nivel 4 Bosque / Nivel 5 Playa)
      // ----------------------------------------------------
      const isForest = this.currentLevelIndex === 4;
      const heroIcons = isForest ? '🌲 🍄 🏆' : '🏖️ 🦀 🏆';
      const title = isForest
        ? (this.isGradeOne ? '🎉 ¡BOSQUE MISTERIOSO SUPERADO!' : '🎉 ¡Bosque Misterioso Superado!')
        : (this.isGradeOne ? '🎉 ¡AVENTURA EN LA PLAYA SUPERADA!' : '🎉 ¡Aventura en la Playa Superada!');
      const msg = isForest
        ? (this.isGradeOne ? '¡GENIAL! RECORRISTE EL BOSQUE Y DOMINASTE REPETICIONES. ¿PROBÁS LA PLAYA?' : '¡Excelente recorrido! Superaste los desafíos del bosque. Ahora podés explorar Aventura en la Playa.')
        : (this.isGradeOne ? '¡INCREÍBLE! LLEGASTE AL FARO DE LA PLAYA CON BITY.' : '¡Increíble trabajo! Llegaste al faro de la playa resolviendo los retos de Repeticiones.');

      const html = `
        <div class="plat-victory-card plat-campaign-victory-card">
          <div class="plat-victory-icon">${heroIcons}</div>
          <h2 class="plat-modal-title plat-title-victory">${title}</h2>
          <p class="plat-victory-desc">${msg}</p>

          <div class="plat-stats-grid">
            <div class="plat-stat-box">
              <span class="plat-stat-icon">⏱️</span>
              <span class="plat-stat-val">${timeFormatted}</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'TIEMPO' : 'Tiempo'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">❤️</span>
              <span class="plat-stat-val">${this.lives} / 3</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'VIDAS' : 'Vidas'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">🎯</span>
              <span class="plat-stat-val">${answeredCount} / 4</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'DESAFÍOS' : 'Desafíos'}</span>
            </div>
            <div class="plat-stat-box">
              <span class="plat-stat-icon">⭐</span>
              <span class="plat-stat-val">${this.score} pts</span>
              <span class="plat-stat-label">${this.isGradeOne ? 'PUNTAJE' : 'Puntaje'}</span>
            </div>
          </div>

          <div class="plat-actions-row">
            ${isForest ? `
              <button type="button" class="btn-plat-finish" id="btn-next-level">
                🏖️ ${this.isGradeOne ? 'JUGAR EN LA PLAYA' : 'Jugar Aventura en la Playa'}
              </button>
            ` : `
              <button type="button" class="btn-plat-finish" id="btn-plat-complete-themed">
                🏆 ${this.isGradeOne ? 'FINALIZAR AVENTURA' : 'Finalizar aventura'}
              </button>
            `}
            <button type="button" class="btn-plat-replay" id="btn-victory-levels-menu">
              🗺️ ${this.isGradeOne ? 'VER NIVELES' : 'Ver niveles'}
            </button>
            <button type="button" class="btn-plat-start" id="btn-victory-replay-lvl" style="background:#334155;">
              🔄 ${this.isGradeOne ? 'REPETIR' : 'Repetir'}
            </button>
          </div>
        </div>
      `;

      this.showModal(html);

      const btnNext = document.getElementById('btn-next-level');
      if (btnNext) {
        btnNext.onclick = () => this.switchLevel(5);
      }

      const btnFinishThemed = document.getElementById('btn-plat-complete-themed');
      if (btnFinishThemed) {
        btnFinishThemed.onclick = () => {
          this.destroy();
          this.onComplete({
            score: this.score,
            level: this.currentLevelIndex,
            timeUsed: timeUsedSeconds,
            livesRemaining: this.lives
          });
        };
      }

      const btnMenu = document.getElementById('btn-victory-levels-menu');
      if (btnMenu) {
        btnMenu.onclick = () => this.showLevelSelectModal();
      }

      const btnReplay = document.getElementById('btn-victory-replay-lvl');
      if (btnReplay) {
        btnReplay.onclick = () => this.restartGame();
      }
    }
  }

  showDefeatScreen(reason = 'lives_depleted') {
    this.isGameOver = true;
    this.isRunning = false;
    this.stopGlobalTimer();
    this.stopMathTimer();

    const mins = Math.round(this.timeLimitSeconds / 60);
    let reasonText = '';
    if (reason === 'time_out') {
      reasonText = this.isGradeOne
        ? `¡SE AGOTARON LOS ${mins} MINUTOS DEL NIVEL! DEBÉS RECORRER EL ESCENARIO MÁS RÁPIDO.`
        : `¡Se agotaron los ${mins} minutos del nivel! Planificá más rápido tu recorrido.`;
    } else {
      reasonText = this.isGradeOne
        ? '¡SE AGOTARON LAS TRES VIDAS! BITY NECESITA REPARAR SU SISTEMA Y VOLVER A PROBAR.'
        : '¡Se agotaron las tres vidas! Bity necesita recuperar energía para volver a intentarlo.';
    }

    const html = `
      <div class="plat-defeat-card">
        <div class="plat-defeat-icon">🤖 💔</div>
        <h2 class="plat-modal-title plat-title-defeat">
          ${this.isGradeOne ? '¡INTENTO NO COMPLETADO!' : '¡Intento no completado!'}
        </h2>
        <p class="plat-defeat-desc">${reasonText}</p>

        <div class="plat-actions-row">
          <button type="button" class="btn-plat-restart" id="btn-plat-retry-game">
            🔄 ${this.isGradeOne ? 'REINTENTAR NIVEL' : 'Reintentar nivel'}
          </button>
          <button type="button" class="btn-plat-replay" id="btn-defeat-levels-menu" style="background:#475569;">
            🗺️ ${this.isGradeOne ? 'VER NIVELES' : 'Ver niveles'}
          </button>
          <button type="button" class="btn-plat-start" id="btn-defeat-exit-game" style="background:#334155;">
            🚪 ${this.isGradeOne ? 'SALIR' : 'Salir'}
          </button>
        </div>
      </div>
    `;

    this.showModal(html);

    const btnRetry = document.getElementById('btn-plat-retry-game');
    if (btnRetry) {
      btnRetry.onclick = () => this.restartGame();
    }

    const btnMenu = document.getElementById('btn-defeat-levels-menu');
    if (btnMenu) {
      btnMenu.onclick = () => this.showLevelSelectModal();
    }

    const btnExit = document.getElementById('btn-defeat-exit-game');
    if (btnExit) {
      btnExit.onclick = () => {
        this.destroy();
        this.onBack();
      };
    }
  }

  restartGame() {
    this.stopStormAmbience();
    this.hideModal();
    this.lives = this.maxLives;
    this.timeRemaining = this.timeLimitSeconds;
    this.score = 0;
    this.isGameOver = false;
    this.isVictory = false;
    this.isPausedForModal = false;
    this.activeQuestionResolved = false;
    this.stopMathTimer();
    this.isTakingOff = false;
    this.takeoffTimer = 0;
    this.shipOffsetY = 0;

    // Resetear checkpoint seguro y jugador
    this.safeCheckpoint = { x: 60, y: 342 };
    this.initPlayer();

    // Resetear bloques misteriosos y coleccionables del nivel actual
    for (const bb of this.bumpBlocks) {
      bb.bumped = false;
      bb.animOffsetY = 0;
      bb.bumpTimer = 0;
    }

    for (const c of this.collectibles) {
      c.collected = false;
    }
    this.questionsAnswered = {
      flower: false,
      mushroom: false,
      mushroom2: false,
      math: false
    };

    // Resetear posiciones iniciales de enemigos
    for (const en of this.enemies) {
      if (['ground', 'wolf', 'crab', 'turtle'].includes(en.type)) {
        en.x = en.minX + 20;
        en.dir = 1;
        en.facing = 'right';
        if (en.pauseTimer !== undefined) en.pauseTimer = 0;
      } else if (['drone', 'bat', 'seagull'].includes(en.type)) {
        en.x = en.minX + 20;
        en.dir = 1;
        if (en.facing) en.facing = 'right';
      }
    }

    this.particles = [];
    this.floatingTexts = [];
    this.updateHud();

    this.isStarted = true;
    this.isRunning = true;
    this.startGlobalTimer();
    if (this.currentLevelIndex === 3 && this.soundEnabled) {
      this.startStormAmbience();
    }
  }

  // ========================================================
  // LIMPIEZA
  // ========================================================

  destroy() {
    this.stopStormAmbience();
    this.isRunning = false;
    this.isStarted = false;
    this.stopGlobalTimer();
    this.stopMathTimer();

    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      if (this._onKeyDown) {
        window.removeEventListener('keydown', this._onKeyDown);
        this._onKeyDown = null;
      }
      if (this._onKeyUp) {
        window.removeEventListener('keyup', this._onKeyUp);
        this._onKeyUp = null;
      }
    }
  }
}

// Exportar globalmente
window.BityPlatformerGame = BityPlatformerGame;
