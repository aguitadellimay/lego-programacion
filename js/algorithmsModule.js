/**
 * ========================================================
 * ALGORITMOS — APRENDIZAJE VISUAL, BLOQUES Y DESAFÍOS
 * Pensamiento Computacional para 1.º a 5.º Grado
 * Informática Mágica — Edición Especial Interactiva
 * ========================================================
 */

(function (global) {
  'use strict';

  // ============================================================
  // 1. REPOSITORIO DE ILUSTRACIONES VECTORIALES SVG
  // ============================================================
  const ALGORITHM_SVGS = {
    // 1.0. Ilustración de Varios Pasos Ordenados (Definición de Algoritmo)
    definicion_algoritmo_pasos: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" class="alg-svg-illustr" aria-label="Pasos ordenados de un algoritmo">
      <defs>
        <linearGradient id="defSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e1145"/>
          <stop offset="100%" stop-color="#0c0721"/>
        </linearGradient>
        <linearGradient id="step1Grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
        <linearGradient id="step2Grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#7c3aed"/>
        </linearGradient>
        <linearGradient id="step3Grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <linearGradient id="stepGoalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>
      <rect width="420" height="220" rx="18" fill="url(#defSky)" stroke="#8b5cf6" stroke-width="2"/>
      
      <circle cx="30" cy="30" r="1.5" fill="#facc15"/>
      <circle cx="100" cy="20" r="1.2" fill="#ffffff"/>
      <circle cx="210" cy="15" r="1.5" fill="#facc15"/>
      <circle cx="320" cy="25" r="1.2" fill="#ffffff"/>
      <circle cx="390" cy="40" r="2" fill="#facc15"/>

      <rect x="110" y="14" width="200" height="24" rx="12" fill="rgba(168,85,247,0.25)" stroke="rgba(168,85,247,0.5)" stroke-width="1"/>
      <text x="210" y="30" fill="#e9d5ff" font-size="11" font-weight="900" text-anchor="middle">PASOS ORDENADOS 1 ➔ 2 ➔ 3 ➔ ⭐</text>

      <g transform="translate(15, 52)">
        <!-- Paso 1 -->
        <g transform="translate(0, 0)">
          <rect x="0" y="0" width="76" height="92" rx="12" fill="url(#step1Grad)" stroke="#7dd3fc" stroke-width="2"/>
          <circle cx="38" cy="22" r="13" fill="#0369a1"/>
          <text x="38" y="27" fill="#ffffff" font-size="13" font-weight="900" text-anchor="middle">1</text>
          <text x="38" y="54" font-size="20" text-anchor="middle">💡</text>
          <rect x="8" y="66" width="60" height="18" rx="5" fill="rgba(15,23,42,0.45)"/>
          <text x="38" y="79" fill="#ffffff" font-size="9" font-weight="900" text-anchor="middle">PASO 1</text>
        </g>

        <!-- Flecha 1 -->
        <g transform="translate(80, 36)">
          <path d="M 0 10 L 14 10" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="18,10 11,5 11,15" fill="#facc15"/>
        </g>

        <!-- Paso 2 -->
        <g transform="translate(102, 0)">
          <rect x="0" y="0" width="76" height="92" rx="12" fill="url(#step2Grad)" stroke="#c084fc" stroke-width="2"/>
          <circle cx="38" cy="22" r="13" fill="#581c87"/>
          <text x="38" y="27" fill="#ffffff" font-size="13" font-weight="900" text-anchor="middle">2</text>
          <text x="38" y="54" font-size="20" text-anchor="middle">⚙️</text>
          <rect x="8" y="66" width="60" height="18" rx="5" fill="rgba(15,23,42,0.45)"/>
          <text x="38" y="79" fill="#ffffff" font-size="9" font-weight="900" text-anchor="middle">PASO 2</text>
        </g>

        <!-- Flecha 2 -->
        <g transform="translate(182, 36)">
          <path d="M 0 10 L 14 10" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="18,10 11,5 11,15" fill="#facc15"/>
        </g>

        <!-- Paso 3 -->
        <g transform="translate(204, 0)">
          <rect x="0" y="0" width="76" height="92" rx="12" fill="url(#step3Grad)" stroke="#fde047" stroke-width="2"/>
          <circle cx="38" cy="22" r="13" fill="#92400e"/>
          <text x="38" y="27" fill="#ffffff" font-size="13" font-weight="900" text-anchor="middle">3</text>
          <text x="38" y="54" font-size="20" text-anchor="middle">🧩</text>
          <rect x="8" y="66" width="60" height="18" rx="5" fill="rgba(15,23,42,0.45)"/>
          <text x="38" y="79" fill="#ffffff" font-size="9" font-weight="900" text-anchor="middle">PASO 3</text>
        </g>

        <!-- Flecha 3 -->
        <g transform="translate(284, 36)">
          <path d="M 0 10 L 14 10" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="18,10 11,5 11,15" fill="#facc15"/>
        </g>

        <!-- Paso 4: Objetivo Logrado -->
        <g transform="translate(306, 0)">
          <rect x="0" y="0" width="84" height="92" rx="12" fill="url(#stepGoalGrad)" stroke="#6ee7b7" stroke-width="2.5"/>
          <circle cx="42" cy="22" r="13" fill="#065f46"/>
          <text x="42" y="27" fill="#fef08a" font-size="13" font-weight="900" text-anchor="middle">⭐</text>
          <text x="42" y="55" font-size="22" text-anchor="middle">🎯</text>
          <rect x="6" y="66" width="72" height="18" rx="5" fill="rgba(6,95,70,0.7)"/>
          <text x="42" y="79" fill="#d1fae5" font-size="9" font-weight="900" text-anchor="middle">OBJETIVO</text>
        </g>
      </g>

      <rect x="25" y="162" width="370" height="42" rx="12" fill="rgba(15,23,42,0.75)" stroke="#6366f1" stroke-width="1.2"/>
      <text x="48" y="188" font-size="20">🤖</text>
      <text x="75" y="188" fill="#e2e8f0" font-size="11" font-weight="800">Seguimos las instrucciones paso a paso para cumplir la meta.</text>
    </svg>`,

    // 1.1. Persona Caminando (Acción)
    caminar: `<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" class="alg-svg-illustr" aria-label="Persona caminando">
      <defs>
        <linearGradient id="walkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#312e81"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="sneakerGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#2563eb"/>
        </linearGradient>
      </defs>
      <rect width="340" height="220" rx="16" fill="url(#walkSky)"/>
      <ellipse cx="170" cy="195" rx="120" ry="12" fill="rgba(0,0,0,0.35)"/>
      <line x1="20" y1="195" x2="320" y2="195" stroke="#475569" stroke-width="3" stroke-dasharray="8,6"/>
      <path d="M 60 110 Q 80 110 95 115" stroke="#facc15" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M 50 130 Q 75 130 90 135" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M 70 90 Q 85 90 95 95" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <g transform="translate(135, 20)">
        <circle cx="30" cy="24" r="18" fill="#fed7aa"/>
        <path d="M 12 20 Q 30 10 48 20 Q 55 18 58 22 Q 46 25 30 25 Z" fill="#ec4899"/>
        <circle cx="36" cy="22" r="2.5" fill="#1e293b"/>
        <path d="M 32 30 Q 38 34 42 30" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M 18 42 L 44 42 L 48 95 L 14 95 Z" fill="#8b5cf6" rx="6"/>
        <circle cx="31" cy="65" r="8" fill="#facc15"/>
        <path d="M 20 48 L 5 70 L 2 85" stroke="#fed7aa" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M 42 48 L 56 68 L 65 78" stroke="#fed7aa" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M 22 95 L 10 135 L 2 165" stroke="#1e293b" stroke-width="9" stroke-linecap="round" fill="none"/>
        <rect x="-6" y="162" width="22" height="10" rx="4" fill="url(#sneakerGrad)"/>
        <path d="M 40 95 L 55 130 L 72 160" stroke="#1e293b" stroke-width="9" stroke-linecap="round" fill="none"/>
        <rect x="65" y="156" width="24" height="11" rx="4" fill="url(#sneakerGrad)"/>
      </g>
    </svg>`,

    // 1.2. Pasos del Almacén
    almacen_1_bolsa: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="alg-step-svg">
      <rect width="120" height="120" rx="14" fill="#1e1b4b"/>
      <path d="M 42 35 C 42 20 78 20 78 35" fill="none" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>
      <path d="M 32 40 L 88 40 L 82 100 L 38 100 Z" fill="#10b981" rx="6"/>
      <path d="M 42 50 L 78 50" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="72" r="12" fill="#fef08a"/>
      <path d="M 54 72 L 66 72 M 60 66 L 60 78" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    almacen_2_salir: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="alg-step-svg">
      <rect width="120" height="120" rx="14" fill="#1e1b4b"/>
      <rect x="25" y="20" width="70" height="85" fill="#334155" rx="4"/>
      <rect x="32" y="26" width="56" height="75" fill="#fef08a"/>
      <polygon points="32,26 70,36 70,95 32,101" fill="#8b5cf6" stroke="#c084fc" stroke-width="2"/>
      <circle cx="64" cy="65" r="3" fill="#fde047"/>
      <ellipse cx="60" cy="103" rx="26" ry="6" fill="#f59e0b"/>
    </svg>`,

    almacen_3_camino: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="alg-step-svg">
      <rect width="120" height="120" rx="14" fill="#1e1b4b"/>
      <polygon points="15,110 105,110 75,45 45,45" fill="#475569"/>
      <line x1="60" y1="110" x2="60" y2="45" stroke="#facc15" stroke-width="2.5" stroke-dasharray="6,4"/>
      <rect x="42" y="25" width="36" height="25" fill="#0284c7" rx="3"/>
      <polygon points="38,25 60,12 82,25" fill="#ef4444"/>
      <rect x="52" y="34" width="16" height="16" fill="#fef08a"/>
      <rect x="22" y="55" width="6" height="18" fill="#78350f"/>
      <circle cx="25" cy="50" r="14" fill="#10b981"/>
    </svg>`,

    almacen_4_productos: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="alg-step-svg">
      <rect width="120" height="120" rx="14" fill="#1e1b4b"/>
      <ellipse cx="60" cy="85" rx="36" ry="16" fill="#b45309"/>
      <path d="M 28 85 L 36 50 L 84 50 L 92 85 Z" fill="#d97706" rx="4"/>
      <path d="M 38 50 Q 60 18 82 50" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
      <rect x="42" y="34" width="14" height="22" rx="3" fill="#38bdf8"/>
      <circle cx="68" cy="42" r="10" fill="#ef4444"/>
      <rect x="54" y="26" width="12" height="28" rx="2" fill="#facc15"/>
    </svg>`,

    almacen_5_pagar: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="alg-step-svg">
      <rect width="120" height="120" rx="14" fill="#1e1b4b"/>
      <rect x="15" y="70" width="90" height="38" rx="4" fill="#334155"/>
      <rect x="45" y="44" width="38" height="28" rx="4" fill="#0284c7"/>
      <rect x="52" y="48" width="24" height="10" rx="2" fill="#0f172a"/>
      <text x="64" y="56" fill="#38bdf8" font-size="7" font-weight="900" text-anchor="middle">$100</text>
      <rect x="22" y="50" width="20" height="12" rx="2" fill="#10b981" transform="rotate(-15 22 50)"/>
      <circle cx="34" cy="54" r="2.5" fill="#047857"/>
      <circle cx="36" cy="64" r="5" fill="#facc15"/>
    </svg>`,

    almacen_6_regresar: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="alg-step-svg">
      <rect width="120" height="120" rx="14" fill="#1e1b4b"/>
      <rect x="30" y="45" width="60" height="58" rx="4" fill="#6366f1"/>
      <polygon points="20,48 60,18 100,48" fill="#ec4899"/>
      <rect x="50" y="65" width="20" height="38" fill="#fbbf24" rx="3"/>
      <circle cx="66" cy="85" r="2" fill="#78350f"/>
      <rect x="34" y="54" width="12" height="12" fill="#fef08a" rx="2"/>
      <rect x="74" y="54" width="12" height="12" fill="#fef08a" rx="2"/>
      <polygon points="60,8 62,12 66,13 62,15 60,19 58,15 54,13 58,12" fill="#fde047"/>
    </svg>`,

    // 1.3. Secuencia desordenada (Demostración de error pedagógico)
    secuencia_desordenada: `<svg viewBox="0 0 340 180" xmlns="http://www.w3.org/2000/svg" class="alg-svg-illustr" aria-label="Error por desorden">
      <rect width="340" height="180" rx="16" fill="#2d122d" stroke="#f43f5e" stroke-width="2"/>
      <circle cx="65" cy="85" r="35" fill="rgba(244, 63, 94, 0.2)"/>
      <text x="65" y="98" font-size="38" text-anchor="middle">❌</text>
      <rect x="120" y="35" width="200" height="110" rx="12" fill="rgba(15, 23, 42, 0.75)" stroke="#fda4af" stroke-width="1.5"/>
      <text x="220" y="62" fill="#fca5a5" font-size="13" font-weight="900" text-anchor="middle">¿PAGAR ANTES DE ELEGIR?</text>
      <text x="220" y="85" fill="#fecdd3" font-size="11" text-anchor="middle">¡No sabemos qué compramos</text>
      <text x="220" y="103" fill="#fecdd3" font-size="11" text-anchor="middle">ni cuánto cuesta!</text>
      <path d="M 140 125 L 300 125" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4,4"/>
      <text x="220" y="138" fill="#fda4af" font-size="10" font-weight="700" text-anchor="middle">El orden de los pasos es fundamental.</text>
    </svg>`,

    // 1.4. Tarjeta del Concepto Central de Algoritmo
    algoritmo_concepto: `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" class="alg-svg-illustr" aria-label="Concepto de algoritmo">
      <defs>
        <linearGradient id="concBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#311042"/>
        </linearGradient>
      </defs>
      <rect width="360" height="170" rx="16" fill="url(#concBg)" stroke="#a855f7" stroke-width="2"/>
      <g transform="translate(25, 45)">
        <rect x="0" y="15" width="75" height="50" rx="8" fill="#3b82f6"/>
        <text x="37" y="38" fill="#ffffff" font-size="11" font-weight="900" text-anchor="middle">1. INICIO</text>
        <path d="M 75 35 L 85 40 L 75 45 Z" fill="#3b82f6"/>
        <path d="M 85 40 L 105 40" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
        <polygon points="105,40 98,35 98,45" fill="#facc15"/>
        <rect x="110" y="15" width="85" height="50" rx="8" fill="#8b5cf6"/>
        <text x="152" y="38" fill="#ffffff" font-size="11" font-weight="900" text-anchor="middle">2. PASOS</text>
        <path d="M 195 40 L 215 40" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
        <polygon points="215,40 208,35 208,45" fill="#facc15"/>
        <rect x="220" y="10" width="85" height="60" rx="8" fill="#10b981" stroke="#34d399" stroke-width="2"/>
        <text x="262" y="36" fill="#ffffff" font-size="12" font-weight="900" text-anchor="middle">⭐ META</text>
        <text x="262" y="55" fill="#d1fae5" font-size="9" font-weight="700" text-anchor="middle">RESUELTO</text>
      </g>
      <polygon points="40,25 43,30 48,31 44,34 45,39 40,36 35,39 36,34 32,31 37,30" fill="#fde047"/>
      <polygon points="330,120 332,124 336,125 333,128 334,132 330,129 326,132 327,128 324,125 328,124" fill="#38bdf8"/>
    </svg>`,

    // 1.5. Ilustración de Gran Meta: Taller Mecánico
    mecanico_taller: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" class="alg-step-svg">
      <rect width="160" height="120" rx="14" fill="#0f172a" stroke="#eab308" stroke-width="2"/>
      <rect x="15" y="25" width="130" height="85" rx="8" fill="#1e293b"/>
      <text x="80" y="42" fill="#fde047" font-size="10" font-weight="900" text-anchor="middle">🔧 TALLER MECÁNICO</text>
      <g transform="translate(62, 48)">
        <circle cx="18" cy="14" r="12" fill="#fed7aa"/>
        <path d="M 6 12 Q 18 4 30 12 L 36 12" stroke="#ea580c" stroke-width="4" stroke-linecap="round" fill="none"/>
        <circle cx="22" cy="14" r="1.5" fill="#0f172a"/>
        <rect x="8" y="26" width="20" height="32" rx="4" fill="#0284c7"/>
        <line x1="12" y1="26" x2="12" y2="38" stroke="#facc15" stroke-width="2"/>
        <line x1="24" y1="26" x2="24" y2="38" stroke="#facc15" stroke-width="2"/>
        <path d="M 28 32 L 40 24" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="42" cy="22" r="4" fill="none" stroke="#94a3b8" stroke-width="2"/>
      </g>
    </svg>`,

    // 1.6. Mini-íconos SVG para Bloques Cotidianos
    taza: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#4c1d95"/><path d="M10 14 L12 32 Q20 35 28 32 L30 14 Z" fill="#8b5cf6"/><path d="M29 18 Q36 18 36 24 Q36 30 28 30" stroke="#8b5cf6" stroke-width="2.5" fill="none"/><line x1="16" y1="10" x2="16" y2="6" stroke="#facc15" stroke-width="1.5"/></svg>`,
    cafe_polvo: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#451a03"/><circle cx="20" cy="20" r="12" fill="#78350f"/><path d="M15 20 Q20 14 25 20" stroke="#facc15" stroke-width="2" fill="none"/></svg>`,
    pava: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#1e293b"/><path d="M12 18 L10 32 L30 32 L28 18 Z" fill="#94a3b8"/><path d="M14 18 Q20 10 26 18" stroke="#f59e0b" stroke-width="2.5" fill="none"/><line x1="28" y1="22" x2="35" y2="18" stroke="#94a3b8" stroke-width="2.5"/></svg>`,
    agua_caliente: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0369a1"/><path d="M20 8 Q28 20 28 28 A8 8 0 0 1 12 28 Q12 20 20 8 Z" fill="#38bdf8"/><path d="M16 6 Q20 2 24 6" stroke="#facc15" stroke-width="1.5" fill="none"/></svg>`,
    cuchara: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#334155"/><ellipse cx="15" cy="15" rx="6" ry="8" fill="#cbd5e1" transform="rotate(-30 15 15)"/><line x1="19" y1="20" x2="32" y2="33" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/></svg>`,
    servir_taza: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#15803d"/><rect x="6" y="28" width="28" height="4" rx="2" fill="#e2e8f0"/><rect x="12" y="16" width="16" height="12" rx="3" fill="#8b5cf6"/></svg>`,
    sal: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#ef4444"/><rect x="14" y="14" width="12" height="18" rx="3" fill="#ffffff"/><text x="20" y="27" font-size="9" font-weight="900" fill="#0f172a" text-anchor="middle">SAL</text></svg>`,
    pijama: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#6366f1"/><path d="M12 12 L28 12 L32 30 L8 30 Z" fill="#a5b4fc"/><line x1="20" y1="12" x2="20" y2="30" stroke="#4f46e5" stroke-width="2"/></svg>`,
    cartuchera: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0284c7"/><rect x="8" y="14" width="24" height="14" rx="5" fill="#38bdf8"/><line x1="8" y1="18" x2="32" y2="18" stroke="#facc15" stroke-width="2"/></svg>`,

    jarra: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0e7490"/><path d="M14 10 L12 32 Q20 36 28 32 L26 10 Z" fill="#22d3ee" opacity="0.8"/></svg>`,
    frutas: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#ea580c"/><circle cx="16" cy="22" r="8" fill="#f97316"/><circle cx="26" cy="20" r="7" fill="#ef4444"/></svg>`,
    lavar_fruta: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0284c7"/><circle cx="20" cy="24" r="8" fill="#f97316"/><path d="M20 8 L20 14" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    cortar_fruta: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#b45309"/><ellipse cx="20" cy="26" rx="10" ry="6" fill="#f97316"/><line x1="12" y1="12" x2="28" y2="28" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    exprimir: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#f59e0b"/><polygon points="20,10 14,24 26,24" fill="#ea580c"/><rect x="16" y="24" width="8" height="8" fill="#78350f"/></svg>`,
    jarra_agua: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0369a1"/><path d="M14 12 L12 30 Q20 34 28 30 L26 12 Z" fill="#38bdf8"/></svg>`,
    servir_jugo: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#15803d"/><rect x="12" y="16" width="16" height="20" rx="3" fill="#ea580c"/><line x1="16" y1="10" x2="24" y2="10" stroke="#facc15" stroke-width="2"/></svg>`,
    pimienta: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#1e293b"/><circle cx="20" cy="20" r="10" fill="#0f172a"/><circle cx="18" cy="18" r="1" fill="#ffffff"/><circle cx="22" cy="22" r="1" fill="#ffffff"/></svg>`,
    bicicleta: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0369a1"/><circle cx="13" cy="26" r="6" stroke="#38bdf8" stroke-width="2" fill="none"/><circle cx="27" cy="26" r="6" stroke="#38bdf8" stroke-width="2" fill="none"/><path d="M13 26 L20 18 L27 26" stroke="#38bdf8" stroke-width="2" fill="none"/></svg>`,
    zapatilla: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#7c3aed"/><path d="M10 26 L14 18 L24 20 L30 26 Z" fill="#a78bfa"/><line x1="16" y1="20" x2="22" y2="24" stroke="#ffffff" stroke-width="1.5"/></svg>`,

    mochila: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#1d4ed8"/><rect x="10" y="12" width="20" height="22" rx="5" fill="#3b82f6"/><path d="M14 12 Q20 6 26 12" stroke="#1d4ed8" stroke-width="2.5" fill="none"/></svg>`,
    horario: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0f766e"/><rect x="10" y="10" width="20" height="22" rx="3" fill="#ccfbf1"/><line x1="14" y1="16" x2="26" y2="16" stroke="#0f766e" stroke-width="1.5"/><line x1="14" y1="22" x2="26" y2="22" stroke="#0f766e" stroke-width="1.5"/></svg>`,
    cuadernos: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#b91c1c"/><rect x="12" y="10" width="16" height="22" rx="3" fill="#ef4444"/><line x1="14" y1="10" x2="14" y2="32" stroke="#ffffff" stroke-width="2"/></svg>`,
    guardar_libros: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#1e3a8a"/><rect x="10" y="12" width="20" height="20" rx="4" fill="#3b82f6"/><path d="M20 8 L20 20 M16 16 L20 20 L24 16" stroke="#facc15" stroke-width="2" stroke-linecap="round"/></svg>`,
    mochila_cerrada: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#1e40af"/><rect x="10" y="12" width="20" height="22" rx="5" fill="#2563eb"/><line x1="20" y1="14" x2="20" y2="26" stroke="#facc15" stroke-width="2"/><circle cx="20" cy="18" r="2.5" fill="#facc15"/></svg>`,
    cepillo: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#38bdf8"/><rect x="8" y="18" width="24" height="4" rx="2" fill="#ffffff"/><rect x="24" y="14" width="8" height="4" fill="#38bdf8"/></svg>`,
    sarten: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#475569"/><circle cx="18" cy="20" r="10" fill="#1e293b"/><line x1="26" y1="24" x2="34" y2="28" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/></svg>`,
    auto: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#b91c1c"/><rect x="10" y="18" width="20" height="10" rx="2" fill="#ef4444"/><circle cx="14" cy="28" r="3" fill="#0f172a"/><circle cx="26" cy="28" r="3" fill="#0f172a"/></svg>`,

    juguetes: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#b45309"/><circle cx="16" cy="24" r="6" fill="#ef4444"/><rect x="22" y="18" width="10" height="10" fill="#3b82f6"/></svg>`,
    canasto: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#a16207"/><path d="M10 16 L13 32 L27 32 L30 16 Z" fill="#ca8a04"/><line x1="12" y1="16" x2="28" y2="16" stroke="#713f12" stroke-width="2"/></svg>`,
    repisa: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#581c87"/><line x1="6" y1="28" x2="34" y2="28" stroke="#e2e8f0" stroke-width="3"/><rect x="10" y="14" width="5" height="14" fill="#ec4899"/><rect x="17" y="12" width="6" height="16" fill="#3b82f6"/><rect x="25" y="15" width="5" height="13" fill="#10b981"/></svg>`,
    ropa: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#1e1b4b"/><path d="M12 14 L28 14 L30 28 L10 28 Z" fill="#ec4899"/><path d="M16 14 Q20 18 24 14" stroke="#ffffff" stroke-width="1.5" fill="none"/></svg>`,
    cama: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#065f46"/><rect x="8" y="18" width="24" height="14" rx="2" fill="#10b981"/><rect x="9" y="16" width="8" height="6" rx="2" fill="#ffffff"/></svg>`,
    regar: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#0284c7"/><rect x="12" y="18" width="14" height="12" rx="3" fill="#0284c7"/><path d="M26 22 L32 18" stroke="#38bdf8" stroke-width="2"/></svg>`,
    futbol: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#15803d"/><circle cx="20" cy="20" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/><circle cx="20" cy="20" r="3" fill="#0f172a"/></svg>`,
    paraguas: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#701a75"/><path d="M10 22 Q20 10 30 22 Z" fill="#ec4899"/><line x1="20" y1="22" x2="20" y2="32" stroke="#ffffff" stroke-width="2"/><path d="M20 32 Q23 35 25 32" stroke="#ffffff" stroke-width="2" fill="none"/></svg>`
  };

  // 1.7. Avatar de Bity con expresiones y vestimenta navideña

  // Bity SVG helper (Conservando su rostro, proporciones e identidad con gorro de Papá Noel y bufanda navideña)
  function getBitySvg(mood = 'happy') {
    const eyeColor = mood === 'thinking' ? '#facc15' : (mood === 'celebrating' ? '#34d399' : (mood === 'alert' ? '#f87171' : '#38bdf8'));
    return `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="bity-svg-avatar" aria-label="Bity el robot navideño">
      <!-- Halo festivo de fondo -->
      <circle cx="50" cy="52" r="45" fill="#0c1e35" stroke="#ffd700" stroke-width="2.5"/>
      <!-- Antena luminosa asomando -->
      <rect x="47" y="14" width="6" height="14" fill="#94a3b8" rx="3"/>
      <circle cx="50" cy="12" r="5" fill="#facc15"/>
      <!-- Orejas / Sensores laterales -->
      <rect x="19" y="39" width="6" height="16" rx="3" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/>
      <rect x="75" y="39" width="6" height="16" rx="3" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/>
      <!-- Cabeza original de Bity -->
      <rect x="25" y="28" width="50" height="40" rx="12" fill="#0ea5e9" stroke="#bae6fd" stroke-width="2.5"/>
      <!-- Visor facial -->
      <rect x="31" y="35" width="38" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
      ${mood === 'thinking' ? `
        <circle cx="41" cy="46" r="4" fill="${eyeColor}"/>
        <circle cx="59" cy="46" r="4" fill="${eyeColor}"/>
        <line x1="35" y1="40" x2="46" y2="42" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
      ` : mood === 'alert' ? `
        <circle cx="41" cy="46" r="4.5" fill="${eyeColor}"/>
        <circle cx="59" cy="46" r="4.5" fill="${eyeColor}"/>
        <line x1="35" y1="40" x2="45" y2="43" stroke="#f87171" stroke-width="2"/>
        <line x1="65" y1="40" x2="55" y2="43" stroke="#f87171" stroke-width="2"/>
      ` : `
        <circle cx="41" cy="46" r="4.5" fill="${eyeColor}"/>
        <circle cx="59" cy="46" r="4.5" fill="${eyeColor}"/>
        <circle cx="42.5" cy="44.5" r="1.5" fill="#ffffff"/>
        <circle cx="60.5" cy="44.5" r="1.5" fill="#ffffff"/>
      `}
      ${mood === 'celebrating' || mood === 'happy' ? `
        <path d="M 43 53 Q 50 58 57 53" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      ` : `
        <line x1="45" y1="54" x2="55" y2="54" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      `}
      <!-- Gorro rojo de Papá Noel con borde blanco y pompón -->
      <path d="M 24 30 Q 48 6 78 24 Q 86 28 84 36 L 72 30 Z" fill="#d42426" stroke="#991b1b" stroke-width="1.5"/>
      <rect x="22" y="25" width="56" height="8" rx="4" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="84" cy="35" r="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <!-- Detalle de acebo navideño en el gorro -->
      <circle cx="32" cy="27" r="3" fill="#16a34a"/>
      <circle cx="36" cy="28" r="3" fill="#15803d"/>
      <circle cx="34" cy="29" r="2" fill="#ef4444"/>
      <!-- Torso / Pecho con detalle dorado -->
      <rect x="31" y="69" width="38" height="20" rx="7" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
      <rect x="40" y="76" width="20" height="9" rx="3" fill="#165b33" stroke="#ffd700" stroke-width="1.2"/>
      <!-- Bufanda navideña roja, verde y dorada -->
      <rect x="26" y="65" width="48" height="9" rx="4.5" fill="#d42426" stroke="#991b1b" stroke-width="1.2"/>
      <rect x="34" y="65" width="6" height="9" fill="#165b33"/>
      <rect x="48" y="65" width="6" height="9" fill="#ffd700"/>
      <rect x="60" y="65" width="6" height="9" fill="#165b33"/>
      <path d="M 58 72 L 67 72 L 69 88 L 57 88 Z" fill="#d42426" stroke="#991b1b" stroke-width="1"/>
      <rect x="57.5" y="83" width="11" height="3" fill="#ffd700"/>
    </svg>`;
  }

  // ============================================================
  // 2. ACTIVIDADES COTIDIANAS (PARTE 2)
  // ============================================================
  const EVERYDAY_ACTIVITIES = {
  cafe: {
    id: 'cafe',
    title: 'Preparamos un café',
    titleG1: '¡AYUDÁ A PREPARAR UN CAFÉ!',
    subtitle: 'Ordená los bloques con las instrucciones para preparar un café caliente.',
    subtitleG1: 'ORDENÁ LOS BLOQUES PARA PREPARAR UN CAFÉ CALIENTE.',
    safety: '⚠️ El agua caliente y la cocina deben ser manipuladas siempre por un adulto.',
    safetyG1: '⚠️ EL AGUA CALIENTE DEBE SER MANIPULADA SIEMPRE POR UN ADULTO.',
    iconSvg: 'cafe_taza',
    steps: {
      1: [
        { id: 'taza', text: 'Buscar una taza limpia', textG1: 'BUSCAR UNA TAZA', svg: 'taza' },
        { id: 'cafe', text: 'Poner café en la taza', textG1: 'PONER CAFÉ EN LA TAZA', svg: 'cafe_polvo' },
        { id: 'agua', text: 'Agregar agua caliente con un adulto', textG1: 'AGREGAR AGUA CON UN ADULTO', svg: 'agua_caliente' },
        { id: 'mezclar', text: 'Mezclar con una cuchara', textG1: 'MEZCLAR CON UNA CUCHARA', svg: 'cuchara' }
      ],
      2: [
        { id: 'taza', text: 'Buscar una taza limpia', textG1: 'BUSCAR UNA TAZA LIMPIA', svg: 'taza' },
        { id: 'cafe', text: 'Colocar café en la taza', textG1: 'COLOCAR CAFÉ EN LA TAZA', svg: 'cafe_polvo' },
        { id: 'calentar', text: 'Calentar agua con ayuda de un adulto', textG1: 'CALENTAR AGUA CON UN ADULTO', svg: 'pava' },
        { id: 'agua', text: 'Agregar el agua caliente con un adulto', textG1: 'AGREGAR AGUA CALIENTE CON ADULTO', svg: 'agua_caliente' },
        { id: 'mezclar', text: 'Mezclar con una cuchara', textG1: 'MEZCLAR CON CUCHARA', svg: 'cuchara' }
      ],
      3: [
        { id: 'taza', text: 'Buscar una taza limpia', textG1: 'BUSCAR UNA TAZA LIMPIA', svg: 'taza' },
        { id: 'cafe', text: 'Colocar café en la taza', textG1: 'COLOCAR CAFÉ EN LA TAZA', svg: 'cafe_polvo' },
        { id: 'calentar', text: 'Calentar agua con ayuda de un adulto', textG1: 'CALENTAR AGUA CON ADULTO', svg: 'pava' },
        { id: 'agua', text: 'Agregar el agua caliente con un adulto', textG1: 'AGREGAR AGUA CALIENTE', svg: 'agua_caliente' },
        { id: 'mezclar', text: 'Mezclar bien con la cuchara', textG1: 'MEZCLAR BIEN CON CUCHARA', svg: 'cuchara' },
        { id: 'servir', text: 'Servir en la mesa con cuidado', textG1: 'SERVIR EN LA MESA CON CUIDADO', svg: 'servir_taza' }
      ],
      4: [
        { id: 'taza', text: 'Buscar una taza limpia', textG1: 'BUSCAR UNA TAZA LIMPIA', svg: 'taza' },
        { id: 'cafe', text: 'Colocar café en la taza', textG1: 'COLOCAR CAFÉ EN LA TAZA', svg: 'cafe_polvo' },
        { id: 'calentar', text: 'Calentar agua con ayuda de un adulto', textG1: 'CALENTAR AGUA CON ADULTO', svg: 'pava' },
        { id: 'agua', text: 'Agregar el agua caliente con un adulto', textG1: 'AGREGAR EL AGUA CALIENTE', svg: 'agua_caliente' },
        { id: 'mezclar', text: 'Mezclar con una cuchara', textG1: 'MEZCLAR CON UNA CUCHARA', svg: 'cuchara' },
        { id: 'servir', text: 'Servir en la mesa con cuidado', textG1: 'SERVIR EN LA MESA CON CUIDADO', svg: 'servir_taza' }
      ],
      5: [
        { id: 'taza', text: 'Buscar una taza limpia', textG1: 'BUSCAR UNA TAZA LIMPIA', svg: 'taza' },
        { id: 'cafe', text: 'Colocar café en la taza', textG1: 'COLOCAR CAFÉ EN LA TAZA', svg: 'cafe_polvo' },
        { id: 'calentar', text: 'Calentar agua con ayuda de un adulto', textG1: 'CALENTAR AGUA CON ADULTO', svg: 'pava' },
        { id: 'agua', text: 'Agregar el agua caliente con un adulto', textG1: 'AGREGAR EL AGUA CALIENTE', svg: 'agua_caliente' },
        { id: 'mezclar', text: 'Mezclar con una cuchara', textG1: 'MEZCLAR CON UNA CUCHARA', svg: 'cuchara' },
        { id: 'servir', text: 'Servir en la mesa con cuidado', textG1: 'SERVIR EN LA MESA CON CUIDADO', svg: 'servir_taza' }
      ]
    },
    distractors: [
      { id: 'dist_sal', text: 'Poner sal en la taza', textG1: 'PONER SAL EN LA TAZA', svg: 'sal' },
      { id: 'dist_pijama', text: 'Ponerse el pijama para dormir', textG1: 'PONERSE EL PIJAMA', svg: 'pijama' },
      { id: 'dist_mochila', text: 'Guardar la cartuchera', textG1: 'GUARDAR LA CARTUCHERA', svg: 'cartuchera' }
    ]
  },

  jugo: {
    id: 'jugo',
    title: 'Preparamos un jugo',
    titleG1: '¡PREPARAMOS UN JUGO FRESCO!',
    subtitle: 'Construí el algoritmo para preparar una rica jarra de jugo.',
    subtitleG1: 'CONSTRUÍ EL ALGORITMO PARA PREPARAR UN RICO JUGO.',
    safety: '⚠️ El cuchillo y la licuadora requieren supervisión y ayuda de un adulto.',
    safetyG1: '⚠️ EL CUCHILLO Y LA LICUADORA REQUIEREN AYUDA DE UN ADULTO.',
    iconSvg: 'jugo_jarra',
    steps: {
      1: [
        { id: 'jarra', text: 'Buscar una jarra limpia', textG1: 'BUSCAR UNA JARRA', svg: 'jarra' },
        { id: 'frutas', text: 'Elegir las frutas frescas', textG1: 'ELEGIR LAS FRUTAS', svg: 'frutas' },
        { id: 'exprimir', text: 'Exprimir las frutas con un adulto', textG1: 'EXPRIMIR CON UN ADULTO', svg: 'exprimir' },
        { id: 'servir', text: 'Servir el jugo en vasos', textG1: 'SERVIR EL JUGO EN VASOS', svg: 'servir_jugo' }
      ],
      2: [
        { id: 'jarra', text: 'Buscar una jarra limpia', textG1: 'BUSCAR UNA JARRA LIMPIA', svg: 'jarra' },
        { id: 'frutas', text: 'Elegir las frutas frescas', textG1: 'ELEGIR LAS FRUTAS', svg: 'frutas' },
        { id: 'lavar', text: 'Lavar muy bien las frutas', textG1: 'LAVAR BIEN LAS FRUTAS', svg: 'lavar_fruta' },
        { id: 'exprimir', text: 'Exprimir con supervisión de un adulto', textG1: 'EXPRIMIR CON UN ADULTO', svg: 'exprimir' },
        { id: 'servir', text: 'Servir en vasos con cuidado', textG1: 'SERVIR EN VASOS CON CUIDADO', svg: 'servir_jugo' }
      ],
      3: [
        { id: 'jarra', text: 'Buscar una jarra limpia', textG1: 'BUSCAR UNA JARRA LIMPIA', svg: 'jarra' },
        { id: 'frutas', text: 'Elegir las frutas frescas', textG1: 'ELEGIR LAS FRUTAS', svg: 'frutas' },
        { id: 'lavar', text: 'Lavar muy bien las frutas', textG1: 'LAVAR BIEN LAS FRUTAS', svg: 'lavar_fruta' },
        { id: 'cortar', text: 'Cortar las frutas con ayuda de un adulto', textG1: 'CORTAR FRUTAS CON UN ADULTO', svg: 'cortar_fruta' },
        { id: 'exprimir', text: 'Exprimir o licuar con supervisión', textG1: 'EXPRIMIR O LICUAR CON ADULTO', svg: 'exprimir' },
        { id: 'agua', text: 'Agregar agua fresca y mezclar', textG1: 'AGREGAR AGUA Y MEZCLAR', svg: 'jarra_agua' },
        { id: 'servir', text: 'Servir en vasos para disfrutar', textG1: 'SERVIR EN VASOS', svg: 'servir_jugo' }
      ],
      4: [
        { id: 'jarra', text: 'Buscar una jarra limpia', textG1: 'BUSCAR UNA JARRA LIMPIA', svg: 'jarra' },
        { id: 'frutas', text: 'Elegir las frutas frescas', textG1: 'ELEGIR LAS FRUTAS', svg: 'frutas' },
        { id: 'lavar', text: 'Lavar muy bien las frutas', textG1: 'LAVAR BIEN LAS FRUTAS', svg: 'lavar_fruta' },
        { id: 'cortar', text: 'Cortar las frutas con ayuda de un adulto', textG1: 'CORTAR FRUTAS CON UN ADULTO', svg: 'cortar_fruta' },
        { id: 'exprimir', text: 'Exprimir o licuar con supervisión', textG1: 'EXPRIMIR O LICUAR CON ADULTO', svg: 'exprimir' },
        { id: 'agua', text: 'Agregar agua fresca y mezclar', textG1: 'AGREGAR AGUA Y MEZCLAR', svg: 'jarra_agua' },
        { id: 'servir', text: 'Servir en vasos para disfrutar', textG1: 'SERVIR EN VASOS', svg: 'servir_jugo' }
      ],
      5: [
        { id: 'jarra', text: 'Buscar una jarra limpia', textG1: 'BUSCAR UNA JARRA LIMPIA', svg: 'jarra' },
        { id: 'frutas', text: 'Elegir las frutas frescas', textG1: 'ELEGIR LAS FRUTAS', svg: 'frutas' },
        { id: 'lavar', text: 'Lavar muy bien las frutas', textG1: 'LAVAR BIEN LAS FRUTAS', svg: 'lavar_fruta' },
        { id: 'cortar', text: 'Cortar las frutas con ayuda de un adulto', textG1: 'CORTAR FRUTAS CON UN ADULTO', svg: 'cortar_fruta' },
        { id: 'exprimir', text: 'Exprimir o licuar con supervisión', textG1: 'EXPRIMIR O LICUAR CON ADULTO', svg: 'exprimir' },
        { id: 'agua', text: 'Agregar agua fresca y mezclar', textG1: 'AGREGAR AGUA Y MEZCLAR', svg: 'jarra_agua' },
        { id: 'servir', text: 'Servir en vasos para disfrutar', textG1: 'SERVIR EN VASOS', svg: 'servir_jugo' }
      ]
    },
    distractors: [
      { id: 'dist_pimienta', text: 'Agregarle pimienta molida', textG1: 'AGREGAR PIMIENTA', svg: 'pimienta' },
      { id: 'dist_bici', text: 'Salir a andar en bicicleta', textG1: 'ANDAR EN BICICLETA', svg: 'bicicleta' },
      { id: 'dist_cordones', text: 'Atarse los cordones', textG1: 'ATARSE LOS CORDONES', svg: 'zapatilla' }
    ]
  },

  mochila: {
    id: 'mochila',
    title: 'Preparamos la mochila',
    titleG1: '¡PREPARAMOS LA MOCHILA!',
    subtitle: 'Organizá los bloques para tener la mochila lista para el colegio.',
    subtitleG1: 'ORGANIZÁ LOS BLOQUES PARA PREPARAR LA MOCHILA.',
    safety: '💡 ¡Tener la mochila lista a tiempo te permite llegar tranquilo al colegio!',
    safetyG1: '💡 ¡TENER LA MOCHILA LISTA TE AYUDA A NO OLVIDAR NADA!',
    iconSvg: 'mochila',
    steps: {
      1: [
        { id: 'buscar_m', text: 'Buscar la mochila escolar', textG1: 'BUSCAR LA MOCHILA', svg: 'mochila' },
        { id: 'cuadernos', text: 'Buscar los cuadernos', textG1: 'BUSCAR LOS CUADERNOS', svg: 'cuadernos' },
        { id: 'guardar', text: 'Guardar la cartuchera y útiles', textG1: 'GUARDAR LA CARTUCHERA', svg: 'cartuchera' },
        { id: 'cerrar', text: 'Cerrar el cierre de la mochila', textG1: 'CERRAR LA MOCHILA', svg: 'mochila_cerrada' }
      ],
      2: [
        { id: 'buscar_m', text: 'Buscar la mochila escolar', textG1: 'BUSCAR LA MOCHILA', svg: 'mochila' },
        { id: 'horario', text: 'Revisar el horario de clases', textG1: 'REVISAR EL HORARIO', svg: 'horario' },
        { id: 'cuadernos', text: 'Buscar los cuadernos del día', textG1: 'BUSCAR LOS CUADERNOS', svg: 'cuadernos' },
        { id: 'guardar', text: 'Guardar la cartuchera y los libros', textG1: 'GUARDAR CARTUCHERA Y LIBROS', svg: 'cartuchera' },
        { id: 'cerrar', text: 'Cerrar el cierre de la mochila', textG1: 'CERRAR LA MOCHILA', svg: 'mochila_cerrada' }
      ],
      3: [
        { id: 'buscar_m', text: 'Buscar la mochila escolar', textG1: 'BUSCAR LA MOCHILA', svg: 'mochila' },
        { id: 'horario', text: 'Revisar el horario de clases', textG1: 'REVISAR EL HORARIO', svg: 'horario' },
        { id: 'cuadernos', text: 'Buscar los cuadernos y libros', textG1: 'BUSCAR CUADERNOS Y LIBROS', svg: 'cuadernos' },
        { id: 'guardar_libros', text: 'Guardar los libros en la mochila', textG1: 'GUARDAR LOS LIBROS', svg: 'guardar_libros' },
        { id: 'cartuchera', text: 'Guardar la cartuchera con lápices', textG1: 'GUARDAR LA CARTUCHERA', svg: 'cartuchera' },
        { id: 'cerrar', text: 'Cerrar el cierre de la mochila', textG1: 'CERRAR LA MOCHILA', svg: 'mochila_cerrada' }
      ],
      4: [
        { id: 'buscar_m', text: 'Buscar la mochila escolar', textG1: 'BUSCAR LA MOCHILA', svg: 'mochila' },
        { id: 'horario', text: 'Revisar el horario de clases', textG1: 'REVISAR EL HORARIO', svg: 'horario' },
        { id: 'cuadernos', text: 'Buscar los cuadernos necesarios', textG1: 'BUSCAR LOS CUADERNOS', svg: 'cuadernos' },
        { id: 'guardar_libros', text: 'Guardar los libros ordenados', textG1: 'GUARDAR LOS LIBROS', svg: 'guardar_libros' },
        { id: 'cartuchera', text: 'Guardar la cartuchera completa', textG1: 'GUARDAR LA CARTUCHERA', svg: 'cartuchera' },
        { id: 'cerrar', text: 'Cerrar el cierre de la mochila', textG1: 'CERRAR LA MOCHILA', svg: 'mochila_cerrada' }
      ],
      5: [
        { id: 'buscar_m', text: 'Buscar la mochila escolar', textG1: 'BUSCAR LA MOCHILA', svg: 'mochila' },
        { id: 'horario', text: 'Revisar el horario de clases', textG1: 'REVISAR EL HORARIO', svg: 'horario' },
        { id: 'cuadernos', text: 'Buscar los cuadernos necesarios', textG1: 'BUSCAR LOS CUADERNOS', svg: 'cuadernos' },
        { id: 'guardar_libros', text: 'Guardar los libros ordenados', textG1: 'GUARDAR LOS LIBROS', svg: 'guardar_libros' },
        { id: 'cartuchera', text: 'Guardar la cartuchera completa', textG1: 'GUARDAR LA CARTUCHERA', svg: 'cartuchera' },
        { id: 'cerrar', text: 'Cerrar el cierre de la mochila', textG1: 'CERRAR LA MOCHILA', svg: 'mochila_cerrada' }
      ]
    },
    distractors: [
      { id: 'dist_dientes', text: 'Cepillarse los dientes', textG1: 'CEPILLARSE LOS DIENTES', svg: 'cepillo' },
      { id: 'dist_sarten', text: 'Poner una sartén en la mochila', textG1: 'PONER UNA SARTÉN', svg: 'sarten' },
      { id: 'dist_auto', text: 'Lavar el auto familiar', textG1: 'LAVAR EL AUTO', svg: 'auto' }
    ]
  },

  habitacion: {
    id: 'habitacion',
    title: 'Ordenamos una habitación',
    titleG1: '¡ORDENAMOS LA HABITACIÓN!',
    subtitle: 'Armá la secuencia lógica de bloques para dejar la habitación impecable.',
    subtitleG1: 'ARMÁ LA SECUENCIA PARA ORDENAR LA HABITACIÓN.',
    safety: '💡 ¡Un espacio ordenado nos ayuda a encontrar todo rápido y descansar mejor!',
    safetyG1: '💡 ¡ORDENAR NOS AYUDA A JUGAR Y ESTUDIAR MEJOR!',
    iconSvg: 'habitacion',
    steps: {
      1: [
        { id: 'juguetes', text: 'Juntar los juguetes del piso', textG1: 'JUNTAR LOS JUGUETES', svg: 'juguetes' },
        { id: 'canasto', text: 'Guardar los juguetes en el canasto', textG1: 'GUARDAR EN EL CANASTO', svg: 'canasto' },
        { id: 'ropa', text: 'Acomodar la ropa en el placard', textG1: 'ACOMODAR LA ROPA', svg: 'ropa' },
        { id: 'cama', text: 'Hacer la cama prolija', textG1: 'HACER LA CAMA', svg: 'cama' }
      ],
      2: [
        { id: 'juguetes', text: 'Juntar los juguetes del piso', textG1: 'JUNTAR LOS JUGUETES', svg: 'juguetes' },
        { id: 'canasto', text: 'Guardar los juguetes en el canasto', textG1: 'GUARDAR EN EL CANASTO', svg: 'canasto' },
        { id: 'libros', text: 'Ordenar los libros en la repisa', textG1: 'ORDENAR LOS LIBROS', svg: 'repisa' },
        { id: 'ropa', text: 'Acomodar la ropa en el placard', textG1: 'ACOMODAR LA ROPA', svg: 'ropa' },
        { id: 'cama', text: 'Hacer la cama prolija', textG1: 'HACER LA CAMA', svg: 'cama' }
      ],
      3: [
        { id: 'juguetes', text: 'Juntar los juguetes del piso', textG1: 'JUNTAR LOS JUGUETES', svg: 'juguetes' },
        { id: 'canasto', text: 'Guardar los juguetes en el canasto', textG1: 'GUARDAR EN EL CANASTO', svg: 'canasto' },
        { id: 'libros', text: 'Ordenar los libros en la repisa', textG1: 'ORDENAR LOS LIBROS', svg: 'repisa' },
        { id: 'ropa', text: 'Acomodar la ropa en el placard', textG1: 'ACOMODAR LA ROPA', svg: 'ropa' },
        { id: 'cama', text: 'Hacer la cama prolija', textG1: 'HACER LA CAMA', svg: 'cama' }
      ],
      4: [
        { id: 'juguetes', text: 'Juntar los juguetes del piso', textG1: 'JUNTAR LOS JUGUETES', svg: 'juguetes' },
        { id: 'canasto', text: 'Guardar los juguetes en el canasto', textG1: 'GUARDAR EN EL CANASTO', svg: 'canasto' },
        { id: 'libros', text: 'Ordenar los libros en la repisa', textG1: 'ORDENAR LOS LIBROS', svg: 'repisa' },
        { id: 'ropa', text: 'Acomodar la ropa en el placard', textG1: 'ACOMODAR LA ROPA', svg: 'ropa' },
        { id: 'cama', text: 'Hacer la cama prolija', textG1: 'HACER LA CAMA', svg: 'cama' }
      ],
      5: [
        { id: 'juguetes', text: 'Juntar los juguetes del piso', textG1: 'JUNTAR LOS JUGUETES', svg: 'juguetes' },
        { id: 'canasto', text: 'Guardar los juguetes en el canasto', textG1: 'GUARDAR EN EL CANASTO', svg: 'canasto' },
        { id: 'libros', text: 'Ordenar los libros en la repisa', textG1: 'ORDENAR LOS LIBROS', svg: 'repisa' },
        { id: 'ropa', text: 'Acomodar la ropa en el placard', textG1: 'ACOMODAR LA ROPA', svg: 'ropa' },
        { id: 'cama', text: 'Hacer la cama prolija', textG1: 'HACER LA CAMA', svg: 'cama' }
      ]
    },
    distractors: [
      { id: 'dist_alfombra', text: 'Regar la alfombra con agua', textG1: 'REGAR LA ALFOMBRA', svg: 'regar' },
      { id: 'dist_plaza', text: 'Salir a jugar al fútbol', textG1: 'JUGAR AL FÚTBOL', svg: 'futbol' },
      { id: 'dist_paraguas', text: 'Abrir un paraguas adentro', textG1: 'ABRIR UN PARAGUAS', svg: 'paraguas' }
    ]
  }
};

  // ============================================================
  // 3. LABERINTOS DE PROGRAMACIÓN EN BLOQUES (PARTES 3 Y 4)
  // ============================================================

  // ============================================================
  // 3. LABERINTOS DE PROGRAMACIÓN (PASOS 4 A 8)
  // ============================================================
  const ALL_MAZES = {
  // ================= 1.º GRADO =================
  1: {
    d1_mecanico: {
      title: '¡AYUDÁ A BITY A LLEGAR AL MECÁNICO!',
      hint: 'USÁ LAS FLECHAS PARA MOVER A BITY: ARRIBA, ABAJO, IZQUIERDA Y DERECHA.',
      cols: 5, rows: 4,
      start: { x: 1, y: 1 },
      goal: { x: 3, y: 2 },
      grid: [
        [1, 1, 1, 1, 1],
        [1, 0, 0, 1, 1],
        [1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1]
      ]
    },
    d2_caminos: {
      title: 'DESAFÍO 2: ENCONTRÁ EL CAMINO',
      hint: '¡HAY MÁS DE UN CAMINO VÁLIDO! PODÉS IR POR ARRIBA O POR EL CENTRO.',
      cols: 5, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 3, y: 3 },
      grid: [
        [1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1],
        [1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1]
      ]
    },
    d3_optimizacion: {
      title: 'DESAFÍO 3: ¿PODÉS HACERLO EN MENOS PASOS?',
      hint: 'HAY UN CAMINO CORTO Y OTRO LARGO. ¡BUSCÁ EL MÁS CORTO!',
      cols: 5, rows: 5,
      optimalSteps: 4,
      start: { x: 1, y: 1 },
      goal: { x: 3, y: 3 },
      grid: [
        [1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1],
        [1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1]
      ]
    },
    d4_laberinto: {
      title: 'DESAFÍO 4: EL LABERINTO CLÁSICO',
      hint: 'ESQUIVÁ LOS ASTEROIDES Y LLEGÁ A LA META.',
      cols: 6, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 4, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 0, 1],
        [1, 1, 0, 0, 0, 1],
        [1, 0, 0, 1, 0, 1],
        [1, 1, 1, 1, 1, 1]
      ]
    },
    d5_gran_desafio: {
      title: 'DESAFÍO 5: EL CASTILLO DE LAS PUERTAS MÁGICAS',
      hint: '¡ACERCATE A LAS PUERTAS Y VENTANAS PARA RESPONDER PREGUNTAS Y GANAR ESTRELLAS!',
      cols: 6, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 4, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1]
      ],
      items: [
        { id: 'item_g1_1', type: 'door', x: 2, y: 1, name: 'PUERTA 1: ¿QUÉ ES UN ALGORITMO?' },
        { id: 'item_g1_2', type: 'window', x: 4, y: 1, name: 'VENTANA 1: ¿CUÁL ES UN ALGORITMO?' },
        { id: 'item_g1_3', type: 'door', x: 2, y: 3, name: 'PUERTA 2: ¿POR QUÉ IMPORTA EL ORDEN?' }
      ]
    }
  },

  // ================= 2.º GRADO =================
  2: {
    d1_mecanico: {
      title: '¡Ayudá a Bity a llegar al taller mecánico!',
      hint: 'Usá las flechas de dirección para avanzar paso a paso.',
      cols: 6, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 4, y: 2 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 1],
        [1, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1]
      ]
    },
    d2_caminos: {
      title: 'Desafío 2: Múltiples caminos hacia la meta',
      hint: 'Hay dos rutas posibles. Probá cuál preferís recorrer.',
      cols: 6, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 4, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1]
      ]
    },
    d3_optimizacion: {
      title: 'Desafío 3: Comparación de algoritmos',
      hint: '¿Podés llegar a la meta usando la menor cantidad de bloques?',
      cols: 6, rows: 5,
      optimalSteps: 5,
      start: { x: 1, y: 1 },
      goal: { x: 4, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1]
      ]
    },
    d4_laberinto: {
      title: 'Desafío 4: El laberinto misterioso',
      hint: 'El camino tiene varias curvas y obstáculos. ¡Pensá antes de avanzar!',
      cols: 6, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 4, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 0, 1],
        [1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1]
      ]
    },
    d5_gran_desafio: {
      title: 'Desafío 5: El Castillo de las Puertas y Ventanas',
      hint: 'Explorá el laberinto, abrí puertas y descubrí secretos de los algoritmos para ganar estrellas.',
      cols: 7, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 5, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ],
      items: [
        { id: 'item_g2_1', type: 'door', x: 3, y: 1, name: 'Puerta Encantada' },
        { id: 'item_g2_2', type: 'window', x: 1, y: 3, name: 'Ventana Luminosa' },
        { id: 'item_g2_3', type: 'gift', x: 3, y: 3, name: 'Regalo Navideño' }
      ]
    }
  },

  // ================= 3.º GRADO =================
  3: {
    d1_mecanico: {
      title: 'Ruta de Mantenimiento con Obstáculos',
      hint: 'Navegá con precisión evitando asteroides espaciales.',
      cols: 6, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 4, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 0, 1],
        [1, 1, 0, 0, 0, 1],
        [1, 0, 0, 1, 0, 1],
        [1, 1, 1, 1, 1, 1]
      ]
    },
    d2_caminos: {
      title: 'Desafío 2: Análisis de Caminos Alternativos',
      hint: 'Existen dos bifurcaciones válidas con diferente longitud.',
      cols: 7, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 5, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d3_optimizacion: {
      title: 'Desafío 3: Eficiencia y Reducción de Bloques',
      hint: 'Elige el camino más corto para minimizar recursos.',
      cols: 7, rows: 5,
      optimalSteps: 6,
      start: { x: 1, y: 1 },
      goal: { x: 5, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d4_laberinto: {
      title: 'Desafío 4: Laberinto de Estrategia',
      hint: 'Planificá toda la secuencia antes de ejecutar los bloques.',
      cols: 7, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 5, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d5_gran_desafio: {
      title: 'Desafío 5: El Laberinto de los Desafíos Misteriosos',
      hint: 'Diversos caminos con obstáculos. Resolvé las preguntas en puertas y cofres para ganar estrellas.',
      cols: 8, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 6, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1]
      ],
      items: [
        { id: 'item_g3_1', type: 'door', x: 3, y: 1, name: 'Puerta del Orden' },
        { id: 'item_g3_2', type: 'window', x: 1, y: 3, name: 'Ventana Cotidiana' },
        { id: 'item_g3_3', type: 'chest', x: 4, y: 3, name: 'Cofre del Saber' },
        { id: 'item_g3_4', type: 'gift', x: 6, y: 2, name: 'Caja Festiva' }
      ]
    }
  },

  // ================= 4.º GRADO =================
  4: {
    d1_mecanico: {
      title: 'Depuración y Ruta de Servicio',
      hint: 'Superá los asteroides intermedios con instrucciones precisas.',
      cols: 7, rows: 5,
      start: { x: 1, y: 1 },
      goal: { x: 5, y: 3 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 0, 0, 1],
        [1, 0, 1, 1, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d2_caminos: {
      title: 'Desafío 2: Comparación de Complejidad de Rutas',
      hint: 'Dos caminos disjuntos: uno de 6 pasos y otro de 8 pasos.',
      cols: 7, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 5, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 1],
        [1, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d3_optimizacion: {
      title: 'Desafío 3: Optimización Algorítmica',
      hint: 'Buscá la ruta mínima estricta para resolver el problema.',
      cols: 7, rows: 6,
      optimalSteps: 7,
      start: { x: 1, y: 1 },
      goal: { x: 5, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 1],
        [1, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d4_laberinto: {
      title: 'Desafío 4: Laberinto con Múltiples Obstáculos',
      hint: 'Pensá tu algoritmo paso a paso considerando los posibles choques.',
      cols: 8, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 6, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 0, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d5_gran_desafio: {
      title: 'Desafío 5: La Gran Fortaleza de los Algoritmos',
      hint: 'Rutas con múltiples bifurcaciones. Superá las 4 puertas y ventanas para ganar estrellas y llegar a la meta.',
      cols: 9, rows: 7,
      start: { x: 1, y: 1 },
      goal: { x: 7, y: 5 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 1],
        [1, 0, 1, 0, 1, 0, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 1, 0, 1],
        [1, 0, 1, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1]
      ],
      items: [
        { id: 'item_g4_1', type: 'door', x: 3, y: 1, name: 'Puerta de Depuración' },
        { id: 'item_g4_2', type: 'window', x: 1, y: 3, name: 'Ventana de Errores' },
        { id: 'item_g4_3', type: 'chest', x: 5, y: 3, name: 'Cofre de Eficiencia' },
        { id: 'item_g4_4', type: 'bell', x: 7, y: 2, name: 'Campana Dorada' }
      ]
    }
  },

  // ================= 5.º GRADO =================
  5: {
    d1_mecanico: {
      title: 'Navegación Espacial Avanzada',
      hint: 'Ruta con campo de asteroides densos. Programá con precisión quirúrgica.',
      cols: 8, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 6, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 1],
        [1, 0, 1, 0, 1, 0, 1, 1],
        [1, 0, 1, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d2_caminos: {
      title: 'Desafío 2: Topología y Bifurcaciones Estratégicas',
      hint: 'Compara tres caminos diferentes con distintas cantidades de bloques.',
      cols: 8, rows: 6,
      start: { x: 1, y: 1 },
      goal: { x: 6, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 0, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d3_optimizacion: {
      title: 'Desafío 3: Análisis de Rendimiento y Código Mínimo',
      hint: 'Identificá la solución algorítmicamente óptima.',
      cols: 8, rows: 6,
      optimalSteps: 8,
      start: { x: 1, y: 1 },
      goal: { x: 6, y: 4 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 0, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d4_laberinto: {
      title: 'Desafío 4: Gran Laberinto de Algorítmica Pura',
      hint: 'Bifurcaciones complejas y callejones sin salida. Construí tu algoritmo con máxima atención.',
      cols: 9, rows: 7,
      start: { x: 1, y: 1 },
      goal: { x: 7, y: 5 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 1],
        [1, 0, 1, 0, 1, 0, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 1, 0, 1],
        [1, 0, 1, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1]
      ]
    },
    d5_gran_desafio: {
      title: 'Desafío 5: El Desafío Cumbre de Eficiencia y Conocimiento',
      hint: 'Misión cumbre: laberinto extenso con 5 desafíos interactivos. Planificá tu ruta y optimizá cada decisión.',
      cols: 10, rows: 8,
      start: { x: 1, y: 1 },
      goal: { x: 8, y: 6 },
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
        [1, 0, 1, 1, 0, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 0, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
        [1, 0, 1, 0, 0, 0, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
      ],
      items: [
        { id: 'item_g5_1', type: 'door', x: 3, y: 1, name: 'Puerta de la Complejidad' },
        { id: 'item_g5_2', type: 'window', x: 1, y: 3, name: 'Ventana del Determinismo' },
        { id: 'item_g5_3', type: 'chest', x: 6, y: 3, name: 'Cofre de la Descomposición' },
        { id: 'item_g5_4', type: 'tree', x: 3, y: 5, name: 'Pino Navideño' },
        { id: 'item_g5_5', type: 'door', x: 8, y: 3, name: 'Puerta de Optimización' }
      ]
    }
  }
};

  // ============================================================
// 4. BANCO DE PREGUNTAS EDUCATIVAS DE ALGORITMOS (PUERTAS Y VENTANAS)
// ============================================================
const ALGORITHM_QUESTIONS = {
  // ----------------- 1.º GRADO -----------------
  item_g1_1: {
    question: '¿QUÉ ES UN ALGORITMO?',
    options: [
      { text: 'UN CONJUNTO DE PASOS ORDENADOS PARA REALIZAR UNA TAREA', isCorrect: true },
      { text: 'UNA SOLA INSTRUCCIÓN SUELTA', isCorrect: false },
      { text: 'UNA FOTO DE UNA COMPUTADORA', isCorrect: false }
    ],
    hint: '¡RECORDÁ! UN ALGORITMO ES COMO UNA RECETA CON MUCHOS PASOS ORDENADOS.'
  },
  item_g1_2: {
    question: '¿CUÁL DE ESTAS OPCIONES ES UN ALGORITMO?',
    options: [
      { text: 'PRENDER LA COMPUTADORA, CONECTARSE A INTERNET Y REVISAR EL CORREO', isCorrect: true },
      { text: 'HACER UN SOLO DIBUJO RÁPIDO', isCorrect: false },
      { text: 'DEJAR TODO DESORDENADO SIN PLAN', isCorrect: false }
    ],
    hint: 'UN ALGORITMO TIENE VARIOS PASOS SEGUIDOS PARA LOGRAR UN OBJETIVO.'
  },
  item_g1_3: {
    question: '¿POR QUÉ ES IMPORTANTE EL ORDEN?',
    options: [
      { text: 'PORQUE LOS PASOS DEBEN SEGUIR UNA SECUENCIA PARA LOGRAR EL OBJETIVO', isCorrect: true },
      { text: 'PORQUE QUEDA MÁS LINDO NADA MÁS', isCorrect: false },
      { text: 'NO IMPORTA EL ORDEN DE LOS PASOS', isCorrect: false }
    ],
    hint: 'SI CAMBIAMOS EL ORDEN DE LOS PASOS, ¡EL RESULTADO PUEDE SALIR MAL!'
  },

  // ----------------- 2.º GRADO -----------------
  item_g2_1: {
    question: '¿Qué es un algoritmo en programación?',
    options: [
      { text: 'Un conjunto de pasos ordenados para resolver un problema o tarea', isCorrect: true },
      { text: 'Una tecla del teclado de la computadora', isCorrect: false },
      { text: 'Un dibujo de un robot sin instrucciones', isCorrect: false }
    ],
    hint: 'Pensá en cómo guiamos a Bity paso a paso con las flechas de dirección.'
  },
  item_g2_2: {
    question: '¿Qué pasa si cambiamos el orden de las instrucciones en una receta?',
    options: [
      { text: 'El resultado no será el esperado y la receta saldrá mal', isCorrect: true },
      { text: 'Todo saldrá igual de bien por arte de magia', isCorrect: false },
      { text: 'La computadora arreglará los ingredientes sola', isCorrect: false }
    ],
    hint: '¡No podemos hornear una torta antes de mezclar la harina y los huevos!'
  },
  item_g2_3: {
    question: '¿Cuál de estas secuencias es un algoritmo completo para lavarse los dientes?',
    options: [
      { text: 'Poner pasta en el cepillo, cepillar los dientes y enjuagar con agua', isCorrect: true },
      { text: 'Mirar el cepillo de dientes en el vaso', isCorrect: false },
      { text: 'Enjuagarse la boca antes de buscar la pasta', isCorrect: false }
    ],
    hint: 'Un algoritmo completo tiene un inicio, pasos claros y cumple su tarea.'
  },

  // ----------------- 3.º GRADO -----------------
  item_g3_1: {
    question: '¿Por qué las computadoras necesitan instrucciones tan precisas?',
    options: [
      { text: 'Porque solo ejecutan con exactitud lo que les indicamos en el código', isCorrect: true },
      { text: 'Porque pueden adivinar lo que pensamos sin explicárselo', isCorrect: false },
      { text: 'Porque se mueven solas al azar cuando nadie las mira', isCorrect: false }
    ],
    hint: 'Bity no adivina a dónde querés ir: debés indicarle cada flecha en el orden exacto.'
  },
  item_g3_2: {
    question: 'Al preparar un jugo de frutas natural, ¿cuál es el orden correcto?',
    options: [
      { text: 'Lavar la fruta, cortarla con cuidado, exprimirla y servir en un vaso', isCorrect: true },
      { text: 'Tomar del vaso vacío, tirar las semillas y luego cortar la fruta', isCorrect: false },
      { text: 'Exprimir la fruta sin lavarla y tirar el vaso al piso', isCorrect: false }
    ],
    hint: 'El orden lógico garantiza que el resultado sea seguro y delicioso.'
  },
  item_g3_3: {
    question: '¿Qué es una "instrucción" elemental dentro de un algoritmo?',
    options: [
      { text: 'Una acción clara e individual que indica qué hacer en ese paso', isCorrect: true },
      { text: 'Un adorno decorativo en la pantalla del juego', isCorrect: false },
      { text: 'El nombre del fabricante de la computadora', isCorrect: false }
    ],
    hint: 'Cada flecha que presionás (Arriba, Abajo, etc.) es una instrucción individual.'
  },
  item_g3_4: {
    question: '¿Cuál de las siguientes acciones NO representa un algoritmo?',
    options: [
      { text: 'Mirar una pared sin realizar ningún plan ni acción', isCorrect: true },
      { text: 'La secuencia de pasos para cruzar la calle con precaución', isCorrect: false },
      { text: 'Las instrucciones para resolver un rompecabezas paso a paso', isCorrect: false }
    ],
    hint: 'Un algoritmo requiere acciones planificadas para alcanzar un resultado.'
  },

  // ----------------- 4.º GRADO -----------------
  item_g4_1: {
    question: '¿Qué significa "depurar" o hacer "debugging" de un algoritmo?',
    options: [
      { text: 'Encontrar y corregir errores en las instrucciones para que funcione correctamente', isCorrect: true },
      { text: 'Borrar todo el código y abandonar la tarea', isCorrect: false },
      { text: 'Cambiar el color de fondo para ocultar los problemas', isCorrect: false }
    ],
    hint: 'Si Bity choca con un asteroide, revisamos el programa y corregimos la flecha equivocada.'
  },
  item_g4_2: {
    question: 'Si dos algoritmos resuelven el mismo problema, ¿cuál se considera mejor?',
    options: [
      { text: 'El que alcanza la meta con menos pasos y optimiza recursos de memoria y tiempo', isCorrect: true },
      { text: 'El que utiliza la mayor cantidad de instrucciones posibles sin importar el orden', isCorrect: false },
      { text: 'El que tarda más tiempo en completarse', isCorrect: false }
    ],
    hint: 'La eficiencia computacional busca resolver el problema con el menor costo posible.'
  },
  item_g4_3: {
    question: '¿Por qué decimos que todo algoritmo debe ser "finito"?',
    options: [
      { text: 'Porque debe tener un número determinado de pasos y finalizar con éxito', isCorrect: true },
      { text: 'Porque debe tener únicamente una sola instrucción', isCorrect: false },
      { text: 'Porque los robots se apagan si leen mucho código', isCorrect: false }
    ],
    hint: 'Un programa que nunca termina entra en un bucle infinito y bloquea el sistema.'
  },
  item_g4_4: {
    question: '¿Qué rol cumple una condición o decisión en un flujo algorítmico?',
    options: [
      { text: 'Permite evaluar el entorno y bifurcar el camino según se cumpla o no una condición', isCorrect: true },
      { text: 'Obliga a reiniciar la computadora siempre en el mismo paso', isCorrect: false },
      { text: 'Elimina todas las instrucciones anteriores sin aviso', isCorrect: false }
    ],
    hint: 'Por ejemplo: "SI hay un asteroide adelante, doblar; SI NO, avanzar derecho".'
  },

  // ----------------- 5.º GRADO -----------------
  item_g5_1: {
    question: '¿Qué propiedad garantiza que un algoritmo sea "determinista"?',
    options: [
      { text: 'Que para las mismas entradas, siempre produce exactamente los mismos resultados paso a paso', isCorrect: true },
      { text: 'Que produce un resultado completamente aleatorio cada vez que se ejecuta', isCorrect: false },
      { text: 'Que solo funciona si la computadora tiene conexión a internet de alta velocidad', isCorrect: false }
    ],
    hint: 'La reproducibilidad y previsibilidad son esenciales en los algoritmos científicos.'
  },
  item_g5_2: {
    question: '¿En qué consiste la técnica de "descomposición algorítmica"?',
    options: [
      { text: 'En dividir un problema grande y complejo en subproblemas más simples y manejables', isCorrect: true },
      { text: 'En romper el hardware de la máquina en piezas pequeñas', isCorrect: false },
      { text: 'En mezclar todas las instrucciones sin ningún orden', isCorrect: false }
    ],
    hint: 'Dividir para reinar: resolvemos cada tramo del laberinto antes de ensamblar la ruta completa.'
  },
  item_g5_3: {
    question: 'En análisis computacional, ¿qué evalúa la complejidad temporal de un algoritmo?',
    options: [
      { text: 'Cómo escala la cantidad de operaciones requeridas a medida que crece el tamaño del problema', isCorrect: true },
      { text: 'La hora exacta en que el alumno inició la sesión en la plataforma', isCorrect: false },
      { text: 'La velocidad de tipeo del programador en el teclado', isCorrect: false }
    ],
    hint: 'Medimos el costo en número de instrucciones fundamentales en función de las variables de entrada.'
  },
  item_g5_4: {
    question: '¿Qué caracteriza a un algoritmo generalizable y modular?',
    options: [
      { text: 'Que su estructura lógica puede reutilizarse para resolver una familia entera de problemas afines', isCorrect: true },
      { text: 'Que está programado para funcionar una sola vez y luego autodestruirse', isCorrect: false },
      { text: 'Que no utiliza ninguna variable ni regla lógica estándar', isCorrect: false }
    ],
    hint: 'Un algoritmo de navegación eficaz funciona en cualquier mapa, no solo en uno particular.'
  },
  item_g5_5: {
    question: 'Al comparar dos algoritmos válidos para el mismo objetivo, ¿por qué preferimos la solución óptima?',
    options: [
      { text: 'Porque minimiza el uso de CPU y memoria y simplifica el mantenimiento del código', isCorrect: true },
      { text: 'Porque está prohibido usar más de tres líneas de código por ley', isCorrect: false },
      { text: 'No existe ninguna diferencia práctica entre ejecutar 5 pasos o 500 pasos', isCorrect: false }
    ],
    hint: 'En sistemas a gran escala, la optimización ahorra energía, tiempo y memoria de procesamiento.'
  }
};

// Algoritmo de aleatorización Fisher-Yates (garantiza opciones distribuidas al azar)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

  // ============================================================
  // 4.5. NUEVA SECCIÓN: EJERCICIOS DE ALGORITMOS CON BLOQUES
  //      (15 Desafíos: 3 Mapas por Grado de 1.º a 5.º Grado)
  // ============================================================
  const ALGORITMOS_BLOCK_DEFS = {
    start: {
      id: 'start',
      label: 'AL EMPEZAR A EJECUTAR',
      arrow: '▶',
      isHeader: true
    },
    down: {
      id: 'down',
      label: 'MOVER HACIA ABAJO',
      arrow: '↓',
      dx: 0,
      dy: 1,
      isMovement: true,
      colorClass: 'pblock-down'
    },
    up: {
      id: 'up',
      label: 'MOVER HACIA ARRIBA',
      arrow: '↑',
      dx: 0,
      dy: -1,
      isMovement: true,
      colorClass: 'pblock-up'
    },
    right: {
      id: 'right',
      label: 'MOVER HACIA LA DERECHA',
      arrow: '→',
      dx: 1,
      dy: 0,
      isMovement: true,
      colorClass: 'pblock-right'
    },
    left: {
      id: 'left',
      label: 'MOVER HACIA LA IZQUIERDA',
      arrow: '←',
      dx: -1,
      dy: 0,
      isMovement: true,
      colorClass: 'pblock-left'
    },
    // Bloques de Acción para completar las misiones
    grab_gift: {
      id: 'grab_gift',
      label: 'AGARRAR REGALO',
      arrow: '🎁',
      icon: '🎁',
      isAction: true,
      colorClass: 'pblock-action-gift'
    },
    buy_gift: {
      id: 'buy_gift',
      label: 'COMPRAR REGALO',
      arrow: '🛍️',
      icon: '🛍️',
      isAction: true,
      colorClass: 'pblock-action-buy'
    },
    grab_star: {
      id: 'grab_star',
      label: 'AGARRAR ESTRELLA',
      arrow: '⭐',
      icon: '⭐',
      isAction: true,
      colorClass: 'pblock-action-star'
    },
    deliver_gift: {
      id: 'deliver_gift',
      label: 'ENTREGAR REGALO',
      arrow: '🎁',
      icon: '🏠',
      isAction: true,
      colorClass: 'pblock-action-deliver'
    },
    open_gift: {
      id: 'open_gift',
      label: 'ABRIR REGALO',
      arrow: '🎀',
      icon: '🎀',
      isAction: true,
      colorClass: 'pblock-action-open'
    },
    enter_shop: {
      id: 'enter_shop',
      label: 'ENTRAR A LA TIENDA',
      arrow: '🏪',
      icon: '🏪',
      isAction: true,
      colorClass: 'pblock-action-shop'
    }
  };

  const ALGORITMOS_EXERCISES_GRADES_META = {
    1: {
      grade: 1,
      title: '1.º Grado',
      badge: '1.º Grado',
      name: 'Primeros Pasos en la Nieve',
      levelTag: 'Nivel Inicial',
      icon: '🎁',
      accent: '#22c55e',
      desc: 'Recorridos cortos y directos de 2 a 4 movimientos para dar los primeros pasos con Bity.',
      description: 'Recorridos cortos y directos de 2 a 4 movimientos para dar los primeros pasos con Bity.',
      movesRange: '2 a 4 movimientos'
    },
    2: {
      grade: 2,
      title: '2.º Grado',
      badge: '2.º Grado',
      name: 'Senderos del Bosque Navideño',
      levelTag: 'Nivel Básico',
      icon: '🎄',
      accent: '#06b6d4',
      desc: 'Recorridos de 4 a 6 movimientos con obstáculos navideños para comenzar a anticipar el camino.',
      description: 'Recorridos de 4 a 6 movimientos con obstáculos navideños para comenzar a anticipar el camino.',
      movesRange: '4 a 6 movimientos'
    },
    3: {
      grade: 3,
      title: '3.º Grado',
      badge: '3.º Grado',
      name: 'Caminos Nevados con Giros',
      levelTag: 'Nivel Intermedio',
      icon: '🛷',
      accent: '#f59e0b',
      desc: 'Caminos nevados con cambios de dirección, estrellas en ruta y entre 5 y 8 movimientos.',
      description: 'Caminos nevados con cambios de dirección, estrellas en ruta y entre 5 y 8 movimientos.',
      movesRange: '5 a 8 movimientos'
    },
    4: {
      grade: 4,
      title: '4.º Grado',
      badge: '4.º Grado',
      name: 'Exploradores del Valle Polar',
      levelTag: 'Nivel Avanzado',
      icon: '🏠',
      accent: '#a855f7',
      desc: 'Bosques nevados más amplios, caminos alternativos y planificación de 8 a 12 movimientos.',
      description: 'Bosques nevados más amplios, caminos alternativos y planificación de 8 a 12 movimientos.',
      movesRange: '8 a 12 movimientos'
    },
    5: {
      grade: 5,
      title: '5.º Grado',
      badge: '5.º Grado',
      name: 'Maestros del Polo Norte',
      levelTag: 'Nivel Avanzado Superior',
      icon: '🌟',
      accent: '#ef4444',
      desc: 'Grandes desafíos polares de 10 a 15 movimientos para planificar y buscar el recorrido más corto.',
      description: 'Grandes desafíos polares de 10 a 15 movimientos para planificar y buscar el recorrido más corto.',
      movesRange: '10 a 15 movimientos'
    }
  };

  const ALGORITMOS_BLOCK_EXERCISES = {
    // ----------------------------------------------------------
    // 1.º GRADO — NIVEL INICIAL (2 a 4 movimientos + acción)
    // ----------------------------------------------------------
    1: [
      {
        id: 1,
        grade: 1,
        title: 'Desafío 1: El Regalo de Bity',
        prompt: '¡Bity quiere encontrar su regalo de Navidad! Ayudalo a llegar hasta él y usar AGARRAR REGALO.',
        goalIcon: '🎁',
        goalName: 'su regalo de Navidad',
        victoryMsg: '¡MUY BIEN! ¡BITY ENCONTRÓ Y AGARRÓ SU REGALO!',
        cols: 4,
        rows: 3,
        start: { x: 0, y: 1 },
        goal: { x: 2, y: 1 },
        availableActions: ['grab_gift'],
        goalActions: ['grab_gift'],
        optimalSteps: 3,
        grid: [
          [1, 0, 0, 1],
          [0, 0, 0, 0],
          [1, 0, 0, 1]
        ]
      },
      {
        id: 2,
        grade: 1,
        title: 'Desafío 2: El Árbol de Navidad',
        prompt: 'Bity necesita llegar hasta el árbol de Navidad. ¿Qué instrucciones de movimiento tiene que seguir?',
        goalIcon: '🎄',
        goalName: 'el árbol de Navidad',
        victoryMsg: '¡MUY BIEN! ¡BITY LLEGÓ AL ÁRBOL DE NAVIDAD!',
        cols: 4,
        rows: 4,
        start: { x: 1, y: 0 },
        goal: { x: 1, y: 3 },
        availableActions: [],
        goalActions: [],
        optimalSteps: 3,
        grid: [
          [1, 0, 0, 1],
          [0, 0, 1, 0],
          [1, 0, 0, 0],
          [1, 0, 0, 1]
        ]
      },
      {
        id: 3,
        grade: 1,
        title: 'Desafío 3: La Estrella Brillante',
        prompt: '¡Una estrella mágica brilla en la nieve! Ayudá a Bity a llegar hasta la estrella y usar AGARRAR ESTRELLA.',
        goalIcon: '⭐',
        goalName: 'la estrella de Navidad',
        victoryMsg: '¡MUY BIEN! ¡BITY AGARRÓ LA ESTRELLA DE NAVIDAD!',
        cols: 4,
        rows: 4,
        start: { x: 0, y: 2 },
        goal: { x: 2, y: 0 },
        availableActions: ['grab_star'],
        goalActions: ['grab_star'],
        optimalSteps: 5,
        grid: [
          [1, 0, 0, 1],
          [0, 0, 0, 0],
          [0, 0, 1, 0],
          [1, 0, 0, 1]
        ]
      }
    ],

    // ----------------------------------------------------------
    // 2.º GRADO — NIVEL BÁSICO (4 a 6 movimientos + acción)
    // ----------------------------------------------------------
    2: [
      {
        id: 1,
        grade: 2,
        title: 'Desafío 1: Regalo detrás de los Obstáculos',
        prompt: 'Bity encontró un regalo detrás de algunos obstáculos. ¡Ayudalo a llegar sin chocar y agarrar el regalo!',
        goalIcon: '🎁',
        goalName: 'su regalo',
        victoryMsg: '¡LO CONSIGUIÓ! ¡AHORA BITY TIENE SU REGALO!',
        cols: 5,
        rows: 4,
        start: { x: 0, y: 1 },
        goal: { x: 3, y: 1 },
        availableActions: ['grab_gift'],
        goalActions: ['grab_gift'],
        optimalSteps: 6,
        grid: [
          [1, 0, 1, 0, 1],
          [0, 0, 1, 0, 0],
          [0, 0, 0, 0, 1],
          [1, 1, 0, 1, 1]
        ]
      },
      {
        id: 2,
        grade: 2,
        title: 'Desafío 2: Entrega en la Casa Navideña',
        prompt: 'Bity lleva un regalo especial hasta la casa navideña 🏠. ¡Ayudalo a llegar y entregar el regalo!',
        goalIcon: '🏠',
        goalName: 'la casa navideña',
        victoryMsg: '¡MUY BIEN! ¡BITY LLEGÓ A LA CASA NAVIDEÑA Y ENTREGÓ EL REGALO!',
        cols: 5,
        rows: 5,
        start: { x: 0, y: 0 },
        goal: { x: 3, y: 3 },
        startsWithGift: true,
        availableActions: ['deliver_gift'],
        goalActions: ['deliver_gift'],
        optimalSteps: 7,
        grid: [
          [0, 1, 0, 0, 1],
          [0, 1, 0, 1, 0],
          [0, 0, 0, 0, 0],
          [1, 0, 1, 0, 1],
          [1, 0, 0, 0, 1]
        ]
      },
      {
        id: 3,
        grade: 2,
        title: 'Desafío 3: La Estrella y el Árbol',
        prompt: 'Bity debe llegar hasta la estrella ⭐, usar AGARRAR ESTRELLA en esa casilla y luego continuar hasta el árbol de Navidad 🎄.',
        goalIcon: '🎄',
        goalName: 'el árbol de Navidad',
        victoryMsg: '¡MUY BIEN! ¡BITY AGARRÓ LA ESTRELLA Y LLEGÓ AL ÁRBOL!',
        cols: 5,
        rows: 5,
        start: { x: 0, y: 3 },
        collectible: { x: 2, y: 3, icon: '⭐', name: 'la estrella', requiredAction: 'grab_star' },
        goal: { x: 2, y: 0 },
        availableActions: ['grab_star'],
        goalActions: [],
        optimalSteps: 6,
        grid: [
          [1, 0, 0, 0, 1],
          [0, 1, 0, 1, 0],
          [0, 0, 0, 1, 0],
          [0, 0, 0, 0, 1],
          [1, 1, 0, 1, 1]
        ]
      }
    ],

    // ----------------------------------------------------------
    // 3.º GRADO — NIVEL INTERMEDIO (5 a 8 movimientos + acción)
    // ----------------------------------------------------------
    3: [
      {
        id: 1,
        grade: 3,
        title: 'Desafío 1: La Caja de Regalo',
        prompt: 'Bity encontró una caja de regalo, pero necesita llegar hasta ella sin chocar con los obstáculos y abrir el regalo.',
        goalIcon: '🎁',
        goalName: 'la caja de regalo',
        victoryMsg: '¡MUY BIEN! ¡BITY LLEGÓ A LA CAJA Y ABRIÓ SU REGALO!',
        cols: 6,
        rows: 5,
        start: { x: 0, y: 2 },
        goal: { x: 4, y: 1 },
        availableActions: ['open_gift'],
        goalActions: ['open_gift'],
        optimalSteps: 8,
        grid: [
          [1, 0, 0, 1, 0, 1],
          [0, 0, 0, 1, 0, 0],
          [0, 1, 0, 0, 0, 1],
          [0, 1, 0, 1, 0, 0],
          [1, 0, 0, 1, 1, 1]
        ]
      },
      {
        id: 2,
        grade: 3,
        title: 'Desafío 2: La Tienda Navideña',
        prompt: 'Bity debe atravesar el camino nevado hasta llegar a la tienda navideña 🏪 y comprar un regalo.',
        goalIcon: '🏪',
        goalName: 'la tienda navideña',
        victoryMsg: '¡MUY BIEN! ¡BITY LLEGÓ A LA TIENDA Y COMPRÓ EL REGALO!',
        cols: 6,
        rows: 5,
        start: { x: 0, y: 1 },
        goal: { x: 5, y: 3 },
        availableActions: ['buy_gift'],
        goalActions: ['buy_gift'],
        optimalSteps: 8,
        grid: [
          [0, 0, 0, 1, 0, 1],
          [0, 1, 0, 1, 0, 0],
          [0, 1, 0, 1, 1, 0],
          [0, 0, 0, 0, 0, 0],
          [1, 1, 0, 1, 0, 1]
        ]
      },
      {
        id: 3,
        grade: 3,
        title: 'Desafío 3: Estrella en el Sendero',
        prompt: 'Bity debe llegar hasta la estrella dorada ⭐, usar AGARRAR ESTRELLA y luego llegar hasta su destino en el árbol 🎄.',
        goalIcon: '🎄',
        goalName: 'el árbol de Navidad',
        victoryMsg: '¡MUY BIEN! ¡BITY AGARRÓ LA ESTRELLA Y LLEGÓ A SU DESTINO!',
        cols: 6,
        rows: 5,
        start: { x: 0, y: 2 },
        collectible: { x: 2, y: 1, icon: '⭐', name: 'la estrella', requiredAction: 'grab_star' },
        goal: { x: 5, y: 1 },
        availableActions: ['grab_star'],
        goalActions: [],
        optimalSteps: 9,
        grid: [
          [1, 0, 0, 0, 0, 0],
          [0, 0, 0, 1, 0, 0],
          [0, 1, 0, 1, 0, 1],
          [0, 1, 0, 1, 0, 0],
          [1, 0, 0, 0, 0, 1]
        ]
      }
    ],

    // ----------------------------------------------------------
    // 4.º GRADO — NIVEL AVANZADO (8 a 12 movimientos + acciones)
    // ----------------------------------------------------------
    4: [
      {
        id: 1,
        grade: 4,
        title: 'Desafío 1: El Bosque Nevado',
        prompt: 'Bity debe atravesar el bosque nevado, llegar hasta su regalo de Navidad 🎁 y agarrarlo. ¡Analizá qué camino conviene más!',
        goalIcon: '🎁',
        goalName: 'su regalo',
        victoryMsg: '¡MUY BIEN! ¡BITY ATRAVESÓ EL BOSQUE Y AGARRÓ SU REGALO!',
        cols: 7,
        rows: 6,
        start: { x: 0, y: 4 },
        goal: { x: 6, y: 1 },
        availableActions: ['grab_gift'],
        goalActions: ['grab_gift'],
        optimalSteps: 10,
        grid: [
          [1, 0, 0, 0, 1, 0, 0],
          [0, 0, 1, 0, 1, 0, 0],
          [0, 1, 0, 0, 0, 0, 1],
          [0, 0, 0, 1, 1, 0, 0],
          [0, 1, 0, 0, 0, 1, 0],
          [1, 1, 0, 1, 0, 0, 0]
        ]
      },
      {
        id: 2,
        grade: 4,
        title: 'Desafío 2: La Tienda del Valle Polar',
        prompt: 'Bity necesita llegar a la tienda del valle polar 🏪 evitando los obstáculos, entrar a la tienda y comprar el regalo.',
        goalIcon: '🏪',
        goalName: 'la tienda navideña',
        victoryMsg: '¡MUY BIEN! ¡BITY ENTRÓ A LA TIENDA Y COMPRÓ EL REGALO DE NAVIDAD!',
        cols: 7,
        rows: 6,
        start: { x: 0, y: 0 },
        goal: { x: 6, y: 5 },
        availableActions: ['enter_shop', 'buy_gift'],
        goalActions: ['enter_shop', 'buy_gift'],
        optimalSteps: 13,
        grid: [
          [0, 0, 1, 0, 0, 0, 1],
          [1, 0, 1, 0, 1, 0, 0],
          [0, 0, 0, 0, 1, 0, 1],
          [0, 1, 1, 0, 0, 0, 0],
          [0, 0, 1, 1, 1, 0, 1],
          [1, 0, 0, 0, 0, 0, 0]
        ]
      },
      {
        id: 3,
        grade: 4,
        title: 'Desafío 3: Un Regalo para la Casa Navideña',
        prompt: 'Bity debe llegar hasta el regalo 🎁 en el camino, agarrarlo y luego llevarlo hasta la casa navideña 🏠 para entregarlo.',
        goalIcon: '🏠',
        goalName: 'la casa navideña',
        victoryMsg: '¡EXCELENTE! ¡BITY AGARRÓ EL REGALO Y LO ENTREGÓ EN LA CASA NAVIDEÑA!',
        cols: 7,
        rows: 6,
        start: { x: 0, y: 5 },
        collectible: { x: 3, y: 2, icon: '🎁', name: 'el regalo', requiredAction: 'grab_gift' },
        goal: { x: 6, y: 0 },
        availableActions: ['grab_gift', 'deliver_gift'],
        goalActions: ['deliver_gift'],
        optimalSteps: 13,
        grid: [
          [1, 0, 0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0, 0, 1],
          [0, 1, 1, 0, 1, 0, 0],
          [0, 0, 0, 0, 1, 1, 0],
          [1, 1, 0, 1, 0, 0, 0],
          [0, 0, 0, 1, 0, 1, 1]
        ]
      }
    ],

    // ----------------------------------------------------------
    // 5.º GRADO — NIVEL AVANZADO SUPERIOR (10 a 15 movimientos + acciones)
    // ----------------------------------------------------------
    5: [
      {
        id: 1,
        grade: 5,
        title: 'Desafío 1: El Gran Laberinto Polar',
        prompt: 'Bity debe encontrar su regalo 🎁 atravesando el gran laberinto polar, agarrarlo y luego abrirlo. ¡Planificá todo el algoritmo!',
        goalIcon: '🎁',
        goalName: 'su regalo',
        victoryMsg: '¡MUY BIEN! ¡BITY ENCONTRÓ, AGARRÓ Y ABRIÓ SU REGALO!',
        cols: 8,
        rows: 6,
        start: { x: 0, y: 5 },
        goal: { x: 7, y: 0 },
        availableActions: ['grab_gift', 'open_gift'],
        goalActions: ['grab_gift', 'open_gift'],
        optimalSteps: 14,
        grid: [
          [1, 0, 0, 0, 1, 0, 0, 0],
          [0, 0, 1, 0, 0, 0, 1, 0],
          [0, 1, 1, 0, 1, 0, 1, 0],
          [0, 0, 0, 0, 1, 0, 0, 0],
          [1, 1, 0, 1, 1, 1, 1, 0],
          [0, 0, 0, 0, 0, 0, 0, 0]
        ]
      },
      {
        id: 2,
        grade: 5,
        title: 'Desafío 2: Alternativas en el Valle Nevado',
        prompt: 'Bity debe recorrer el camino nevado con diferentes alternativas hasta llegar al trineo 🛷.',
        goalIcon: '🛷',
        goalName: 'el trineo de Navidad',
        victoryMsg: '¡MUY BIEN! ¡BITY RECORRIÓ EL CAMINO NEVADO HASTA EL TRINEO!',
        cols: 8,
        rows: 6,
        start: { x: 0, y: 0 },
        goal: { x: 7, y: 5 },
        availableActions: [],
        goalActions: [],
        optimalSteps: 12,
        grid: [
          [0, 0, 0, 1, 0, 0, 0, 1],
          [0, 1, 0, 1, 0, 1, 0, 0],
          [0, 1, 0, 0, 0, 1, 1, 0],
          [0, 0, 1, 1, 0, 0, 0, 0],
          [1, 0, 0, 1, 1, 1, 0, 1],
          [1, 1, 0, 0, 0, 0, 0, 0]
        ]
      },
      {
        id: 3,
        grade: 5,
        title: 'Desafío 3: Misión Estrella y Regalo Cumbre',
        prompt: 'Bity debe llegar hasta la estrella polar ⭐ y agarrarla, y luego continuar hasta el regalo cumbre 🎁 y agarrarlo utilizando la menor cantidad posible de movimientos.',
        goalIcon: '🎁',
        goalName: 'el regalo cumbre',
        victoryMsg: '¡MUY BIEN! ¡BITY AGARRÓ LA ESTRELLA Y SU REGALO EN EL DESAFÍO CUMBRE!',
        cols: 8,
        rows: 6,
        start: { x: 0, y: 5 },
        collectible: { x: 4, y: 2, icon: '⭐', name: 'la estrella polar', requiredAction: 'grab_star' },
        goal: { x: 7, y: 0 },
        availableActions: ['grab_star', 'grab_gift'],
        goalActions: ['grab_gift'],
        optimalSteps: 14,
        grid: [
          [1, 0, 0, 0, 1, 0, 0, 0],
          [0, 0, 1, 0, 1, 0, 1, 0],
          [0, 1, 1, 0, 0, 0, 1, 0],
          [0, 0, 0, 0, 1, 0, 0, 0],
          [0, 1, 1, 0, 1, 1, 1, 0],
          [0, 0, 0, 0, 0, 0, 0, 0]
        ]
      }
    ]
  };

  // ============================================================
  // 5. CLASE PRINCIPAL DEL MÓDULO ALGORITMOS
  // ============================================================
  class AlgorithmsModule {
    constructor() {
      this.currentGrade = 1;
      this.currentStep = 1;
      this.totalSteps = 8;
      this.completedSteps = new Set();
      this.answeredItems = new Set();
      this.starsCount = 0;

      // Sección activa dentro del módulo Algoritmos: 'class1' | 'exercises'
      this.activeSection = 'class1';

      // Estado de la nueva sección "EJERCICIOS DE ALGORITMOS"
      this.exViewMode = 'grade_select'; // 'grade_select' | 'workspace'
      this.exGrade = 1;
      this.exMapIndex = 0; // 0, 1, 2
      this.exBlocks = [];
      this.exInsertIndex = null; // null = insertar al final
      this.exBityPos = { x: 0, y: 0 };
      this.exBityFacing = 'right';
      this.exCollectiblePicked = false;
      this.exCompletedGoalActions = [];
      this.exHasGift = false;
      this.exHasStar = false;
      this.exGiftOpened = false;
      this.exGiftDelivered = false;
      this.exEnteredShop = false;
      this.exCarryingBadge = null;
      this.exExecMode = 'idle'; // 'idle' | 'running' | 'step' | 'won' | 'error'
      this.exStepCursor = -1;
      this.exIsAnimatingStep = false;
      this.exTimerId = null;
      this.exFeedback = null;
      this.exDragPayload = null;
      this.exCompletedByGrade = { 1: new Set(), 2: new Set(), 3: new Set(), 4: new Set(), 5: new Set() };
      this.loadExercisesProgress();
      
      // Estado de actividades cotidianas
      this.selectedEverydayAct = 'cafe';
      this.everydayState = {
        cafe: { placed: [], selectedBlock: null, completed: false, errorMsg: null },
        jugo: { placed: [], selectedBlock: null, completed: false, errorMsg: null },
        mochila: { placed: [], selectedBlock: null, completed: false, errorMsg: null },
        habitacion: { placed: [], selectedBlock: null, completed: false, errorMsg: null }
      };

      // Estado de programación de laberintos
      this.program = [];
      this.bityPos = { x: 1, y: 1 };
      this.bityFacing = 'right';
      this.isMoving = false;
      this.inputQueue = [];
      this.mazeResult = null; // null | 'reached' | 'collision'

      // Transición animada
      this.isTransitioning = false;

      // Estado de Pregunta de Parte 1
      this.orderQuestionAnswered = false;
      this.orderQuestionAnswer = null;

      // Pista interactiva de Bity
      this.activeHint = null;
    }

    // Adaptación textual según grado: 1.º Grado TODO EN MAYÚSCULAS
    txt(str) {
      if (!str) return '';
      if (this.currentGrade === 1) {
        return str.toUpperCase();
      }
      return str;
    }

    // Adaptación textual para la sección Ejercicios de Algoritmos según el grado seleccionado
    exTxt(str) {
      if (!str) return '';
      if (this.exGrade === 1) {
        return str.toUpperCase();
      }
      return str;
    }

    playSound(name) {
      try {
        if (typeof window !== 'undefined' && window.MagicAudioEngine) {
          if (name === 'victory' && typeof window.MagicAudioEngine.playVictory === 'function') {
            window.MagicAudioEngine.playVictory();
            return;
          }
          if (name === 'pop' && typeof window.MagicAudioEngine.playPop === 'function') {
            window.MagicAudioEngine.playPop();
            return;
          }
          if (name === 'trash' && typeof window.MagicAudioEngine.playTrash === 'function') {
            window.MagicAudioEngine.playTrash();
            return;
          }
          if (name === 'error' && typeof window.MagicAudioEngine.playError === 'function') {
            window.MagicAudioEngine.playError();
            return;
          }
          if (typeof window.MagicAudioEngine.playClick === 'function') {
            window.MagicAudioEngine.playClick();
            return;
          }
        }
      } catch (e) {
        // Audio fallback safe
      }
    }

    startClass(grade = 1, classNum = 1) {
      this.stopExExecution();
      this.currentGrade = parseInt(grade) || 1;
      this.exGrade = this.currentGrade;
      this.activeSection = 'class1';
      this.loadSavedProgress();
      this.loadExercisesProgress();
      this.resetMazeState();
      this.orderQuestionAnswered = false;
      this.orderQuestionAnswer = null;
      this.activeHint = null;
      this.isTransitioning = false;
      this.inputQueue = [];
      this.isMoving = false;

      // Iniciar en el primer paso pendiente o en el paso 1
      if (!this.currentStep || this.currentStep < 1 || this.currentStep > this.totalSteps) {
        this.currentStep = 1;
      }

      if (typeof window !== 'undefined' && typeof window.appSyncHistory === 'function') {
        window.appSyncHistory(`#programacion/grado-${this.currentGrade}/algoritmos/clase-${parseInt(classNum, 10) || 1}`, {
          screenId: 'screen-coding-algorithms',
          grade: this.currentGrade,
          subView: 'class1',
          classNum: parseInt(classNum, 10) || 1
        });
      }

      this.render();
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
      }
    }

    loadSavedProgress() {
      try {
        const raw = localStorage.getItem(`lego_algorithms_class1_progress_g${this.currentGrade}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.completedSteps)) {
            this.completedSteps = new Set(parsed.completedSteps);
          }
          if (Array.isArray(parsed.answeredItems)) {
            this.answeredItems = new Set(parsed.answeredItems);
          }
        } else {
          this.completedSteps = new Set();
          this.answeredItems = new Set();
        }
      } catch (e) {
        this.completedSteps = new Set();
        this.answeredItems = new Set();
      }
      this.starsCount = this.answeredItems.size;
    }

    // Guardar progreso SIN salir del módulo (NO llama a renderSyllabus)
    saveProgress() {
      try {
        const isCompleted = this.completedSteps.size >= this.totalSteps;
        const data = {
          grade: this.currentGrade,
          classNum: 1,
          completedSteps: Array.from(this.completedSteps),
          answeredItems: Array.from(this.answeredItems),
          stars: this.answeredItems.size,
          isCompleted: isCompleted,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem(`lego_algorithms_class1_progress_g${this.currentGrade}`, JSON.stringify(data));
      } catch (e) {}
    }

    getStarsCount() {
      return this.answeredItems.size;
    }

    selectStep(stepNum) {
      const oldModal = document.getElementById('alg-transition-modal');
      if (oldModal) oldModal.remove();
      const oldQModal = document.getElementById('alg-question-modal');
      if (oldQModal) oldQModal.remove();

      this.stopExExecution();
      this.activeSection = 'class1';
      this.isTransitioning = false;
      this.inputQueue = [];
      this.isMoving = false;
      this.currentStep = stepNum;
      this.activeHint = null;
      this.playSound('click');
      
      // Configurar actividad cotidiana activa según el paso y el grado
      if (stepNum === 2) {
        // Bloque I: Café para 1°/2°, Jugo para 3°/4°/5°
        this.selectedEverydayAct = (this.currentGrade >= 3) ? 'jugo' : 'cafe';
      } else if (stepNum === 3) {
        // Bloque II: Mochila para 1°/2°, Habitación para 3°/4°/5°
        this.selectedEverydayAct = (this.currentGrade >= 3) ? 'habitacion' : 'mochila';
      } else if (stepNum >= 4) {
        this.program = [];
        this.resetMazeState();
      }

      this.render();
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
      }
    }

    nextStep() {
      if (this.currentStep < this.totalSteps) {
        this.selectStep(this.currentStep + 1);
      }
    }

    prevStep() {
      if (this.currentStep > 1) {
        this.selectStep(this.currentStep - 1);
      }
    }

    showAnimatedTransition(msg, callback) {
      const oldModal = document.getElementById('alg-transition-modal');
      if (oldModal) oldModal.remove();

      this.isTransitioning = true;
      this.playSound('victory');

      const modal = document.createElement('div');
      modal.id = 'alg-transition-modal';
      modal.className = 'alg-transition-modal animate-fade-in';
      modal.innerHTML = `
        <div class="alg-transition-card animate-scale-up">
          <div class="transition-stars">✨ ⭐ 🌟 ⭐ ✨</div>
          <div class="transition-avatar">${getBitySvg('celebrating')}</div>
          <h3 class="transition-text">${this.txt(msg)}</h3>
          <div class="transition-bar"><div class="transition-bar-fill"></div></div>
        </div>
      `;
      document.body.appendChild(modal);

      setTimeout(() => {
        if (modal && modal.parentNode) modal.remove();
        this.isTransitioning = false;
        if (typeof callback === 'function') callback();
      }, 2200);
    }

    handleBackButton() {
      if (this.activeSection === 'exercises') {
        this.stopExExecution();
        if (this.exViewMode === 'workspace') {
          this.showExercisesGradeSelect();
        } else {
          this.activeSection = 'class1';
          this.playSound('click');
          this.render();
        }
        return;
      }
      if (this.currentStep > 1) {
        this.selectStep(1);
      } else {
        this.exitModule();
      }
    }

    // ============================================================
    // NUEVA SECCIÓN INDEPENDIENTE: EJERCICIOS DE ALGORITMOS CON BLOQUES
    // (Inspirada en Pilas Bloques — 1.º a 5.º Grado • 15 Desafíos)
    // ============================================================
    loadExercisesProgress() {
      this.exCompletedByGrade = { 1: new Set(), 2: new Set(), 3: new Set(), 4: new Set(), 5: new Set() };
      try {
        const raw = localStorage.getItem('lego_algorithms_block_exercises_progress');
        if (raw) {
          const parsed = JSON.parse(raw);
          for (let g = 1; g <= 5; g++) {
            if (parsed && Array.isArray(parsed[g])) {
              this.exCompletedByGrade[g] = new Set(parsed[g]);
            }
          }
        }
      } catch (e) {}
    }

    saveExercisesProgress() {
      try {
        const payload = {};
        for (let g = 1; g <= 5; g++) {
          payload[g] = Array.from(this.exCompletedByGrade[g] || []);
        }
        localStorage.setItem('lego_algorithms_block_exercises_progress', JSON.stringify(payload));
      } catch (e) {}
    }

    getTotalCompletedExercisesCount() {
      let total = 0;
      for (let g = 1; g <= 5; g++) {
        total += (this.exCompletedByGrade[g] ? this.exCompletedByGrade[g].size : 0);
      }
      return total;
    }

    getCurrentExMap() {
      const gradeMaps = ALGORITMOS_BLOCK_EXERCISES[this.exGrade] || ALGORITMOS_BLOCK_EXERCISES[1];
      return gradeMaps[this.exMapIndex] || gradeMaps[0];
    }

    stopExExecution() {
      if (this.exTimerId) {
        clearTimeout(this.exTimerId);
        this.exTimerId = null;
      }
      this.exIsAnimatingStep = false;
    }

    openBlockExercises(grade = null, mapIndex = 0) {
      const oldModal = document.getElementById('alg-transition-modal');
      if (oldModal) oldModal.remove();
      const oldQModal = document.getElementById('alg-question-modal');
      if (oldQModal) oldQModal.remove();

      this.stopExExecution();
      this.activeSection = 'exercises';
      this.loadExercisesProgress();
      this.playSound('pop');

      if (grade && grade >= 1 && grade <= 5) {
        this.exGrade = parseInt(grade);
        this.exViewMode = 'workspace';
        this.loadExerciseMap(mapIndex || 0, false);
      } else {
        this.exViewMode = 'grade_select';
      }

      if (typeof window !== 'undefined' && typeof window.appSyncHistory === 'function') {
        const g = this.exGrade || this.currentGrade || 1;
        const m = mapIndex || 0;
        window.appSyncHistory(`#programacion/grado-${g}/algoritmos/ej-${m + 1}`, {
          screenId: 'screen-coding-algorithms',
          grade: g,
          subView: 'exercises',
          exIdx: m
        });
      }

      this.render();
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
      }
    }

    closeBlockExercises() {
      this.stopExExecution();
      this.activeSection = 'class1';
      this.playSound('click');
      this.render();
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
      }
    }

    showExercisesGradeSelect() {
      this.stopExExecution();
      this.activeSection = 'exercises';
      this.exViewMode = 'grade_select';
      this.playSound('click');
      this.render();
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
      }
    }

    selectExerciseGrade(gradeNum, mapIdx = 0) {
      const g = parseInt(gradeNum);
      if (!g || g < 1 || g > 5) return;
      this.stopExExecution();
      this.activeSection = 'exercises';
      this.exGrade = g;
      this.exViewMode = 'workspace';
      this.playSound('pop');
      this.loadExerciseMap(mapIdx, true);
    }

    selectExerciseMap(mapIdx) {
      const gradeMaps = ALGORITMOS_BLOCK_EXERCISES[this.exGrade] || ALGORITMOS_BLOCK_EXERCISES[1];
      if (mapIdx < 0 || mapIdx >= gradeMaps.length) return;
      this.playSound('click');
      this.loadExerciseMap(mapIdx, true);
    }

    resetExRuntimeState(map) {
      const m = map || this.getCurrentExMap();
      this.exBityPos = { x: m.start.x, y: m.start.y };
      this.exBityFacing = m.startFacing || 'right';
      this.exCollectiblePicked = false;
      this.exCompletedGoalActions = [];
      this.exHasGift = !!m.startsWithGift;
      this.exHasStar = false;
      this.exGiftOpened = false;
      this.exGiftDelivered = false;
      this.exEnteredShop = false;
      this.exCarryingBadge = m.startsWithGift ? '🎁' : null;
      this.exExecMode = 'idle';
      this.exStepCursor = -1;
      this.exIsAnimatingStep = false;
      this.exFeedback = null;
    }

    loadExerciseMap(mapIdx = 0, shouldRender = true) {
      this.stopExExecution();
      const gradeMaps = ALGORITMOS_BLOCK_EXERCISES[this.exGrade] || ALGORITMOS_BLOCK_EXERCISES[1];
      this.exMapIndex = (mapIdx >= 0 && mapIdx < gradeMaps.length) ? mapIdx : 0;
      const map = this.getCurrentExMap();

      this.exBlocks = [];
      this.exInsertIndex = null;
      this.exDragPayload = null;
      this.resetExRuntimeState(map);

      if (shouldRender) {
        this.render();
      }
    }

    // Preparar estado limpio antes de modificar bloques si había una ejecución previa
    prepareExForCodeEdit() {
      if (this.exExecMode !== 'idle' || this.exStepCursor !== -1) {
        this.stopExExecution();
        const map = this.getCurrentExMap();
        this.resetExRuntimeState(map);
        this.refreshExMapBoardDOM();
      }
    }

    // Agregar bloque de movimiento o de acción (NUNCA permite duplicar AL EMPEZAR A EJECUTAR)
    addExBlock(blockKey, explicitInsertIndex = null) {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') return;
      if (blockKey === 'start' || !ALGORITMOS_BLOCK_DEFS[blockKey] || ALGORITMOS_BLOCK_DEFS[blockKey].isHeader) {
        // No permitir bloques de inicio duplicados
        this.playSound('error');
        return;
      }

      this.prepareExForCodeEdit();

      let targetIdx = this.exBlocks.length;
      if (typeof explicitInsertIndex === 'number' && explicitInsertIndex >= 0 && explicitInsertIndex <= this.exBlocks.length) {
        targetIdx = explicitInsertIndex;
      } else if (typeof this.exInsertIndex === 'number' && this.exInsertIndex >= 0 && this.exInsertIndex <= this.exBlocks.length) {
        targetIdx = this.exInsertIndex;
        // Avanzar el cursor de inserción para facilitar inserciones consecutivas
        this.exInsertIndex = targetIdx + 1;
      }

      this.exBlocks.splice(targetIdx, 0, blockKey);
      if (this.exInsertIndex !== null && this.exInsertIndex >= this.exBlocks.length) {
        this.exInsertIndex = null;
      }

      this.playSound('pop');
      this.refreshExProgramStackDOM();
    }

    removeExBlock(index) {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') return;
      if (index < 0 || index >= this.exBlocks.length) return;

      this.prepareExForCodeEdit();
      this.exBlocks.splice(index, 1);

      if (this.exInsertIndex !== null) {
        if (this.exInsertIndex > this.exBlocks.length) {
          this.exInsertIndex = null;
        } else if (index < this.exInsertIndex) {
          this.exInsertIndex = Math.max(0, this.exInsertIndex - 1);
        }
      }

      this.playSound('trash');
      this.refreshExProgramStackDOM();
    }

    moveExBlock(index, delta) {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') return;
      const targetIdx = index + delta;
      if (index < 0 || index >= this.exBlocks.length || targetIdx < 0 || targetIdx >= this.exBlocks.length) return;

      this.prepareExForCodeEdit();
      const temp = this.exBlocks[index];
      this.exBlocks[index] = this.exBlocks[targetIdx];
      this.exBlocks[targetIdx] = temp;

      this.playSound('click');
      this.refreshExProgramStackDOM();
    }

    setExInsertIndex(index) {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') return;
      if (index === null || index >= this.exBlocks.length || this.exInsertIndex === index) {
        this.exInsertIndex = null;
      } else {
        this.exInsertIndex = Math.max(0, index);
      }
      this.playSound('click');
      this.refreshExProgramStackDOM();
    }

    // ------------------------------------------------------------
    // SOPORTE DRAG & DROP PARA BLOQUES (Paleta -> Código y Reordenar)
    // ------------------------------------------------------------
    handleExPaletteDragStart(event, blockKey) {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') {
        if (event && event.preventDefault) event.preventDefault();
        return;
      }
      this.exDragPayload = { source: 'palette', dir: blockKey };
      if (event && event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'copy';
        try {
          event.dataTransfer.setData('text/plain', JSON.stringify(this.exDragPayload));
        } catch (e) {}
      }
    }

    handleExBlockDragStart(event, index) {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') {
        if (event && event.preventDefault) event.preventDefault();
        return;
      }
      this.exDragPayload = { source: 'program', fromIndex: index, dir: this.exBlocks[index] };
      if (event && event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        try {
          event.dataTransfer.setData('text/plain', JSON.stringify(this.exDragPayload));
        } catch (e) {}
      }
    }

    handleExDragOver(event, slotEl) {
      if (event && event.preventDefault) event.preventDefault();
      if (slotEl && !slotEl.classList.contains('drag-over')) {
        slotEl.classList.add('drag-over');
      }
    }

    handleExDragLeave(event, slotEl) {
      if (slotEl) {
        slotEl.classList.remove('drag-over');
      }
    }

    handleExDropOnSlot(event, targetIndex) {
      if (event && event.preventDefault) event.preventDefault();
      if (event && event.stopPropagation) event.stopPropagation();

      document.querySelectorAll('.ex-drop-slot.drag-over, .ex-program-canvas.drag-over').forEach(el => {
        el.classList.remove('drag-over');
      });

      if (this.exIsAnimatingStep || this.exExecMode === 'running') return;

      let payload = this.exDragPayload;
      if (!payload && event && event.dataTransfer) {
        try {
          const raw = event.dataTransfer.getData('text/plain');
          if (raw) payload = JSON.parse(raw);
        } catch (e) {}
      }
      this.exDragPayload = null;
      if (!payload) return;

      const insertIdx = (typeof targetIndex === 'number' && targetIndex >= 0 && targetIndex <= this.exBlocks.length)
        ? targetIndex
        : this.exBlocks.length;

      if (payload.source === 'palette' && payload.dir) {
        this.addExBlock(payload.dir, insertIdx);
      } else if (payload.source === 'program' && typeof payload.fromIndex === 'number') {
        const fromIdx = payload.fromIndex;
        if (fromIdx < 0 || fromIdx >= this.exBlocks.length) return;
        this.prepareExForCodeEdit();
        const [movedBlock] = this.exBlocks.splice(fromIdx, 1);
        const adjustedIdx = (insertIdx > fromIdx) ? insertIdx - 1 : insertIdx;
        this.exBlocks.splice(Math.max(0, Math.min(this.exBlocks.length, adjustedIdx)), 0, movedBlock);
        this.playSound('pop');
        this.refreshExProgramStackDOM();
      }
    }

    handleExDragEnd() {
      this.exDragPayload = null;
      document.querySelectorAll('.ex-drop-slot.drag-over, .ex-program-canvas.drag-over').forEach(el => {
        el.classList.remove('drag-over');
      });
    }

    // ------------------------------------------------------------
    // ACTUALIZADORES PARCIALES DEL DOM (SIN PARPADEO DE PÁGINA)
    // ------------------------------------------------------------
    refreshExProgramStackDOM() {
      const stackMount = document.getElementById('ex-program-stack-mount');
      if (!stackMount) {
        this.render();
        return;
      }
      stackMount.innerHTML = this.renderExProgramStackInner();
      const countBadge = document.getElementById('ex-program-count-badge');
      if (countBadge) {
        const total = this.exBlocks.length;
        countBadge.textContent = `${total} ${this.exTxt(total === 1 ? 'instrucción' : 'instrucciones')}`;
      }
      const canvasEl = document.getElementById('ex-program-canvas');
      if (canvasEl) {
        canvasEl.setAttribute('ondrop', `window.algorithmsModule.handleExDropOnSlot(event, ${this.exBlocks.length})`);
      }
      this.updateExStatusAndControlsDOM();
    }

    refreshExMapBoardDOM() {
      const boardMount = document.getElementById('ex-grid-board-mount');
      const map = this.getCurrentExMap();
      if (!boardMount) {
        this.render();
        return;
      }
      boardMount.innerHTML = this.renderExMapBoard(map);
      this.updateExPromptStatusDOM();
      this.updateExCodeHighlightDOM();
      this.updateExStatusAndControlsDOM();
    }

    updateExPromptStatusDOM() {
      const map = this.getCurrentExMap();
      const bityMount = document.getElementById('ex-prompt-bity-svg-mount');
      if (bityMount) {
        bityMount.innerHTML = getBitySvg(
          this.exExecMode === 'won' ? 'celebrating' : (this.exExecMode === 'error' ? 'alert' : 'happy')
        );
      }
      const goalStatusMount = document.getElementById('ex-prompt-goal-status-mount');
      if (goalStatusMount) {
        goalStatusMount.innerHTML = this.renderExPromptGoalStatusInner(map);
      }
    }

    updateExCodeHighlightDOM() {
      const blocks = document.querySelectorAll('.ex-placed-block[data-step-idx]');
      if (!blocks || !blocks.length) return;
      blocks.forEach(blockEl => {
        const idx = parseInt(blockEl.getAttribute('data-step-idx'), 10);
        const isExecutingNow = (
          this.exStepCursor === idx &&
          (this.exExecMode === 'running' || this.exExecMode === 'step' || this.exExecMode === 'error')
        );
        const isAlreadyExecuted = (this.exStepCursor > idx && this.exExecMode !== 'idle');

        if (isExecutingNow) {
          blockEl.classList.add('ex-block-executing');
        } else {
          blockEl.classList.remove('ex-block-executing');
        }

        if (isAlreadyExecuted) {
          blockEl.classList.add('ex-block-executed');
        } else {
          blockEl.classList.remove('ex-block-executed');
        }

        let tagEl = blockEl.querySelector('.ex-executing-tag');
        if (isExecutingNow) {
          if (!tagEl) {
            tagEl = document.createElement('span');
            tagEl.className = 'ex-executing-tag';
            const ctrls = blockEl.querySelector('.ex-placed-controls');
            if (ctrls) {
              blockEl.insertBefore(tagEl, ctrls);
            } else {
              blockEl.appendChild(tagEl);
            }
          }
          tagEl.textContent = `▶ ${this.exTxt('EJECUTANDO')}`;
        } else if (tagEl) {
          tagEl.remove();
        }
      });

      if (this.exStepCursor >= 0) {
        const activeBlockEl = document.querySelector(`.ex-placed-block[data-step-idx="${this.exStepCursor}"]`);
        if (activeBlockEl && typeof activeBlockEl.scrollIntoView === 'function') {
          try {
            activeBlockEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          } catch (e) {}
        }
      }
    }

    updateExStatusAndControlsDOM() {
      const statusMount = document.getElementById('ex-status-bar-mount');
      if (statusMount) {
        statusMount.innerHTML = this.renderExStatusInner();
        if (this.exExecMode !== 'idle') {
          statusMount.classList.add('status-active');
        } else {
          statusMount.classList.remove('status-active');
        }
      }

      const isBusy = (this.exIsAnimatingStep || this.exExecMode === 'running');
      const totalInstructions = this.exBlocks.length;
      const isStepModeActive = (this.exExecMode === 'step' && this.exStepCursor < totalInstructions - 1);

      const btnRunAll = document.getElementById('btn-ex-run-all');
      if (btnRunAll) btnRunAll.disabled = isBusy;

      const btnRunStep = document.getElementById('btn-ex-run-step');
      if (btnRunStep) {
        btnRunStep.disabled = isBusy;
        if (isStepModeActive) {
          btnRunStep.classList.add('step-mode-active');
        } else {
          btnRunStep.classList.remove('step-mode-active');
        }
      }

      document.querySelectorAll('.ex-palette-block-btn, .btn-ex-block-ctrl, .btn-ex-block-remove').forEach(btn => {
        if (btn.classList.contains('btn-ex-block-ctrl')) {
          const stepIdx = parseInt(btn.getAttribute('data-ctrl-idx'), 10);
          const dirDelta = parseInt(btn.getAttribute('data-ctrl-delta'), 10);
          const atEdge = (dirDelta === -1 && stepIdx === 0) || (dirDelta === 1 && stepIdx === this.exBlocks.length - 1);
          btn.disabled = isBusy || atEdge;
        } else {
          btn.disabled = isBusy;
        }
      });

      const feedbackMount = document.getElementById('ex-feedback-mount');
      if (feedbackMount) {
        feedbackMount.innerHTML = this.renderExFeedbackInner();
      }
    }

    updateExSolvedBadgesDOM() {
      const map = this.getCurrentExMap();
      const doneSet = this.exCompletedByGrade[this.exGrade] || new Set();
      const isSolved = doneSet.has(map.id);

      const totalDoneEx = this.getTotalCompletedExercisesCount();
      const topAccessBadge = document.querySelector('.btn-alg-exercises-access .ex-access-badge');
      if (topAccessBadge) {
        topAccessBadge.textContent = `${totalDoneEx}/15`;
      }

      const activeMapTab = document.querySelector(`.btn-ex-map-tab[data-map-idx="${this.exMapIndex}"]`);
      if (activeMapTab && isSolved) {
        activeMapTab.classList.add('completed');
        const iconSpan = activeMapTab.querySelector('.map-tab-icon');
        if (iconSpan) iconSpan.textContent = '✅';
      }

      const badgesRow = document.getElementById('ex-prompt-badges-row');
      if (badgesRow && isSolved && !badgesRow.querySelector('.ex-badge-solved')) {
        const solvedSpan = document.createElement('span');
        solvedSpan.className = 'ex-badge-solved';
        solvedSpan.textContent = `✅ ${this.exTxt('¡DESAFÍO SUPERADO!')}`;
        badgesRow.appendChild(solvedSpan);
      }
    }

    // ------------------------------------------------------------
    // MOTOR DE EJECUCIÓN: EJECUTAR, PASO A PASO, REINICIAR, BORRAR
    // ------------------------------------------------------------
    resetExPosition(shouldRender = true) {
      this.stopExExecution();
      const map = this.getCurrentExMap();
      this.resetExRuntimeState(map);
      if (shouldRender) {
        this.playSound('click');
        this.refreshExMapBoardDOM();
      }
    }

    clearExCode() {
      this.stopExExecution();
      const map = this.getCurrentExMap();
      this.exBlocks = [];
      this.exInsertIndex = null;
      this.resetExRuntimeState(map);
      this.playSound('trash');
      this.refreshExMapBoardDOM();
      this.refreshExProgramStackDOM();
    }

    // Botón principal: EJECUTAR (ejecuta todas las instrucciones en orden sin parpadear la página)
    runExAll() {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') return;

      if (this.exBlocks.length === 0) {
        this.exExecMode = 'error';
        this.exFeedback = {
          type: 'error',
          title: '¡Cuidado! Te falta agregar instrucciones.',
          message: 'Agregá bloques debajo de «AL EMPEZAR A EJECUTAR» antes de presionar EJECUTAR.'
        };
        this.playSound('error');
        this.updateExPromptStatusDOM();
        this.updateExStatusAndControlsDOM();
        return;
      }

      // Reiniciar a la posición de partida en el tablero sin re-renderizar toda la pantalla
      this.stopExExecution();
      const map = this.getCurrentExMap();
      this.resetExRuntimeState(map);
      this.exExecMode = 'running';
      this.refreshExMapBoardDOM();

      const runNextInstruction = () => {
        if (this.exExecMode !== 'running') return;
        const nextIdx = this.exStepCursor + 1;
        if (nextIdx >= this.exBlocks.length) {
          this.evaluateExFinalResult();
          return;
        }
        this.executeSingleExStep(nextIdx, (status) => {
          if (status === 'continue' && this.exExecMode === 'running') {
            if (nextIdx + 1 < this.exBlocks.length) {
              this.exTimerId = setTimeout(runNextInstruction, 320);
            } else {
              this.exTimerId = setTimeout(() => {
                if (this.exExecMode === 'running') {
                  this.evaluateExFinalResult();
                }
              }, 200);
            }
          }
        });
      };

      this.exTimerId = setTimeout(runNextInstruction, 140);
    }

    // Botón principal: EJECUTAR PASO A PASO (ejecuta 1 instrucción por vez sin parpadear la página)
    runExStepByStep() {
      if (this.exIsAnimatingStep || this.exExecMode === 'running') return;

      if (this.exBlocks.length === 0) {
        this.exExecMode = 'error';
        this.exFeedback = {
          type: 'error',
          title: '¡Cuidado! Te falta agregar instrucciones.',
          message: 'Agregá bloques debajo de «AL EMPEZAR A EJECUTAR» para ejecutar paso a paso.'
        };
        this.playSound('error');
        this.updateExPromptStatusDOM();
        this.updateExStatusAndControlsDOM();
        return;
      }

      // Si no estábamos en modo paso a paso o si el intento anterior ya terminó, comenzar desde el paso 0
      if (this.exExecMode !== 'step' || this.exStepCursor >= this.exBlocks.length - 1) {
        this.stopExExecution();
        const map = this.getCurrentExMap();
        this.resetExRuntimeState(map);
        this.exExecMode = 'step';
        this.refreshExMapBoardDOM();
      }

      const nextIdx = this.exStepCursor + 1;
      this.executeSingleExStep(nextIdx, (status) => {
        if (status === 'continue' && nextIdx >= this.exBlocks.length - 1) {
          this.evaluateExFinalResult();
        }
      });
    }

    // Validación lógica de los bloques de acción en el mapa
    validateAndApplyExAction(actionId, map) {
      const def = ALGORITMOS_BLOCK_DEFS[actionId];
      if (!def || !def.isAction) {
        return { ok: false, title: 'Instrucción desconocida', detail: 'Revisá tu algoritmo.' };
      }

      const bx = this.exBityPos.x;
      const by = this.exBityPos.y;
      const atCollectible = !!(map.collectible && bx === map.collectible.x && by === map.collectible.y);
      const atGoal = (bx === map.goal.x && by === map.goal.y);
      const goalActions = Array.isArray(map.goalActions) ? map.goalActions : [];

      // 1. ¿Corresponde al objeto intermedio del mapa (ej. estrella o regalo en camino)?
      if (map.collectible && map.collectible.requiredAction === actionId && atCollectible) {
        if (this.exCollectiblePicked) {
          return {
            ok: false,
            title: '¡Bity ya lo agarró!',
            detail: `Ya ejecutaste ${def.label} en esta casilla. Quitá el bloque repetido.`
          };
        }
        this.exCollectiblePicked = true;
        if (actionId === 'grab_gift') {
          this.exHasGift = true;
          this.exCarryingBadge = '🎁';
        } else if (actionId === 'grab_star') {
          this.exHasStar = true;
          this.exCarryingBadge = '⭐';
        }
        return { ok: true, targetType: 'collectible', actionId: actionId, badge: this.exCarryingBadge };
      }

      // 2. ¿Corresponde a una acción en el objetivo final (goal)?
      if (goalActions.includes(actionId) && atGoal) {
        if (this.exCompletedGoalActions.includes(actionId)) {
          return {
            ok: false,
            title: '¡Acción repetida!',
            detail: `Bity ya realizó ${def.label}. Quitá el bloque de acción que está repetido.`
          };
        }

        // Verificar precondiciones de secuencia de acciones
        if (actionId === 'deliver_gift' && !this.exHasGift) {
          return {
            ok: false,
            title: 'Todavía no podés entregar el regalo.',
            detail: 'Primero Bity tiene que llegar hasta el regalo 🎁 y usar el bloque AGARRAR REGALO.'
          };
        }
        if (actionId === 'buy_gift' && goalActions.includes('enter_shop') && !this.exCompletedGoalActions.includes('enter_shop')) {
          return {
            ok: false,
            title: '¡Bity llegó a la tienda!',
            detail: 'Primero tiene que usar el bloque ENTRAR A LA TIENDA antes de comprar el regalo.'
          };
        }
        if (actionId === 'open_gift' && goalActions.includes('grab_gift') && !this.exCompletedGoalActions.includes('grab_gift')) {
          return {
            ok: false,
            title: '¡Bity llegó hasta el regalo!',
            detail: 'Primero tiene que usar el bloque AGARRAR REGALO antes de abrirlo.'
          };
        }

        this.exCompletedGoalActions.push(actionId);
        if (actionId === 'grab_gift' || actionId === 'buy_gift') {
          this.exHasGift = true;
          this.exCarryingBadge = '🎁';
        } else if (actionId === 'grab_star') {
          this.exHasStar = true;
          this.exCarryingBadge = '⭐';
        } else if (actionId === 'open_gift') {
          this.exGiftOpened = true;
          this.exCarryingBadge = '🎊';
        } else if (actionId === 'deliver_gift') {
          this.exGiftDelivered = true;
          this.exCarryingBadge = '✨';
        } else if (actionId === 'enter_shop') {
          this.exEnteredShop = true;
          this.exCarryingBadge = '🏪';
        }
        return { ok: true, targetType: 'goal', actionId: actionId, badge: this.exCarryingBadge };
      }

      // 3. Si Bity NO está en la casilla del objeto o lugar correspondiente, explicar con claridad
      if (actionId === 'grab_gift') {
        return {
          ok: false,
          title: 'Todavía no podés agarrarlo. Primero tenés que llegar hasta el regalo.',
          detail: 'Mové a Bity hasta la casilla donde está el regalo 🎁 antes de usar AGARRAR REGALO.'
        };
      }
      if (actionId === 'grab_star') {
        return {
          ok: false,
          title: 'Todavía no podés agarrarla. Primero tenés que llegar hasta la estrella.',
          detail: 'Mové a Bity hasta la casilla donde brilla la estrella ⭐ antes de usar AGARRAR ESTRELLA.'
        };
      }
      if (actionId === 'buy_gift') {
        return {
          ok: false,
          title: 'Todavía no podés comprar el regalo. Primero tenés que llegar hasta la tienda.',
          detail: 'Mové a Bity hasta la tienda navideña 🏪 antes de usar COMPRAR REGALO.'
        };
      }
      if (actionId === 'enter_shop') {
        return {
          ok: false,
          title: 'Todavía no podés entrar a la tienda. Primero tenés que llegar hasta ella.',
          detail: 'Mové a Bity hasta la tienda navideña 🏪 antes de usar ENTRAR A LA TIENDA.'
        };
      }
      if (actionId === 'deliver_gift') {
        if (!this.exHasGift) {
          return {
            ok: false,
            title: 'Todavía no podés entregar el regalo. Primero tenés que agarrarlo.',
            detail: 'Bity primero debe llegar al regalo 🎁 y usar AGARRAR REGALO antes de llevarlo a la casa.'
          };
        }
        return {
          ok: false,
          title: 'Todavía no podés entregar el regalo. Primero tenés que llegar hasta la casa navideña.',
          detail: 'Mové a Bity hasta la casa navideña 🏠 antes de usar ENTREGAR REGALO.'
        };
      }
      if (actionId === 'open_gift') {
        return {
          ok: false,
          title: 'Todavía no podés abrirlo. Primero tenés que llegar hasta el regalo.',
          detail: 'Mové a Bity hasta la caja de regalo 🎁 antes de usar ABRIR REGALO.'
        };
      }

      return {
        ok: false,
        title: 'Todavía no podés realizar esa acción aquí.',
        detail: 'Primero tenés que llegar hasta el objetivo correspondiente.'
      };
    }

    executeSingleExStep(stepIndex, onDone) {
      if (stepIndex < 0 || stepIndex >= this.exBlocks.length) {
        if (typeof onDone === 'function') onDone('done');
        return;
      }

      const map = this.getCurrentExMap();
      const blockKey = this.exBlocks[stepIndex];
      const blockDef = ALGORITMOS_BLOCK_DEFS[blockKey];
      if (!blockDef) {
        if (typeof onDone === 'function') onDone('error');
        return;
      }

      this.exStepCursor = stepIndex;
      this.exIsAnimatingStep = true;

      // Resaltar visualmente el bloque actual sin re-renderizar toda la página
      this.updateExCodeHighlightDOM();
      this.updateExStatusAndControlsDOM();

      // ----------------------------------------------------------
      // CASO A: BLOQUE DE ACCIÓN (AGARRAR REGALO, COMPRAR, ETC.)
      // ----------------------------------------------------------
      if (blockDef.isAction) {
        const check = this.validateAndApplyExAction(blockKey, map);
        if (!check.ok) {
          this.exIsAnimatingStep = false;
          this.stopExExecution();
          this.exExecMode = 'error';
          this.exFeedback = {
            type: 'error',
            title: check.title,
            detail: check.detail
          };
          this.playSound('error');
          this.updateExPromptStatusDOM();
          this.updateExStatusAndControlsDOM();
          this.animateExActionFailDOM();
          if (typeof onDone === 'function') onDone('action_error');
          return;
        }

        // Acción ejecutada con éxito
        this.playSound('pop');
        this.animateExBityActionDOM(blockKey, check, () => {
          this.exIsAnimatingStep = false;
          this.updateExPromptStatusDOM();
          this.updateExStatusAndControlsDOM();
          if (typeof onDone === 'function') onDone('continue');
        });
        return;
      }

      // ----------------------------------------------------------
      // CASO B: BLOQUE DE MOVIMIENTO (↓, ↑, →, ←)
      // ----------------------------------------------------------
      this.exBityFacing = blockKey;
      const nx = this.exBityPos.x + blockDef.dx;
      const ny = this.exBityPos.y + blockDef.dy;

      // Verificar límites del mapa o colisión con obstáculo (grid[ny][nx] === 1)
      const isOutOfBounds = (nx < 0 || nx >= map.cols || ny < 0 || ny >= map.rows);
      const isObstacle = (!isOutOfBounds && map.grid[ny] && map.grid[ny][nx] === 1);

      if (isOutOfBounds || isObstacle) {
        this.exIsAnimatingStep = false;
        this.stopExExecution();
        this.exExecMode = 'error';
        this.exFeedback = {
          type: 'error',
          title: '¡CASI LO LOGRÁS! Revisá las instrucciones y probá nuevamente.',
          detail: isOutOfBounds
            ? `En el paso ${stepIndex + 1} (${blockDef.label} ${blockDef.arrow}), Bity intentó salir de los límites del mapa.`
            : `En el paso ${stepIndex + 1} (${blockDef.label} ${blockDef.arrow}), Bity encontró un obstáculo y no puede atravesarlo.`
        };
        this.playSound('error');
        this.updateExPromptStatusDOM();
        this.updateExStatusAndControlsDOM();
        this.animateExCollisionDOM(blockKey);
        if (typeof onDone === 'function') onDone('collision');
        return;
      }

      // Movimiento válido: desplazar a Bity suavemente entre casillas sin refrescar la página
      const oldPos = { x: this.exBityPos.x, y: this.exBityPos.y };
      this.exBityPos = { x: nx, y: ny };
      if (map.collectible && !map.collectible.requiredAction && nx === map.collectible.x && ny === map.collectible.y) {
        this.exCollectiblePicked = true;
      }

      this.playSound('click');
      this.animateExBityMoveDOM(oldPos, this.exBityPos, blockKey, () => {
        this.exIsAnimatingStep = false;
        this.updateExPromptStatusDOM();
        this.updateExStatusAndControlsDOM();
        if (typeof onDone === 'function') onDone('continue');
      });
    }

    // Animación fluida del movimiento de Bity en el mapa SIN reconstruir la página
    animateExBityMoveDOM(oldPos, newPos, dir, callback) {
      const oldCell = document.querySelector(`.ex-grid-cell[data-x="${oldPos.x}"][data-y="${oldPos.y}"]`);
      const newCell = document.querySelector(`.ex-grid-cell[data-x="${newPos.x}"][data-y="${newPos.y}"]`);

      if (!oldCell || !newCell) {
        if (typeof callback === 'function') callback();
        return;
      }

      oldCell.classList.remove('ex-cell-has-bity');
      newCell.classList.add('ex-cell-has-bity');

      let sprite = oldCell.querySelector('.ex-bity-sprite');
      if (!sprite) {
        sprite = document.createElement('div');
        sprite.className = `ex-bity-sprite facing-${dir}`;
        sprite.innerHTML = this.renderExBitySpriteInner('happy');
      }

      let startTransform = '';
      if (dir === 'right') startTransform = 'translateX(-100%)';
      else if (dir === 'left') startTransform = 'translateX(100%)';
      else if (dir === 'down') startTransform = 'translateY(-100%)';
      else if (dir === 'up') startTransform = 'translateY(100%)';

      sprite.className = `ex-bity-sprite facing-${dir}`;
      sprite.style.transition = 'none';
      sprite.style.transform = startTransform;

      newCell.appendChild(sprite);
      void sprite.offsetHeight; // Forzar reflow para transición suave

      sprite.style.transition = 'transform 0.22s cubic-bezier(0.25, 1, 0.5, 1)';
      sprite.style.transform = 'translate(0, 0)';

      setTimeout(() => {
        if (sprite) {
          sprite.style.transition = '';
          sprite.style.transform = '';
        }
        if (typeof callback === 'function') callback();
      }, 225);
    }

    // Animación de acción ejecutada por Bity en la casilla actual SIN reconstruir la página
    animateExBityActionDOM(actionId, checkInfo, callback) {
      const cell = document.querySelector(`.ex-grid-cell[data-x="${this.exBityPos.x}"][data-y="${this.exBityPos.y}"]`);
      if (!cell) {
        if (typeof callback === 'function') callback();
        return;
      }

      // Actualizar visualmente el objeto del mapa en esa casilla
      if (checkInfo.targetType === 'collectible') {
        const colIcon = cell.querySelector('.ex-cell-collectible-icon');
        if (colIcon) {
          colIcon.className = 'ex-cell-collectible-picked animate-scale-up';
          colIcon.textContent = '✨';
          colIcon.title = this.exTxt('¡Agarrado por Bity!');
        }
      } else if (checkInfo.targetType === 'goal') {
        const goalIconEl = cell.querySelector('.ex-cell-goal-icon');
        if (goalIconEl) {
          if (actionId === 'grab_gift' || actionId === 'grab_star') {
            // El objeto desaparece de la casilla y pasa a Bity
            goalIconEl.className = 'ex-cell-goal-icon ex-goal-picked-sparkle';
            goalIconEl.textContent = '✨';
          } else if (actionId === 'open_gift') {
            goalIconEl.className = 'ex-cell-goal-icon goal-reached-bounce';
            goalIconEl.textContent = '🎊';
          } else if (actionId === 'buy_gift') {
            goalIconEl.className = 'ex-cell-goal-icon goal-reached-bounce';
            goalIconEl.textContent = '🛍️';
          } else if (actionId === 'deliver_gift') {
            goalIconEl.className = 'ex-cell-goal-icon goal-reached-bounce';
            goalIconEl.textContent = '🏠🎁';
          } else if (actionId === 'enter_shop') {
            goalIconEl.classList.add('goal-reached-bounce');
          }
        }
      }

      // Actualizar insignia asociada a Bity y animar salto de acción
      const sprite = cell.querySelector('.ex-bity-sprite');
      if (sprite) {
        sprite.innerHTML = this.renderExBitySpriteInner('celebrating');
        sprite.classList.add('bity-action-pop');
        cell.classList.add('cell-action-success-halo');
        setTimeout(() => {
          sprite.classList.remove('bity-action-pop');
          cell.classList.remove('cell-action-success-halo');
          if (typeof callback === 'function') callback();
        }, 280);
      } else {
        if (typeof callback === 'function') callback();
      }
    }

    animateExActionFailDOM() {
      const cell = document.querySelector(`.ex-grid-cell[data-x="${this.exBityPos.x}"][data-y="${this.exBityPos.y}"]`);
      const sprite = cell ? cell.querySelector('.ex-bity-sprite') : null;
      if (sprite) {
        sprite.innerHTML = this.renderExBitySpriteInner('alert');
        sprite.classList.add('bity-bump-left');
        if (cell) cell.classList.add('cell-collision-halo');
        setTimeout(() => {
          sprite.classList.remove('bity-bump-left');
          if (cell) cell.classList.remove('cell-collision-halo');
        }, 360);
      }
    }

    animateExCollisionDOM(dir) {
      const cell = document.querySelector(`.ex-grid-cell[data-x="${this.exBityPos.x}"][data-y="${this.exBityPos.y}"]`);
      const sprite = cell ? cell.querySelector('.ex-bity-sprite') : null;
      if (sprite) {
        sprite.innerHTML = this.renderExBitySpriteInner('alert');
        sprite.classList.add(`bity-bump-${dir}`);
        if (cell) cell.classList.add('cell-collision-halo');
        setTimeout(() => {
          sprite.classList.remove(`bity-bump-${dir}`);
          if (cell) cell.classList.remove('cell-collision-halo');
        }, 380);
      }
    }

    evaluateExFinalResult() {
      this.stopExExecution();
      const map = this.getCurrentExMap();
      const atGoal = (this.exBityPos.x === map.goal.x && this.exBityPos.y === map.goal.y);
      const hasRequiredCollectible = (!map.collectible || this.exCollectiblePicked);
      const requiredGoalActions = Array.isArray(map.goalActions) ? map.goalActions : [];
      const missingGoalAction = requiredGoalActions.find(actId => !this.exCompletedGoalActions.includes(actId));

      if (atGoal && hasRequiredCollectible && !missingGoalAction) {
        this.exExecMode = 'won';
        if (!this.exCompletedByGrade[this.exGrade]) {
          this.exCompletedByGrade[this.exGrade] = new Set();
        }
        this.exCompletedByGrade[this.exGrade].add(map.id);
        this.saveExercisesProgress();
        this.playSound('victory');
        if (typeof window !== 'undefined' && window.magicAudioManager && typeof window.magicAudioManager.playGiftOpen === 'function') {
          window.magicAudioManager.playGiftOpen();
        }

        const usedSteps = this.exBlocks.length;
        const optimal = map.optimalSteps || usedSteps;
        let efficiencyNote = '';
        if (this.exGrade >= 4) {
          efficiencyNote = (usedSteps <= optimal)
            ? `¡Excelente eficiencia! Lo resolviste en ${usedSteps} instrucciones (el camino más corto).`
            : `Lo lograste en ${usedSteps} instrucciones. ¿Sabías que existe una ruta alternativa de ${optimal} instrucciones?`;
        }

        this.exFeedback = {
          type: 'won',
          title: map.victoryMsg || '¡MUY BIEN! ¡BITY ENCONTRÓ SU REGALO!',
          detail: efficiencyNote
        };

        // Celebración en el sprite de Bity en el mapa sin re-renderizar toda la página
        const goalCell = document.querySelector(`.ex-grid-cell[data-x="${this.exBityPos.x}"][data-y="${this.exBityPos.y}"]`);
        const sprite = goalCell ? goalCell.querySelector('.ex-bity-sprite') : null;
        if (sprite) {
          sprite.innerHTML = this.renderExBitySpriteInner('celebrating');
          sprite.classList.add('bity-spin-celebration');
        }
        this.updateExSolvedBadgesDOM();
      } else if (map.collectible && !this.exCollectiblePicked) {
        this.exExecMode = 'error';
        this.playSound('error');
        const reqActDef = ALGORITMOS_BLOCK_DEFS[map.collectible.requiredAction];
        const atColNow = (this.exBityPos.x === map.collectible.x && this.exBityPos.y === map.collectible.y);
        this.exFeedback = {
          type: 'error',
          title: '¡Cuidado! Te falta una instrucción para completar la misión.',
          detail: atColNow && reqActDef
            ? `¡Bity llegó hasta ${map.collectible.name} ${map.collectible.icon}! Agregá el bloque ${reqActDef.label} y luego continuá hacia ${map.goalIcon} ${map.goalName}.`
            : `En el camino, Bity debe llegar hasta ${map.collectible.icon} ${map.collectible.name}${reqActDef ? ` y usar el bloque ${reqActDef.label}` : ''} antes de finalizar.`
        };
      } else if (atGoal && missingGoalAction) {
        this.exExecMode = 'error';
        this.playSound('error');
        const missingDef = ALGORITMOS_BLOCK_DEFS[missingGoalAction];
        let customTitle = '¡Cuidado! Te falta una instrucción para completar la misión.';
        let customDetail = `¡Bity llegó al objetivo! Agregá el bloque ${missingDef ? missingDef.label : ''} al final de tu algoritmo.`;

        if (missingGoalAction === 'grab_gift') {
          customTitle = '¡Cuidado! Te falta una instrucción para completar la misión.';
          customDetail = '¡Bity llegó hasta el regalo 🎁! Ahora tenés que agregar el bloque AGARRAR REGALO para que pueda llevárselo.';
        } else if (missingGoalAction === 'grab_star') {
          customTitle = '¡Cuidado! Te falta una instrucción para completar la misión.';
          customDetail = '¡Bity llegó hasta la estrella ⭐! Ahora tenés que agregar el bloque AGARRAR ESTRELLA para completarla.';
        } else if (missingGoalAction === 'buy_gift') {
          customTitle = '¡Bity llegó a la tienda! Ahora tiene que comprar el regalo.';
          customDetail = 'Agregá el bloque COMPRAR REGALO al final de tu algoritmo para completar la compra.';
        } else if (missingGoalAction === 'enter_shop') {
          customTitle = '¡Bity llegó a la tienda! Ahora tiene que entrar y comprar el regalo.';
          customDetail = 'Agregá los bloques ENTRAR A LA TIENDA y COMPRAR REGALO al llegar a la tienda 🏪.';
        } else if (missingGoalAction === 'deliver_gift') {
          customTitle = '¡Cuidado! Te falta una instrucción para completar la misión.';
          customDetail = '¡Bity llegó a la casa navideña 🏠! Ahora agregá el bloque ENTREGAR REGALO para entregarlo.';
        } else if (missingGoalAction === 'open_gift') {
          customTitle = '¡Cuidado! Te falta una instrucción para completar la misión.';
          customDetail = '¡Bity llegó hasta el regalo 🎁! Ahora agregá el bloque ABRIR REGALO para descubrir la sorpresa.';
        }

        this.exFeedback = {
          type: 'error',
          title: customTitle,
          detail: customDetail
        };
      } else {
        this.exExecMode = 'error';
        this.playSound('error');
        this.exFeedback = {
          type: 'error',
          title: '¡CASI LO LOGRÁS! Revisá las instrucciones y probá nuevamente.',
          detail: 'Bity ejecutó las instrucciones pero todavía no llegó al objetivo. Revisá si faltan bloques, sobran pasos o si el orden debe cambiarse.'
        };
      }

      this.updateExPromptStatusDOM();
      this.updateExCodeHighlightDOM();
      this.updateExStatusAndControlsDOM();
    }

    goToNextExerciseChallenge() {
      const gradeMaps = ALGORITMOS_BLOCK_EXERCISES[this.exGrade] || ALGORITMOS_BLOCK_EXERCISES[1];
      if (this.exMapIndex + 1 < gradeMaps.length) {
        this.selectExerciseMap(this.exMapIndex + 1);
      } else if (this.exGrade < 5) {
        this.selectExerciseGrade(this.exGrade + 1, 0);
      } else {
        this.showExercisesGradeSelect();
      }
    }

    getEverydayActivityData(actKey) {
      const act = EVERYDAY_ACTIVITIES[actKey] || EVERYDAY_ACTIVITIES.cafe;
      const grade = this.currentGrade || 1;
      const targetSteps = (act.steps && act.steps[grade]) ? act.steps[grade] : (act.steps ? act.steps[1] : []);
      const distractors = act.distractors || [];
      const isG1 = (grade === 1);

      const mapBlock = (b) => ({
        id: b.id,
        text: isG1 && b.textG1 ? b.textG1 : b.text,
        svg: b.svg
      });

      const targetBlocks = targetSteps.map(mapBlock);
      const distractorBlocks = distractors.map(mapBlock);
      const allBlocks = [...targetBlocks, ...distractorBlocks];

      if (!this._shuffledPools) this._shuffledPools = {};
      const poolKey = `${actKey}_g${grade}`;
      if (!this._shuffledPools[poolKey]) {
        const copy = [...allBlocks];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor((Math.sin(i * 997 + grade * 17) * 0.5 + 0.5) * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        this._shuffledPools[poolKey] = copy;
      }

      const emojiMap = {
        cafe: '☕',
        jugo: '🧃',
        mochila: '🎒',
        habitacion: '🛏️'
      };

      return {
        id: act.id,
        title: isG1 && act.titleG1 ? act.titleG1 : act.title,
        desc: isG1 && act.subtitleG1 ? act.subtitleG1 : act.subtitle,
        subtitle: isG1 && act.subtitleG1 ? act.subtitleG1 : act.subtitle,
        safety: isG1 && act.safetyG1 ? act.safetyG1 : act.safety,
        iconSvg: act.iconSvg,
        emoji: emojiMap[actKey] || '📦',
        expectedSequence: targetSteps.map(s => s.id),
        targetBlocks: targetBlocks,
        distractors: distractorBlocks,
        availableBlocks: this._shuffledPools[poolKey]
      };
    }

    // ============================================================
    // ACTIVIDADES COTIDIANAS (PASOS 2 Y 3)
    // ============================================================
    switchEverydayAct(actKey) {
      const oldModal = document.getElementById('alg-transition-modal');
      if (oldModal) oldModal.remove();
      this.isTransitioning = false;

      this.selectedEverydayAct = actKey;
      this.playSound('click');
      this.render();
    }

    selectAvailableBlock(blockId) {
      const st = this.everydayState[this.selectedEverydayAct];
      if (st.placed.includes(blockId) || st.completed) return;

      st.selectedBlock = (st.selectedBlock === blockId) ? null : blockId;
      st.errorMsg = null;
      this.playSound('pop');
      this.render();
    }

    placeBlockInAlgorithm() {
      const st = this.everydayState[this.selectedEverydayAct];
      if (!st.selectedBlock || st.completed) return;

      const actConfig = this.getEverydayActivityData(this.selectedEverydayAct);
      const maxSlots = actConfig.expectedSequence.length;

      if (st.placed.length >= maxSlots) {
        st.errorMsg = this.txt('Ya colocaste todos los bloques requeridos.');
        this.playSound('error');
        this.render();
        return;
      }

      st.placed.push(st.selectedBlock);
      st.selectedBlock = null;
      st.errorMsg = null;
      this.playSound('click');
      this.render();
    }

    removePlacedBlock(index) {
      const st = this.everydayState[this.selectedEverydayAct];
      if (st.completed) return;
      if (index >= 0 && index < st.placed.length) {
        st.placed.splice(index, 1);
        st.errorMsg = null;
        this.playSound('trash');
        this.render();
      }
    }

    movePlacedBlock(index, direction) {
      const st = this.everydayState[this.selectedEverydayAct];
      if (st.completed) return;
      const newIndex = index + direction;
      if (newIndex >= 0 && newIndex < st.placed.length) {
        const temp = st.placed[index];
        st.placed[index] = st.placed[newIndex];
        st.placed[newIndex] = temp;
        st.errorMsg = null;
        this.playSound('click');
        this.render();
      }
    }

    verifyEverydayAlgorithm() {
      const st = this.everydayState[this.selectedEverydayAct];
      const actConfig = this.getEverydayActivityData(this.selectedEverydayAct);
      const expected = actConfig.expectedSequence;

      if (st.placed.length < expected.length) {
        st.errorMsg = this.txt(`Faltan pasos. Este algoritmo necesita ${expected.length} pasos ordenados.`);
        this.playSound('error');
        this.render();
        return;
      }

      let isCorrect = true;
      for (let i = 0; i < expected.length; i++) {
        if (st.placed[i] !== expected[i]) {
          isCorrect = false;
          break;
        }
      }

      if (isCorrect) {
        st.completed = true;
        st.errorMsg = null;
        this.playSound('victory');
        if (typeof window !== 'undefined' && window.magicAudioManager && typeof window.magicAudioManager.playGiftOpen === 'function') {
          window.magicAudioManager.playGiftOpen();
        }
        
        // Verificar si completó el paso 2 (cafe y jugo) o paso 3 (mochila y habitacion)
        if (this.currentStep === 2) {
          if (this.everydayState.cafe.completed && this.everydayState.jugo.completed) {
            this.completedSteps.add(2);
            this.saveProgress();
            setTimeout(() => {
              this.showAnimatedTransition('¡GENIAL! COMPLETAS EL BLOQUE I. PREPARANDO EL BLOQUE II...', () => {
                this.selectStep(3);
              });
            }, 600);
          } else {
            this.render();
            const nextKey = this.selectedEverydayAct === 'cafe' ? 'jugo' : 'cafe';
            if (!this.everydayState[nextKey].completed) {
              setTimeout(() => {
                this.switchEverydayAct(nextKey);
              }, 900);
            }
          }
        } else if (this.currentStep === 3) {
          if (this.everydayState.mochila.completed && this.everydayState.habitacion.completed) {
            this.completedSteps.add(3);
            this.saveProgress();
            setTimeout(() => {
              this.showAnimatedTransition('¡FABULOSO! ACTIVIDADES ORDENADAS. PREPARANDO A BITY PARA PROGRAMAR...', () => {
                this.selectStep(4);
              });
            }, 600);
          } else {
            this.render();
            const nextKey = this.selectedEverydayAct === 'mochila' ? 'habitacion' : 'mochila';
            if (!this.everydayState[nextKey].completed) {
              setTimeout(() => {
                this.switchEverydayAct(nextKey);
              }, 900);
            }
          }
        }
      } else {
        st.errorMsg = this.txt('El orden no es correcto o hay un paso que no corresponde. ¡Revisá y volvé a intentar!');
        this.playSound('error');
        this.render();
      }
    }

    resetEverydayActivity() {
      const st = this.everydayState[this.selectedEverydayAct];
      st.placed = [];
      st.selectedBlock = null;
      st.completed = false;
      st.errorMsg = null;
      this.playSound('trash');
      this.render();
    }

    // ============================================================
    // PROGRAMACIÓN DE LABERINTOS CON MOVIMIENTO DIRECTO (PASOS 4 A 8)
    // ============================================================
    getCurrentMazeKey() {
      if (this.currentStep === 4) return 'd1_mecanico';
      if (this.currentStep === 5) return 'd2_caminos';
      if (this.currentStep === 6) return 'd3_optimizacion';
      if (this.currentStep === 7) return 'd4_laberinto';
      if (this.currentStep === 8) return 'd5_gran_desafio';
      return 'd1_mecanico';
    }

    getCurrentMazeConfig() {
      const gradeMazes = ALL_MAZES[this.currentGrade] || ALL_MAZES[1];
      const key = this.getCurrentMazeKey();
      return gradeMazes[key];
    }

    resetMazeState() {
      const cfg = this.getCurrentMazeConfig();
      if (cfg) {
        this.bityPos = { x: cfg.start.x, y: cfg.start.y };
      }
      this.bityFacing = 'right';
      this.isMoving = false;
      this.mazeResult = null;
      this.inputQueue = [];
    }

    getInteractiveItemAt(x, y) {
      const cfg = this.getCurrentMazeConfig();
      if (!cfg || !Array.isArray(cfg.items)) return null;
      return cfg.items.find(it => it.x === x && it.y === y) || null;
    }

    getItemById(itemId) {
      const cfg = this.getCurrentMazeConfig();
      if (!cfg || !Array.isArray(cfg.items)) return null;
      return cfg.items.find(it => it.id === itemId) || null;
    }

    // Manejo de entrada de dirección: movimiento inmediato con cola fluida
    handleDirectionInput(dir) {
      if (this.isTransitioning) return;
      if (this.mazeResult === 'reached') return;

      // Si hay un modal de pregunta abierto, no aceptar movimientos
      if (document.getElementById('alg-question-modal')) return;

      this.inputQueue.push(dir);
      this.processMovementQueue();
    }

    processMovementQueue() {
      if (this.isMoving || this.inputQueue.length === 0) return;
      if (document.getElementById('alg-question-modal')) return;

      const dir = this.inputQueue.shift();
      this.isMoving = true;

      const cfg = this.getCurrentMazeConfig();
      let nx = this.bityPos.x;
      let ny = this.bityPos.y;

      if (dir === 'up') ny--;
      else if (dir === 'down') ny++;
      else if (dir === 'left') nx--;
      else if (dir === 'right') nx++;

      this.bityFacing = dir;

      // Colisión con límites o paredes (1 = pared)
      if (nx < 0 || nx >= cfg.cols || ny < 0 || ny >= cfg.rows || cfg.grid[ny][nx] === 1) {
        this.playSound('error');
        this.animateCollision(dir, () => {
          this.isMoving = false;
          this.processMovementQueue();
        });
        return;
      }

      // Movimiento válido
      const oldPos = { ...this.bityPos };
      this.bityPos = { x: nx, y: ny };
      this.program.push(dir);
      this.playSound('click');

      this.animateStepMove(oldPos, this.bityPos, dir, () => {
        // 1. Verificar elementos interactivos (puertas, ventanas, regalos, campanas)
        const interactiveItem = this.getInteractiveItemAt(nx, ny);
        if (interactiveItem && !this.answeredItems.has(interactiveItem.id)) {
          this.inputQueue = [];
          this.isMoving = false;
          this.triggerQuestionModal(interactiveItem);
          return;
        }

        // 2. Verificar meta
        if (nx === cfg.goal.x && ny === cfg.goal.y) {
          this.handleGoalReached();
          return;
        }

        this.isMoving = false;
        this.processMovementQueue();
      });
    }

    animateStepMove(oldPos, newPos, dir, callback) {
      const oldCell = document.querySelector(`.maze-cell[data-x="${oldPos.x}"][data-y="${oldPos.y}"]`);
      const newCell = document.querySelector(`.maze-cell[data-x="${newPos.x}"][data-y="${newPos.y}"]`);

      if (oldCell && newCell) {
        let sprite = oldCell.querySelector('.bity-cell-sprite');
        if (!sprite) {
          sprite = document.createElement('div');
          sprite.className = `bity-cell-sprite facing-${dir}`;
          sprite.innerHTML = getBitySvg('happy');
        }

        // Desplazamiento visual suave
        let startTransform = '';
        if (dir === 'right') startTransform = 'translateX(-100%)';
        else if (dir === 'left') startTransform = 'translateX(100%)';
        else if (dir === 'down') startTransform = 'translateY(-100%)';
        else if (dir === 'up') startTransform = 'translateY(100%)';

        sprite.className = `bity-cell-sprite facing-${dir}`;
        sprite.style.transform = startTransform;
        sprite.style.transition = 'none';

        newCell.appendChild(sprite);
        void sprite.offsetHeight; // Forzar reflow

        sprite.style.transition = 'transform 0.16s cubic-bezier(0.25, 1, 0.5, 1)';
        sprite.style.transform = 'translate(0, 0)';

        // Actualizar lista de instrucciones en Zona 3 de forma directa
        this.appendInstructionDOM(dir, this.program.length);

        setTimeout(() => {
          sprite.style.transition = '';
          if (typeof callback === 'function') callback();
        }, 160);
      } else {
        if (typeof callback === 'function') callback();
      }
    }

    animateCollision(dir, callback) {
      const cell = document.querySelector(`.maze-cell[data-x="${this.bityPos.x}"][data-y="${this.bityPos.y}"]`);
      const sprite = cell ? cell.querySelector('.bity-cell-sprite') : null;

      if (sprite) {
        sprite.innerHTML = getBitySvg('alert');
        sprite.classList.add(`bity-bump-${dir}`);
        if (cell) cell.classList.add('cell-collision-halo');

        setTimeout(() => {
          sprite.classList.remove(`bity-bump-${dir}`);
          if (cell) cell.classList.remove('cell-collision-halo');
          sprite.innerHTML = getBitySvg('happy');
          if (typeof callback === 'function') callback();
        }, 220);
      } else {
        if (typeof callback === 'function') callback();
      }
    }

    appendInstructionDOM(dir, index) {
      const container = document.querySelector('.program-blocks-container');
      if (!container) return;

      let list = container.querySelector('.program-list');
      if (!list) {
        container.innerHTML = '<div class="program-list"></div>';
        list = container.querySelector('.program-list');
      }

      const badge = document.createElement('div');
      badge.className = 'program-step-badge animate-scale-up';
      badge.innerHTML = `
        <span class="badge-num">${index}.</span>
        <span class="badge-arrow">${dir === 'up' ? '⬆️' : (dir === 'down' ? '⬇️' : (dir === 'left' ? '⬅️' : '➡️'))}</span>
        <span class="badge-name">${this.txt(dir.toUpperCase())}</span>
      `;
      list.appendChild(badge);

      container.scrollTop = container.scrollHeight;

      const tag = document.querySelector('.maze-zone-program .zone-tag');
      if (tag) {
        tag.textContent = `📜 ${this.txt('ZONA 3: PROGRAMA')} (${this.program.length} ${this.txt('instrucciones')})`;
      }
    }

    // ============================================================
    // MODAL DE PREGUNTAS EN PUERTAS Y VENTANAS (CON SHUFFLE ALEATORIO)
    // ============================================================
    triggerQuestionModal(item) {
      this.playSound('pop');
      this.inputQueue = [];
      this.isMoving = false;

      const qData = ALGORITHM_QUESTIONS[item.id];
      if (!qData) return;

      // Aleatorizar opciones con Fisher-Yates (la respuesta correcta nunca queda fija)
      const shuffledOptions = shuffleArray(qData.options);

      const oldModal = document.getElementById('alg-question-modal');
      if (oldModal) oldModal.remove();

      const itemEmoji = item.type === 'door' ? '🚪' : (item.type === 'window' ? '🪟' : (item.type === 'chest' ? '🎁' : (item.type === 'bell' ? '🔔' : (item.type === 'tree' ? '🎄' : '🎁'))));

      const modal = document.createElement('div');
      modal.id = 'alg-question-modal';
      modal.className = 'alg-question-modal-backdrop animate-fade-in';
      modal.innerHTML = `
        <div class="alg-question-dialog animate-scale-up" role="dialog" aria-modal="true">
          <div class="q-dialog-header">
            <div class="q-dialog-badge">${itemEmoji} ${this.txt(item.name || 'DESAFÍO MÁGICO')}</div>
            <div class="q-dialog-stars">⭐ <span>${this.getStarsCount()}</span></div>
          </div>

          <div class="q-dialog-avatar">
            ${getBitySvg('happy')}
          </div>

          <h3 class="q-dialog-question">${this.txt(qData.question)}</h3>
          
          <div id="q-feedback-box" class="q-feedback-box" style="display:none;"></div>

          <div class="q-dialog-options" id="q-options-container">
            ${shuffledOptions.map((opt, idx) => `
              <button class="btn-q-option" type="button" data-correct="${opt.isCorrect ? '1' : '0'}" onclick="window.algorithmsModule.handleQuestionAnswer('${item.id}', ${opt.isCorrect ? 'true' : 'false'}, this)">
                <span class="q-opt-letter">${String.fromCharCode(65 + idx)}</span>
                <span class="q-opt-text">${this.txt(opt.text)}</span>
              </button>
            `).join('')}
          </div>

          <div class="q-dialog-actions" id="q-dialog-actions" style="display:none;">
            <button class="btn-q-continue" type="button" onclick="window.algorithmsModule.closeQuestionModal()">
              ${this.txt('¡CONTINUAR EL CAMINO!')} ➔
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    handleQuestionAnswer(itemId, isCorrect, btnEl) {
      const item = this.getItemById(itemId);
      const qData = ALGORITHM_QUESTIONS[itemId];
      const feedbackBox = document.getElementById('q-feedback-box');
      const actionsBox = document.getElementById('q-dialog-actions');
      const optionsContainer = document.getElementById('q-options-container');

      if (isCorrect) {
        this.playSound('victory');
        btnEl.classList.add('q-opt-correct');

        // Otorgar estrella solo una vez por elemento
        const isNewStar = !this.answeredItems.has(itemId);
        this.answeredItems.add(itemId);
        this.saveProgress();

        // Deshabilitar todas las opciones
        if (optionsContainer) {
          const allBtns = optionsContainer.querySelectorAll('.btn-q-option');
          allBtns.forEach(b => b.disabled = true);
        }

        // Actualizar visualizador de estrellas
        this.updateStarsDisplay();

        // Retroalimentación positiva
        if (feedbackBox) {
          feedbackBox.className = 'q-feedback-box q-feedback-success animate-scale-up';
          feedbackBox.style.display = 'block';
          feedbackBox.innerHTML = `
            <div class="q-fb-icon">🎉 ⭐ 🎉</div>
            <h4>${this.txt('¡CORRECTO!')} ${isNewStar ? '+1 ⭐ ' + this.txt('GANASTE UNA ESTRELLA') : ''}</h4>
            <p>${this.txt('¡Muy bien pensado! Desbloqueaste este punto del laberinto.')}</p>
          `;
        }

        // Actualizar casilla en el laberinto
        if (item) {
          const cell = document.querySelector(`.maze-cell[data-x="${item.x}"][data-y="${item.y}"]`);
          if (cell) {
            cell.classList.add('cell-item-unlocked');
            const iconSpan = cell.querySelector('.cell-item-icon');
            if (iconSpan) {
              iconSpan.textContent = '⭐';
              iconSpan.className = 'cell-item-icon item-unlocked-glow';
            }
          }
        }

        if (actionsBox) actionsBox.style.display = 'flex';

      } else {
        this.playSound('error');
        btnEl.classList.add('q-opt-incorrect');

        if (feedbackBox) {
          feedbackBox.className = 'q-feedback-box q-feedback-hint animate-fade-in';
          feedbackBox.style.display = 'block';
          feedbackBox.innerHTML = `
            <div class="q-fb-icon">💡</div>
            <h4>${this.txt('¡PISTA DE BITY!')}</h4>
            <p>${this.txt(qData.hint || 'Revisá los pasos y pensá qué respuesta tiene más sentido.')}</p>
            <button class="btn-q-retry" type="button" onclick="window.algorithmsModule.retryQuestion('${itemId}')">
              🔄 ${this.txt('INTENTAR DE NUEVO')}
            </button>
          `;
        }
      }
    }

    retryQuestion(itemId) {
      const item = this.getItemById(itemId);
      if (item) {
        this.triggerQuestionModal(item);
      }
    }

    closeQuestionModal() {
      const modal = document.getElementById('alg-question-modal');
      if (modal) modal.remove();
      this.isMoving = false;
      this.processMovementQueue();
    }

    updateStarsDisplay() {
      const starCountEl = document.getElementById('alg-star-count');
      if (starCountEl) {
        starCountEl.textContent = this.getStarsCount();
        starCountEl.classList.add('animate-pop');
        setTimeout(() => starCountEl.classList.remove('animate-pop'), 400);
      }
      const modalStarsEl = document.querySelector('.q-dialog-stars span');
      if (modalStarsEl) {
        modalStarsEl.textContent = this.getStarsCount();
      }
    }

    handleGoalReached() {
      this.mazeResult = 'reached';
      this.completedSteps.add(this.currentStep);
      this.saveProgress();
      this.playSound('victory');
      this.inputQueue = [];
      this.isMoving = false;

      // Celebración visual en Bity
      const cell = document.querySelector(`.maze-cell[data-x="${this.bityPos.x}"][data-y="${this.bityPos.y}"]`);
      const sprite = cell ? cell.querySelector('.bity-cell-sprite') : null;
      if (sprite) {
        sprite.innerHTML = getBitySvg('celebrating');
        sprite.classList.add('bity-spin-celebration');
      }

      // Transición progresiva según el paso actual
      if (this.currentStep === 4) {
        setTimeout(() => {
          this.showAnimatedTransition('¡BITY LLEGÓ AL TALLER MECÁNICO! PREPARANDO EL DESAFÍO 2...', () => {
            this.selectStep(5);
          });
        }, 700);
      } else if (this.currentStep === 5) {
        setTimeout(() => {
          this.showAnimatedTransition('¡CAMINO ENCONTRADO! PREPARANDO EL DESAFÍO DE OPTIMIZACIÓN...', () => {
            this.selectStep(6);
          });
        }, 700);
      } else if (this.currentStep === 6) {
        // En el Desafío 3, mostrar la tarjeta de optimización y reflexión
        setTimeout(() => {
          const mount = document.querySelector('.alg-maze-section');
          if (mount) {
            const oldCard = document.querySelector('.comparison-reflection-card');
            if (oldCard) oldCard.remove();
            
            const cardDiv = document.createElement('div');
            cardDiv.innerHTML = this.renderOptimizationCard().trim();
            mount.appendChild(cardDiv.firstElementChild);
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          }
        }, 300);
      } else if (this.currentStep === 7) {
        // En el Desafío 4, transición animada al Gran Desafío 5
        setTimeout(() => {
          this.showAnimatedTransition('¡DESAFÍO 4 SUPERADO! PREPARANDO EL GRAN TALLER NAVIDEÑO DE PUERTAS Y VENTANAS MÁGICAS...', () => {
            this.selectStep(8);
          });
        }, 700);
      } else if (this.currentStep === 8) {
        // En el Desafío 5, ¡Gran Celebración Final de Navidad!
        setTimeout(() => {
          const mount = document.querySelector('.alg-maze-section');
          if (mount) {
            const oldCard = document.querySelector('.final-celebration-card');
            if (oldCard) oldCard.remove();

            const cardDiv = document.createElement('div');
            cardDiv.innerHTML = this.renderFinalCelebration().trim();
            mount.appendChild(cardDiv.firstElementChild);
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          }
        }, 300);
      }
    }

    // Reiniciar posición del laberinto sin parpadear la pantalla
    resetMaze() {
      if (this.isTransitioning) return;
      this.inputQueue = [];
      this.isMoving = false;
      this.program = [];
      this.resetMazeState();
      this.playSound('click');

      const boardWrapper = document.querySelector('.maze-grid-wrapper');
      if (boardWrapper) {
        boardWrapper.innerHTML = this.renderMazeGrid(this.getCurrentMazeConfig());
      }
      const progContainer = document.querySelector('.program-blocks-container');
      if (progContainer) {
        progContainer.innerHTML = `
          <div class="empty-program-notice">
            <span>👈</span>
            <p>${this.txt('Presioná las flechas para mover a Bity inmediatamente.')}</p>
          </div>
        `;
      }
      const tag = document.querySelector('.maze-zone-program .zone-tag');
      if (tag) {
        tag.textContent = `📜 ${this.txt('ZONA 3: PROGRAMA')} (0 ${this.txt('instrucciones')})`;
      }

      const compCard = document.querySelector('.comparison-reflection-card');
      if (compCard) compCard.remove();
      const celebCard = document.querySelector('.final-celebration-card');
      if (celebCard) celebCard.remove();
    }

    // ============================================================
    // RENDERIZADORES DE VISTA
    // ============================================================
    render() {
      const mount = document.getElementById('algorithms-content-mount');
      if (!mount) return;

      const isG1Upper = this.activeSection === 'exercises' ? (this.exGrade === 1) : (this.currentGrade === 1);

      mount.innerHTML = `
        <div class="alg-fullscreen-layout ${isG1Upper ? 'grade-1-uppercase' : ''}">
          ${this.renderTopBar()}
          ${this.renderStepPills()}
          <main class="alg-main-body">
            ${this.renderCurrentStepContent()}
          </main>
        </div>
      `;
    }

    renderTopBar() {
      const isExercises = this.activeSection === 'exercises';
      const activeGrade = isExercises ? this.exGrade : this.currentGrade;
      const totalDoneEx = this.getTotalCompletedExercisesCount();

      return `
        <header class="alg-header-bar">
          <div class="alg-header-left">
            <button class="btn-alg-back" type="button" onclick="window.algorithmsModule.handleBackButton()" title="${isExercises ? this.exTxt('Volver') : (this.currentStep > 1 ? this.txt('Volver a la introducción de Algoritmos') : this.txt('Volver a Programación'))}">
              <span class="btn-icon">⬅️</span>
              <span class="btn-text">${isExercises ? (this.exViewMode === 'workspace' ? this.exTxt('Elegir Grado') : this.exTxt('Clase N.º 1')) : (this.currentStep > 1 ? this.txt('Inicio Algoritmos') : this.txt('Volver'))}</span>
            </button>
            <div class="alg-header-title-box">
              <span class="alg-header-sub">${isExercises ? this.exTxt('MÓDULO ALGORITMOS • PROGRAMACIÓN POR BLOQUES') : `${this.txt('INFORMÁTICA MÁGICA')} • ${activeGrade}.º ${this.txt('GRADO')}`}</span>
              <h1 class="alg-header-title">${isExercises ? `🎄 ${this.exTxt('EJERCICIOS DE ALGORITMOS')}` : this.txt('Clase N.º 1: ¿Qué es un Algoritmo?')}</h1>
            </div>
          </div>
          
          <div class="alg-header-right">
            <!-- OPCIÓN DE ACCESO DIRECTO: EJERCICIOS DE ALGORITMOS -->
            <button class="btn-alg-exercises-access ${isExercises ? 'active' : ''}"
              type="button"
              onclick="window.algorithmsModule.openBlockExercises()"
              title="Abrir sección Ejercicios de Algoritmos (1.º a 5.º Grado)">
              <span class="ex-access-icon">🧩</span>
              <span class="ex-access-label">EJERCICIOS DE ALGORITMOS</span>
              <span class="ex-access-badge">${totalDoneEx}/15</span>
            </button>

            ${isExercises ? `
              <button class="btn-alg-return-class" type="button" onclick="window.algorithmsModule.closeBlockExercises()" title="Volver a las actividades de la Clase N.º 1">
                <span>📖</span> <span>${this.exTxt('CLASE N.º 1')}</span>
              </button>
            ` : `
              <div class="alg-stars-badge animate-fade-in" title="${this.txt('Estrellas Mágicas ganadas')}">
                <span class="star-icon">⭐</span>
                <span class="star-count" id="alg-star-count">${this.getStarsCount()}</span>
                <span class="star-lbl">${this.txt('ESTRELLAS')}</span>
              </div>

              <div class="alg-progress-pill">
                <span class="prog-label">${this.txt('Paso')} ${this.currentStep} ${this.txt('de')} ${this.totalSteps}</span>
                <div class="prog-track">
                  <div class="prog-bar" style="width: ${(this.currentStep / this.totalSteps) * 100}%;"></div>
                </div>
              </div>
            `}
          </div>
        </header>
      `;
    }

    renderStepPills() {
      const isExercises = this.activeSection === 'exercises';
      const stepNames = [
        { num: 1, label: this.txt('1. ¿Qué es?') },
        { num: 2, label: this.txt('2. Bloques I') },
        { num: 3, label: this.txt('3. Bloques II') },
        { num: 4, label: this.txt('4. Bity Desafío 1') },
        { num: 5, label: this.txt('5. Caminos') },
        { num: 6, label: this.txt('6. Optimizar') },
        { num: 7, label: this.txt('7. Laberinto 4') },
        { num: 8, label: this.txt('8. Gran Desafío ⭐') }
      ];

      return `
        <nav class="alg-steps-nav">
          <div class="alg-steps-scroll">
            ${stepNames.map(s => `
              <button class="alg-step-tab ${!isExercises && this.currentStep === s.num ? 'active' : ''} ${this.completedSteps.has(s.num) ? 'completed' : ''}"
                type="button"
                onclick="window.algorithmsModule.selectStep(${s.num})">
                <span class="tab-indicator">${this.completedSteps.has(s.num) ? '✓' : s.num}</span>
                <span class="tab-label">${s.label}</span>
              </button>
            `).join('')}

            <!-- PESTAÑA DESTACADA: EJERCICIOS DE ALGORITMOS -->
            <button class="alg-step-tab alg-step-tab-exercises ${isExercises ? 'active' : ''}"
              type="button"
              onclick="window.algorithmsModule.openBlockExercises()">
              <span class="tab-indicator">🧩</span>
              <span class="tab-label">EJERCICIOS DE ALGORITMOS</span>
            </button>
          </div>
        </nav>
      `;
    }

    renderCurrentStepContent() {
      if (this.activeSection === 'exercises') {
        return this.renderBlockExercisesSection();
      }
      if (this.currentStep === 1) return this.renderStep1();
      if (this.currentStep === 2 || this.currentStep === 3) return this.renderStepEveryday();
      if (this.currentStep >= 4 && this.currentStep <= 8) return this.renderStepMaze();
      return '';
    }

    // ------------------------------------------------------------
    // PARTE 1: ¿QUÉ ES UN ALGORITMO?
    // ------------------------------------------------------------
    renderStep1() {
      return `
        <section class="alg-section alg-step1-section animate-fade-in">
          <!-- DEFINICIÓN DIDÁCTICA ILUSTRADA -->
          <div class="alg-card alg-definition-card animate-scale-up" style="margin-bottom: 22px;">
            <div class="definition-header-row">
              <span class="definition-badge">💡 ${this.txt('CONCEPTO FUNDAMENTAL')}</span>
              <h2 class="definition-title">${this.txt('¿QUÉ ES UN ALGORITMO?')}</h2>
            </div>
            
            <p class="definition-main-quote">
              "${this.txt('Un algoritmo es un conjunto de pasos ordenados que seguimos para resolver un problema o realizar una tarea')}".
            </p>

            <div class="definition-illustration-wrapper" style="text-align: center; margin: 16px 0;">
              ${ALGORITHM_SVGS.definicion_algoritmo_pasos || ''}
            </div>

            <p class="definition-sub-quote">
              "${this.txt('Cada paso es una instrucción y debemos respetar el orden para lograr nuestro objetivo')}".
            </p>
          </div>

          <div class="alg-bity-speech-card">
            <div class="speech-avatar">${getBitySvg('happy')}</div>
            <div class="speech-bubble">
              <h3 class="speech-title">${this.txt('¡Hola! Soy Bity, tu compañero de programación.')}</h3>
              <p class="speech-p">
                ${this.txt('¿Sabías que todos los días seguimos algoritmos sin darnos cuenta? Un algoritmo es una lista de pasos ordenados para resolver un problema o lograr una meta.')}
              </p>
            </div>
          </div>

          <!-- ESCENARIO ILUSTRADO: IR AL ALMACÉN -->
          <div class="alg-card alg-story-card">
            <div class="card-header-pill">
              <span class="pill-icon">🛒</span>
              <span class="pill-text">${this.txt('MIRA ESTA SITUACIÓN COTIDIANA: IR AL ALMACÉN A COMPRAR')}</span>
            </div>

            <div class="story-grid-ordered">
              <div class="story-step-item">
                <span class="step-num">1</span>
                <div class="step-svg-box">${ALGORITHM_SVGS.almacen_1_bolsa}</div>
                <p class="step-caption">${this.txt('Tomar la bolsa y el dinero')}</p>
              </div>

              <div class="story-arrow">➔</div>

              <div class="story-step-item">
                <span class="step-num">2</span>
                <div class="step-svg-box">${ALGORITHM_SVGS.almacen_2_salir}</div>
                <p class="step-caption">${this.txt('Salir de casa con cuidado')}</p>
              </div>

              <div class="story-arrow">➔</div>

              <div class="story-step-item">
                <span class="step-num">3</span>
                <div class="step-svg-box">${ALGORITHM_SVGS.almacen_3_camino}</div>
                <p class="step-caption">${this.txt('Caminar hasta el almacén')}</p>
              </div>

              <div class="story-arrow">➔</div>

              <div class="story-step-item">
                <span class="step-num">4</span>
                <div class="step-svg-box">${ALGORITHM_SVGS.almacen_4_productos}</div>
                <p class="step-caption">${this.txt('Elegir los productos')}</p>
              </div>

              <div class="story-arrow">➔</div>

              <div class="story-step-item">
                <span class="step-num">5</span>
                <div class="step-svg-box">${ALGORITHM_SVGS.almacen_5_pagar}</div>
                <p class="step-caption">${this.txt('Pagar en la caja')}</p>
              </div>

              <div class="story-arrow">➔</div>

              <div class="story-step-item">
                <span class="step-num">6</span>
                <div class="step-svg-box">${ALGORITHM_SVGS.almacen_6_regresar}</div>
                <p class="step-caption">${this.txt('Volver a casa con las compras')}</p>
              </div>
            </div>
          </div>

          <!-- CONTRASTE DIDÁCTICO: ¿QUÉ PASA SI CAMBIAMOS EL ORDEN? -->
          <div class="alg-card alg-contrast-card">
            <div class="card-header-pill alert-pill">
              <span class="pill-icon">⚠️</span>
              <span class="pill-text">${this.txt('¿QUÉ PASA SI CAMBIAMOS EL ORDEN DE LOS PASOS?')}</span>
            </div>

            <div class="contrast-columns">
              <div class="contrast-col ordered-col">
                <h4 class="col-title">✅ ${this.txt('CON EL ORDEN CORRECTO')}</h4>
                <div class="col-svg-box">${ALGORITHM_SVGS.caminar}</div>
                <p class="col-desc">${this.txt('¡Misión cumplida! Llegamos con la bolsa llena, pagamos correctamente y disfrutamos la merienda.')}</p>
              </div>

              <div class="contrast-col disordered-col">
                <h4 class="col-title">❌ ${this.txt('SI DESORDENAMOS LOS PASOS')}</h4>
                <div class="col-svg-box">${ALGORITHM_SVGS.secuencia_desordenada}</div>
                <p class="col-desc">${this.txt('¿Podríamos pagar antes de elegir los productos? ¿O volver a casa antes de salir? ¡No tendría sentido y el algoritmo fallaría!')}</p>
              </div>
            </div>

            <!-- PREGUNTA INTERACTIVA CON FEEDBACK INMEDIATO -->
            <div class="order-question-box">
              <h4 class="question-title">🤔 ${this.txt('PREGUNTA RÁPIDA: ¿POR QUÉ ES FUNDAMENTAL EL ORDEN EN UN ALGORITMO?')}</h4>
              
              <div class="question-options">
                <button class="btn-question-opt ${this.orderQuestionAnswer === 'correct' ? 'opt-correct' : ''}" 
                  type="button" 
                  onclick="window.algorithmsModule.handleOrderQuestion(true)">
                  <span>A)</span> ${this.txt('Porque si los pasos no están ordenados, no logramos el resultado esperado.')}
                </button>
                <button class="btn-question-opt ${this.orderQuestionAnswer === 'wrong' ? 'opt-wrong' : ''}" 
                  type="button" 
                  onclick="window.algorithmsModule.handleOrderQuestion(false)">
                  <span>B)</span> ${this.txt('El orden no importa, las computadoras adivinan lo que queremos hacer.')}
                </button>
              </div>

              ${this.orderQuestionAnswered ? `
                <div class="question-feedback animate-scale-up ${this.orderQuestionAnswer === 'correct' ? 'feedback-success' : 'feedback-error'}">
                  ${this.orderQuestionAnswer === 'correct' ? `
                    <p>🎉 ${this.txt('¡EXCELENTE! Exactamente: las computadoras y los robots no pueden adivinar. Necesitan instrucciones en el orden exacto.')}</p>
                  ` : `
                    <p>💡 ${this.txt('¡Piénsalo de nuevo! Recordá qué pasa si intentás pagar antes de elegir los productos en el almacén.')}</p>
                  `}
                </div>
              ` : ''}
            </div>
          </div>

          <!-- ACCESO DIRECTO A BLOQUE I, BLOQUE II Y EJERCICIOS DE ALGORITMOS -->
          <div class="everyday-blocks-overview-grid">
            <div class="block-gateway-card card-bloque-1" onclick="window.algorithmsModule.selectStep(2)" role="button" tabindex="0">
              <span class="gateway-badge">⭐ ${this.txt('ACTIVIDAD PRÁCTICA')}</span>
              <div class="gateway-icon">☕ 🧃</div>
              <h3 class="gateway-title">${this.txt('BLOQUE I: ALGORITMOS COTIDIANOS')}</h3>
              <p class="gateway-desc">${this.txt(this.currentGrade >= 3 ? 'Construí el algoritmo paso a paso para preparar un delicioso jugo de frutas natural.' : 'Ayudá a armar la secuencia ordenada de instrucciones para preparar un café caliente.')}</p>
              <button class="btn-gateway" type="button">${this.txt('INGRESAR AL BLOQUE I')} ➔</button>
            </div>

            <div class="block-gateway-card card-bloque-2" onclick="window.algorithmsModule.selectStep(3)" role="button" tabindex="0">
              <span class="gateway-badge">⭐ ${this.txt('ACTIVIDAD PRÁCTICA')}</span>
              <div class="gateway-icon">🎒 🛏️</div>
              <h3 class="gateway-title">${this.txt('BLOQUE II: ORDEN Y ORGANIZACIÓN')}</h3>
              <p class="gateway-desc">${this.txt(this.currentGrade >= 3 ? 'Diseñá la secuencia de pasos lógicos para acomodar y dejar impecable una habitación.' : 'Armá el algoritmo para tener la mochila lista con todos los útiles para el colegio.')}</p>
              <button class="btn-gateway" type="button">${this.txt('INGRESAR AL BLOQUE II')} ➔</button>
            </div>

            <div class="block-gateway-card card-ejercicios-algoritmos" onclick="window.algorithmsModule.openBlockExercises()" role="button" tabindex="0">
              <span class="gateway-badge gateway-badge-christmas">🎄 ${this.txt('PROGRAMACIÓN CON BLOQUES')}</span>
              <div class="gateway-icon">🧩 🎁 🎄</div>
              <h3 class="gateway-title">EJERCICIOS DE ALGORITMOS</h3>
              <p class="gateway-desc">${this.txt('Elegí tu grado (1.º a 5.º) y ordená bloques de movimiento debajo de «AL EMPEZAR A EJECUTAR» para que Bity supere 15 mapas navideños.')}</p>
              <button class="btn-gateway btn-gateway-christmas" type="button">${this.txt('ABRIR EJERCICIOS DE ALGORITMOS')} ➔</button>
            </div>
          </div>

          <!-- BOTÓN CONTINUAR -->
          <div class="step-footer-actions">
            <button class="btn-alg-continue" type="button" onclick="window.algorithmsModule.nextStep()">
              ${this.txt('CONTINUAR AL BLOQUE I')} ➔
            </button>
          </div>
        </section>
      `;
    }

    handleOrderQuestion(isCorrect) {
      this.orderQuestionAnswered = true;
      if (isCorrect) {
        this.orderQuestionAnswer = 'correct';
        this.completedSteps.add(1);
        this.saveProgress();
        this.playSound('victory');
      } else {
        this.orderQuestionAnswer = 'wrong';
        this.playSound('error');
      }
      this.render();
    }

    // ------------------------------------------------------------
    // PARTE 2: CONSTRUCCIÓN CON BLOQUES (Pasos 2 y 3)
    // ------------------------------------------------------------
    renderStepEveryday() {
      const actKey = this.selectedEverydayAct;
      const actConfig = this.getEverydayActivityData(actKey);
      const st = this.everydayState[actKey];

      const isStep2 = this.currentStep === 2;
      const availableActs = isStep2 ? ['cafe', 'jugo'] : ['mochila', 'habitacion'];

      return `
        <section class="alg-section alg-everyday-section animate-fade-in">
          <!-- BARRA SUPERIOR DE NAVEGACIÓN DENTRO DEL BLOQUE -->
          <div class="everyday-top-nav">
            <button class="btn-block-back" type="button" onclick="window.algorithmsModule.selectStep(1)" title="${this.txt('Volver a ¿Qué es un Algoritmo?')}">
              <span>⬅️</span> ${this.txt('Volver a ¿Qué es un Algoritmo?')}
            </button>
            <span class="block-section-indicator">
              ${isStep2 ? this.txt('BLOQUE I: ALGORITMOS COTIDIANOS') : this.txt('BLOQUE II: ORDEN Y ORGANIZACIÓN')}
            </span>
          </div>

          <!-- SELECTOR DE ACTIVIDAD -->
          <div class="everyday-tabs-bar">
            ${availableActs.map(key => {
              const cfg = this.getEverydayActivityData(key);
              const isDone = this.everydayState[key].completed;
              return `
                <button class="btn-everyday-tab ${actKey === key ? 'active' : ''} ${isDone ? 'done' : ''}"
                  type="button"
                  onclick="window.algorithmsModule.switchEverydayAct('${key}')">
                  <span class="tab-emoji">${cfg.emoji}</span>
                  <span class="tab-txt">${this.txt(cfg.title)}</span>
                  ${isDone ? '<span class="tab-check">✓</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>

          <!-- CONSIGNAS VISUALES -->
          <div class="everyday-instructions-card">
            <div class="inst-icon">${actConfig.emoji}</div>
            <div class="inst-text">
              <h3 class="inst-title">${this.txt(actConfig.title)}</h3>
              <p class="inst-desc">${this.txt(actConfig.desc)}</p>
              ${actConfig.safety ? `<p class="inst-alert">${this.txt(actConfig.safety)}</p>` : ''}
              <p class="inst-alert" style="background: rgba(248,178,41,0.15); border-color: rgba(248,178,41,0.45); color: #ffd700;">
                💡 ${this.txt('¡ATENCIÓN! Hay bloques tramposos que no corresponden. Elegí solo los necesarios y ordenalos correctamente.')}
              </p>
            </div>
          </div>

          <!-- ÁREA DE TRABAJO EN 2 PANELES -->
          <div class="everyday-workspace-grid">
            <!-- PANEL IZQUIERDO: BLOQUES DISPONIBLES -->
            <div class="everyday-panel pool-panel">
              <div class="panel-header">
                <span class="panel-tag">📦 ${this.txt('BLOQUES DISPONIBLES')}</span>
                <span class="panel-hint">${this.txt('Tocá un bloque y agregalo:')}</span>
              </div>

              <div class="available-blocks-list">
                ${actConfig.availableBlocks.map(block => {
                  const isPlaced = st.placed.includes(block.id);
                  const isSelected = st.selectedBlock === block.id;

                  return `
                    <button class="everyday-block-card ${isPlaced ? 'block-placed' : ''} ${isSelected ? 'block-selected' : ''}"
                      type="button"
                      ${isPlaced || st.completed ? 'disabled' : ''}
                      onclick="window.algorithmsModule.selectAvailableBlock('${block.id}')">
                      <div class="block-svg-thumb">${ALGORITHM_SVGS[block.svg] || '📦'}</div>
                      <span class="block-text">${this.txt(block.text)}</span>
                      ${isPlaced ? '<span class="placed-badge">✓ Usado</span>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>

              <button class="btn-add-block-to-algo ${st.selectedBlock ? 'btn-active-add' : ''}"
                type="button"
                ${!st.selectedBlock || st.completed ? 'disabled' : ''}
                onclick="window.algorithmsModule.placeBlockInAlgorithm()">
                <span>➕</span> ${this.txt('AGREGAR BLOQUE AL ALGORITMO')}
              </button>
            </div>

            <!-- PANEL DERECHO: TU ALGORITMO ORDENADO -->
            <div class="everyday-panel sequence-panel">
              <div class="panel-header">
                <span class="panel-tag">📜 ${this.txt('TU ALGORITMO (PASOS ORDENADOS)')}</span>
                <span class="panel-counter">${st.placed.length} / ${actConfig.expectedSequence.length} ${this.txt('pasos')}</span>
              </div>

              <div class="algorithm-slots-container">
                ${st.placed.length === 0 ? `
                  <div class="empty-sequence-notice">
                    <span class="notice-icon">👈</span>
                    <p>${this.txt('Seleccioná un bloque del panel izquierdo y presioná "AGREGAR BLOQUE" para armar la secuencia.')}</p>
                  </div>
                ` : `
                  <div class="placed-blocks-list">
                    ${st.placed.map((blockId, idx) => {
                      const block = actConfig.availableBlocks.find(b => b.id === blockId);
                      return `
                        <div class="placed-step-card animate-scale-up">
                          <span class="step-index">${idx + 1}</span>
                          <div class="placed-step-svg">${ALGORITHM_SVGS[block ? block.svg : ''] || '📦'}</div>
                          <span class="placed-step-text">${this.txt(block ? block.text : '')}</span>

                          <div class="step-order-controls">
                            ${idx > 0 && !st.completed ? `
                              <button class="btn-step-order" type="button" onclick="window.algorithmsModule.movePlacedBlock(${idx}, -1)" title="Subir">▲</button>
                            ` : ''}
                            ${idx < st.placed.length - 1 && !st.completed ? `
                              <button class="btn-step-order" type="button" onclick="window.algorithmsModule.movePlacedBlock(${idx}, 1)" title="Bajar">▼</button>
                            ` : ''}
                            ${!st.completed ? `
                              <button class="btn-step-remove" type="button" onclick="window.algorithmsModule.removePlacedBlock(${idx})" title="Quitar">✕</button>
                            ` : ''}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                `}
              </div>

              <!-- FEEDBACK DE ERROR O ÉXITO -->
              ${st.errorMsg ? `
                <div class="everyday-feedback-box feedback-error animate-scale-up">
                  <span>⚠️</span> ${st.errorMsg}
                </div>
              ` : ''}

              ${st.completed ? `
                <div class="everyday-feedback-box feedback-success animate-scale-up">
                  <span>🎉</span> ${this.txt('¡EXCELENTE! El algoritmo es perfecto y el orden es el correcto.')}
                </div>
              ` : ''}

              <!-- BOTONES DE ACCIÓN -->
              <div class="everyday-panel-actions">
                <button class="btn-everyday-reset" type="button" onclick="window.algorithmsModule.resetEverydayActivity()">
                  <span>🔄</span> ${this.txt('REINICIAR')}
                </button>
                <button class="btn-everyday-verify ${st.completed ? 'btn-done' : ''}" 
                  type="button" 
                  ${st.completed ? 'disabled' : ''}
                  onclick="window.algorithmsModule.verifyEverydayAlgorithm()">
                  <span>${st.completed ? '✅' : '🚀'}</span> ${st.completed ? this.txt('¡COMPLETADO!') : this.txt('VERIFICAR ALGORITMO')}
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    // ------------------------------------------------------------
    // PARTES 3 Y 4: DESAFÍOS DE PROGRAMACIÓN CON BITY (Laberintos)
    // ------------------------------------------------------------
    renderStepMaze() {
      const cfg = this.getCurrentMazeConfig();
      const challengeNum = this.currentStep - 3;
      const totalChallenges = 5;

      return `
        <section class="alg-section alg-maze-section animate-fade-in">
          <div class="maze-header-card">
            <div class="maze-header-content">
              <span class="challenge-badge">🚀 ${this.txt('DESAFÍO')} ${challengeNum} ${this.txt('DE')} ${totalChallenges}${challengeNum === 5 ? ' ⭐ ' + this.txt('GRAN DESAFÍO CUMBRE') : ''}</span>
              <h2 class="challenge-title">${this.txt(cfg.title)}</h2>
              <p class="challenge-hint">${this.txt(cfg.hint)}</p>
            </div>
            <div class="maze-header-avatar">${getBitySvg(this.mazeResult === 'reached' ? 'celebrating' : 'happy')}</div>
          </div>

          <div class="maze-coding-layout">
            <!-- ZONA 1: TABLERO / LABERINTO -->
            <div class="maze-zone-board">
              <div class="zone-tag">🗺️ ${this.txt('ZONA 1: LABERINTO')}</div>
              <div class="maze-grid-wrapper" style="--cols: ${cfg.cols}; --rows: ${cfg.rows};">
                ${this.renderMazeGrid(cfg)}
              </div>
              <div class="maze-legend">
                <span>🤖 ${this.txt('Bity')}</span>
                <span>${this.currentStep === 4 ? '🔧 ' + this.txt('Mecánico') : '⭐ ' + this.txt('Meta')}</span>
                <span>🪨 ${this.txt('Pared / Asteroide')}</span>
                ${cfg.items && cfg.items.length > 0 ? `
                  <span>🚪 ${this.txt('Puerta')}</span>
                  <span>🪟 ${this.txt('Ventana')}</span>
                  <span>⭐ ${this.txt('Estrellas')}</span>
                ` : ''}
              </div>
            </div>

            <!-- ZONA 2: PALETA DE MOVIMIENTO INMEDIATO -->
            <div class="maze-zone-palette">
              <div class="zone-tag">🕹️ ${this.txt('ZONA 2: CONTROL')}</div>
              <p class="palette-hint">${this.txt('Presioná las flechas para mover a Bity inmediatamente:')}</p>
              
              <div class="palette-buttons-grid">
                <button class="btn-dir-block btn-dir-up" type="button" onclick="window.algorithmsModule.handleDirectionInput('up')">
                  <span class="dir-icon">⬆️</span>
                  <span class="dir-text">${this.txt('ARRIBA')}</span>
                </button>
                <div class="palette-row-middle">
                  <button class="btn-dir-block btn-dir-left" type="button" onclick="window.algorithmsModule.handleDirectionInput('left')">
                    <span class="dir-icon">⬅️</span>
                    <span class="dir-text">${this.txt('IZQUIERDA')}</span>
                  </button>
                  <button class="btn-dir-block btn-dir-right" type="button" onclick="window.algorithmsModule.handleDirectionInput('right')">
                    <span class="dir-icon">➡️</span>
                    <span class="dir-text">${this.txt('DERECHA')}</span>
                  </button>
                </div>
                <button class="btn-dir-block btn-dir-down" type="button" onclick="window.algorithmsModule.handleDirectionInput('down')">
                  <span class="dir-icon">⬇️</span>
                  <span class="dir-text">${this.txt('ABAJO')}</span>
                </button>
              </div>
            </div>

            <!-- ZONA 3: REGISTRO DEL PROGRAMA EJECUTADO -->
            <div class="maze-zone-program">
              <div class="zone-tag">📜 ${this.txt('ZONA 3: PROGRAMA')} (${this.program.length} ${this.txt('instrucciones')})</div>
              
              <div class="program-blocks-container">
                ${this.program.length === 0 ? `
                  <div class="empty-program-notice">
                    <span>👈</span>
                    <p>${this.txt('Presioná las flechas para mover a Bity inmediatamente.')}</p>
                  </div>
                ` : `
                  <div class="program-list">
                    ${this.program.map((dir, idx) => `
                      <div class="program-step-badge">
                        <span class="badge-num">${idx + 1}.</span>
                        <span class="badge-arrow">${dir === 'up' ? '⬆️' : (dir === 'down' ? '⬇️' : (dir === 'left' ? '⬅️' : '➡️'))}</span>
                        <span class="badge-name">${this.txt(dir.toUpperCase())}</span>
                      </div>
                    `).join('')}
                  </div>
                `}
              </div>

              <!-- Control de Reinicio -->
              <div class="program-controls-row">
                <button class="btn-action-reset" type="button" onclick="window.algorithmsModule.resetMaze()">
                  <span>🔄</span> ${this.txt('REINICIAR POSICIÓN')}
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    renderMazeGrid(cfg) {
      let html = '';
      for (let r = 0; r < cfg.rows; r++) {
        for (let c = 0; c < cfg.cols; c++) {
          const isWall = cfg.grid[r][c] === 1;
          const isStart = r === cfg.start.y && c === cfg.start.x;
          const isGoal = r === cfg.goal.y && c === cfg.goal.x;
          const isBity = r === this.bityPos.y && c === this.bityPos.x;
          const item = cfg.items ? cfg.items.find(it => it.x === c && it.y === r) : null;
          const isUnlocked = item && this.answeredItems.has(item.id);

          let cellClass = isWall ? 'cell-wall' : 'cell-path';
          if (isStart) cellClass += ' cell-start';
          if (isGoal) cellClass += ' cell-goal';
          if (item) {
            cellClass += ` cell-interactive-item cell-item-${item.type}`;
            if (isUnlocked) cellClass += ' cell-item-unlocked';
          }

          let itemEmoji = '';
          if (item) {
            if (isUnlocked) {
              itemEmoji = item.type === 'door' ? '🚪⭐' : (item.type === 'window' ? '🪟⭐' : (item.type === 'chest' ? '🎁⭐' : (item.type === 'bell' ? '🔔⭐' : (item.type === 'tree' ? '🎄⭐' : '🎁⭐'))));
            } else {
              itemEmoji = item.type === 'door' ? '🚪' : (item.type === 'window' ? '🪟' : (item.type === 'chest' ? '🎁' : (item.type === 'bell' ? '🔔' : (item.type === 'tree' ? '🎄' : '🎁'))));
            }
          }

          html += `
            <div class="maze-cell ${cellClass}" data-x="${c}" data-y="${r}" ${item ? `title="${item.name || ''}"` : ''}>
              ${isWall ? '<span class="cell-obstacle">🪨</span>' : ''}
              ${item && !isBity ? `<span class="cell-item-icon ${isUnlocked ? 'item-unlocked-glow' : 'item-pulse'}">${itemEmoji}</span>` : ''}
              ${isGoal ? (this.currentStep === 4 ? '<span class="cell-goal-icon">🔧</span>' : '<span class="cell-goal-icon">⭐</span>') : ''}
              ${isBity ? `
                <div class="bity-cell-sprite facing-${this.bityFacing}">
                  ${getBitySvg(this.mazeResult === 'reached' ? 'celebrating' : 'happy')}
                </div>
              ` : ''}
            </div>
          `;
        }
      }
      return html;
    }

    renderOptimizationCard() {
      const cfg = this.getCurrentMazeConfig();
      const usedSteps = this.program.length;
      const optimal = cfg.optimalSteps || 4;

      return `
        <div class="alg-card comparison-reflection-card animate-scale-up">
          <div class="comp-badge">📊 ${this.txt('REFLEXIÓN PEDAGÓGICA')}</div>
          <h3 class="comp-title">${this.txt('¿PODRÍAS LLEGAR A LA META UTILIZANDO MENOS INSTRUCCIONES?')}</h3>
          
          <div class="comp-stats-row">
            <div class="stat-box stat-student">
              <div class="stat-number">${usedSteps}</div>
              <div class="stat-label">${this.txt('Tus instrucciones')}</div>
            </div>
            <div class="stat-vs">VS</div>
            <div class="stat-box stat-optimal">
              <div class="stat-number">${optimal}</div>
              <div class="stat-label">${this.txt('Camino óptimo')}</div>
            </div>
          </div>

          <div class="comp-message-box">
            <div class="comp-avatar">${getBitySvg('happy')}</div>
            <div class="comp-text">
              <p>
                ${usedSteps === optimal ? 
                  this.txt('¡FANTÁSTICO! Encontraste el camino más corto posible. Tu algoritmo es 100% eficiente.') :
                  this.txt('¡Muy bien! Lograste resolver el laberinto. Pero en programación, resolver un problema usando menos pasos ahorra tiempo y memoria. ¿Te animás a buscar el camino más corto?')
                }
              </p>
            </div>
          </div>

          <div class="comp-buttons-row">
            <button class="btn-alg-reset" type="button" onclick="window.algorithmsModule.resetMaze()">
              <span>🔄</span> ${this.txt('PROBAR OTRO CAMINO')}
            </button>
            <button class="btn-alg-continue" type="button" onclick="window.algorithmsModule.showAnimatedTransition('¡INCREÍBLE! PREPARANDO EL LABERINTO 4...', () => window.algorithmsModule.selectStep(7))">
              ${this.txt('CONTINUAR')} ➔
            </button>
          </div>
        </div>
      `;
    }

    renderFinalCelebration() {
      const totalStars = this.getStarsCount();
      if (typeof window !== 'undefined' && window.magicAudioManager && typeof window.magicAudioManager.playActivityComplete === 'function') {
        window.magicAudioManager.playActivityComplete();
      }

      return `
        <div class="alg-card final-celebration-card animate-scale-up">
          <div class="celebration-confetti">✨ 🎄 ⭐ 🎁 🏆 🎁 ⭐ 🎄 ✨</div>
          
          <!-- AMBIENTACIÓN NAVIDEÑA -->
          <div class="christmas-celebration-hero" style="text-align: center; margin: 16px 0;">
            <div style="font-size: 3.5rem; margin-bottom: 8px;">🎅 🎄 🎁</div>
            <div class="halloween-stars-banner" style="background: linear-gradient(135deg, rgba(22,91,51,0.6), rgba(212,36,38,0.6)); border-color: #ffd700; color: #ffd700;">
              ⭐ ${this.txt('RECOLECTASTE')} ${totalStars} ${this.txt('ESTRELLAS MÁGICAS EN EL REINO NAVIDEÑO')} ⭐
            </div>
          </div>

          <h2 class="celebration-title">🎄 ${this.txt('¡FELICITACIONES, GRAN PROGRAMADOR/A NAVIDEÑO/A!')} 🎄</h2>
          <p class="celebration-subtitle">${this.txt('Completaste con éxito todos los desafíos de la Clase N.º 1 de Algoritmos.')}</p>

          <div class="celebration-trophy-box" style="display: flex; justify-content: center; margin: 16px 0;">
            ${ALGORITHM_SVGS.algoritmo_concepto || ''}
          </div>

          <div class="celebration-summary-box">
            <h4>${this.txt('LO QUE APRENDIMOS Y LOGRAMOS HOY:')}</h4>
            <ul>
              <li>✅ <strong>${this.txt('Qué es un algoritmo:')}</strong> ${this.txt('Una secuencia de instrucciones ordenadas para resolver un problema.')}</li>
              <li>✅ <strong>${this.txt('La importancia del orden:')}</strong> ${this.txt('Si cambiamos el orden, el objetivo no se alcanza.')}</li>
              <li>✅ <strong>${this.txt('Construcción con bloques:')}</strong> ${this.txt('Identificamos los pasos necesarios y descartamos distractores cotidianos.')}</li>
              <li>✅ <strong>${this.txt('Programación en 4 direcciones:')}</strong> ${this.txt('Guiamos a Bity con Arriba, Abajo, Izquierda y Derecha.')}</li>
              <li>✅ <strong>${this.txt('Desafíos en Puertas y Ventanas:')}</strong> ${this.txt('Resolviste con éxito preguntas de pensamiento computacional.')}</li>
              <li>✅ <strong>${this.txt('Eficiencia algorítmica:')}</strong> ${this.txt('Descubriste cómo optimizar rutas y resolver retos complejos.')}</li>
            </ul>
          </div>

          <div class="celebration-btn-row">
            <button class="btn-alg-reset" type="button" onclick="window.algorithmsModule.resetMaze()">
              <span>🔄</span> ${this.txt('PROBAR OTRO CAMINO')}
            </button>
            <button class="btn-alg-finish" type="button" onclick="window.algorithmsModule.exitModule()">
              <span>🏆</span> ${this.txt('FINALIZAR CLASE Y GUARDAR')}
            </button>
          </div>
        </div>
      `;
    }

    // ============================================================
    // RENDERIZADORES DE LA SECCIÓN: EJERCICIOS DE ALGORITMOS
    // ============================================================
    renderBlockExercisesSection() {
      if (this.exViewMode === 'grade_select') {
        return this.renderExercisesGradeSelect();
      }
      return this.renderExercisesWorkspace();
    }

    renderExercisesGradeSelect() {
      const totalDone = this.getTotalCompletedExercisesCount();

      return `
        <section class="alg-section alg-exercises-hub-section animate-fade-in">
          <!-- ENCABEZADO DEL HUB DE EJERCICIOS DE ALGORITMOS -->
          <div class="alg-card ex-hub-hero-card">
            <div class="ex-hub-hero-left">
              <div class="ex-hub-avatar">${getBitySvg('happy')}</div>
              <div class="ex-hub-hero-text">
                <span class="ex-hub-kicker">🎄 PROGRAMACIÓN VISUAL CON BLOQUES • NAVIDAD CON BITY</span>
                <h2 class="ex-hub-title">EJERCICIOS DE ALGORITMOS</h2>
                <p class="ex-hub-desc">
                  Construí algoritmos ordenando bloques de movimiento debajo de <strong>AL EMPEZAR A EJECUTAR</strong> para ayudar a Bity a cumplir su objetivo en cada mapa navideño.
                </p>
              </div>
            </div>
            <div class="ex-hub-hero-right">
              <div class="ex-hub-total-progress">
                <span class="ex-hub-prog-num">${totalDone} / 15</span>
                <span class="ex-hub-prog-lbl">DESAFÍOS RESUELTOS</span>
              </div>
              <button class="btn-ex-back-class1" type="button" onclick="window.algorithmsModule.closeBlockExercises()">
                <span>📖</span> Volver a Clase N.º 1
              </button>
            </div>
          </div>

          <!-- TÍTULO SELECTOR DE GRADO -->
          <div class="ex-grade-selector-heading">
            <h3>🎒 SELECCIONÁ TU GRADO (1.º A 5.º GRADO):</h3>
            <p>Cada grado incluye <strong>3 mapas o desafíos navideños</strong> con dificultad progresiva.</p>
          </div>

          <!-- GRILLA DE LOS 5 GRADOS -->
          <div class="ex-grades-cards-grid">
            ${[1, 2, 3, 4, 5].map(g => {
              const meta = ALGORITMOS_EXERCISES_GRADES_META[g];
              const maps = ALGORITMOS_BLOCK_EXERCISES[g] || [];
              const doneSet = this.exCompletedByGrade[g] || new Set();
              const doneCount = doneSet.size;
              const isAllDone = doneCount >= maps.length;

              return `
                <article class="ex-grade-select-card ${isAllDone ? 'grade-completed' : ''}"
                  data-ex-grade="${g}"
                  style="--grade-accent: ${meta.accent};">
                  <div class="ex-grade-card-top">
                    <span class="ex-grade-pill">${meta.badge}</span>
                    <span class="ex-grade-level-tag">${meta.levelTag}</span>
                  </div>

                  <div class="ex-grade-icon-row">
                    <span class="ex-grade-main-icon">${meta.icon}</span>
                    <span class="ex-grade-moves-badge">📏 ${meta.movesRange}</span>
                  </div>

                  <h4 class="ex-grade-card-title">${meta.name}</h4>
                  <p class="ex-grade-card-desc">${meta.description}</p>

                  <!-- Lista rápida de los 3 mapas del grado -->
                  <div class="ex-grade-maps-preview">
                    ${maps.map((m, idx) => {
                      const isMapDone = doneSet.has(m.id);
                      return `
                        <button type="button"
                          class="ex-grade-map-chip ${isMapDone ? 'chip-done' : ''}"
                          onclick="event.stopPropagation(); window.algorithmsModule.selectExerciseGrade(${g}, ${idx})"
                          title="Ir directamente al ${m.title}">
                          <span>${isMapDone ? '✅' : m.goalIcon}</span>
                          <span>Mapa ${idx + 1}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>

                  <div class="ex-grade-card-footer">
                    <span class="ex-grade-done-counter">⭐ ${doneCount} / ${maps.length} completados</span>
                    <button type="button"
                      class="btn-ex-enter-grade"
                      onclick="window.algorithmsModule.selectExerciseGrade(${g}, 0)">
                      <span>🚀</span> Ingresar a ${meta.badge}
                    </button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    renderExBitySpriteInner(mood = 'happy') {
      return `
        ${getBitySvg(mood)}
        ${this.exCarryingBadge ? `<span class="ex-bity-carrying-badge animate-scale-up" title="${this.exTxt('Objeto en manos de Bity')}">${this.exCarryingBadge}</span>` : ''}
      `;
    }

    renderExPromptGoalStatusInner(map) {
      const goalActions = Array.isArray(map.goalActions) ? map.goalActions : [];
      return `
        ${map.collectible ? `
          <span class="ex-goal-collectible-tag ${this.exCollectiblePicked ? 'picked' : ''}">
            ${this.exCollectiblePicked ? '✅' : map.collectible.icon} ${this.exTxt(
              map.collectible.requiredAction && ALGORITMOS_BLOCK_DEFS[map.collectible.requiredAction]
                ? `${ALGORITMOS_BLOCK_DEFS[map.collectible.requiredAction].label}`
                : `Pasar por ${map.collectible.name}`
            )}
          </span>
        ` : ''}
        ${goalActions.map(actId => {
          const def = ALGORITMOS_BLOCK_DEFS[actId];
          if (!def) return '';
          const isDone = this.exCompletedGoalActions.includes(actId);
          return `
            <span class="ex-goal-action-tag ${isDone ? 'picked' : ''}">
              ${isDone ? '✅' : def.icon} ${this.exTxt(def.label)}
            </span>
          `;
        }).join('')}
      `;
    }

    renderExProgramStackInner() {
      const isBusy = (this.exIsAnimatingStep || this.exExecMode === 'running');

      return `
        <!-- Ranura de inserción superior (posición 0) -->
        <div class="ex-drop-slot ${this.exInsertIndex === 0 ? 'insert-target-active' : ''}"
          data-slot-idx="0"
          ondragover="window.algorithmsModule.handleExDragOver(event, this)"
          ondragleave="window.algorithmsModule.handleExDragLeave(event, this)"
          ondrop="window.algorithmsModule.handleExDropOnSlot(event, 0)"
          onclick="window.algorithmsModule.setExInsertIndex(0)"
          title="${this.exTxt('Hacé clic o soltá un bloque aquí para insertarlo al inicio')}">
          <span class="ex-drop-slot-line"></span>
          ${this.exInsertIndex === 0 ? `<span class="ex-insert-here-pill">➔ ${this.exTxt('Nueva instrucción se insertará aquí (Posición 1)')}</span>` : ''}
        </div>

        ${this.exBlocks.length === 0 ? `
          <div class="ex-empty-algorithm-dropzone">
            <div class="ex-empty-arrow">⬇️</div>
            <p class="ex-empty-title">${this.exTxt('Aquí se insertará tu primera instrucción')}</p>
            <p class="ex-empty-sub">${this.exTxt('Arrastrá o hacé clic en los bloques de movimiento y de acción para encastrarlos debajo de AL EMPEZAR A EJECUTAR.')}</p>
          </div>
        ` : this.exBlocks.map((blockKey, idx) => {
          const def = ALGORITMOS_BLOCK_DEFS[blockKey];
          if (!def) return '';
          const isExecutingNow = (this.exStepCursor === idx && (this.exExecMode === 'running' || this.exExecMode === 'step' || this.exExecMode === 'error'));
          const isAlreadyExecuted = (this.exStepCursor > idx && this.exExecMode !== 'idle');
          const isNextInsertHere = (this.exInsertIndex === idx + 1);
          const blockTypeClass = def.isAction ? `ex-block-action ex-block-action-${blockKey}` : `ex-block-dir-${blockKey}`;

          return `
            <div class="ex-placed-block-wrapper">
              <div class="ex-placed-block ${blockTypeClass} ${isExecutingNow ? 'ex-block-executing' : ''} ${isAlreadyExecuted ? 'ex-block-executed' : ''}"
                data-step-idx="${idx}"
                data-block-dir="${blockKey}"
                draggable="${!isBusy}"
                ondragstart="window.algorithmsModule.handleExBlockDragStart(event, ${idx})"
                ondragend="window.algorithmsModule.handleExDragEnd()">
                <span class="ex-placed-step-num">${idx + 1}</span>
                <span class="ex-placed-arrow-badge ${def.isAction ? 'ex-action-icon-badge' : ''}" aria-hidden="true">${def.arrow}</span>
                <span class="ex-placed-label">${def.label}</span>
                ${def.isAction ? `<span class="ex-block-kind-pill">${this.exTxt('ACCIÓN')}</span>` : ''}
                ${isExecutingNow ? `<span class="ex-executing-tag">▶ ${this.exTxt('EJECUTANDO')}</span>` : ''}

                <div class="ex-placed-controls">
                  <button type="button"
                    class="btn-ex-block-ctrl"
                    data-ctrl-idx="${idx}"
                    data-ctrl-delta="-1"
                    ${idx === 0 || isBusy ? 'disabled' : ''}
                    onclick="event.stopPropagation(); window.algorithmsModule.moveExBlock(${idx}, -1)"
                    title="${this.exTxt('Mover instrucción hacia arriba')}">▲</button>
                  <button type="button"
                    class="btn-ex-block-ctrl"
                    data-ctrl-idx="${idx}"
                    data-ctrl-delta="1"
                    ${idx === this.exBlocks.length - 1 || isBusy ? 'disabled' : ''}
                    onclick="event.stopPropagation(); window.algorithmsModule.moveExBlock(${idx}, 1)"
                    title="${this.exTxt('Mover instrucción hacia abajo')}">▼</button>
                  <button type="button"
                    class="btn-ex-block-remove"
                    ${isBusy ? 'disabled' : ''}
                    onclick="event.stopPropagation(); window.algorithmsModule.removeExBlock(${idx})"
                    title="${this.exTxt('Quitar esta instrucción')}">✕</button>
                </div>
              </div>

              <!-- Ranura de inserción debajo del bloque idx -->
              <div class="ex-drop-slot ${isNextInsertHere ? 'insert-target-active' : ''}"
                data-slot-idx="${idx + 1}"
                ondragover="window.algorithmsModule.handleExDragOver(event, this)"
                ondragleave="window.algorithmsModule.handleExDragLeave(event, this)"
                ondrop="window.algorithmsModule.handleExDropOnSlot(event, ${idx + 1})"
                onclick="window.algorithmsModule.setExInsertIndex(${idx + 1})"
                title="${this.exTxt('Hacé clic o soltá un bloque aquí para insertar en esta posición')}">
                <span class="ex-drop-slot-line"></span>
                ${isNextInsertHere ? `<span class="ex-insert-here-pill">➔ ${this.exTxt(`Nueva instrucción se insertará aquí (Posición ${idx + 2})`)}</span>` : ''}
              </div>
            </div>
          `;
        }).join('')}

        <!-- Indicador visual permanente de dónde se insertará el próximo bloque cuando el cursor está al final -->
        ${this.exBlocks.length > 0 && this.exInsertIndex === null ? `
          <div class="ex-next-insertion-footer">
            <span class="ex-insert-dot">➕</span>
            <span>${this.exTxt(`La próxima instrucción se insertará aquí al final (Posición ${this.exBlocks.length + 1})`)}</span>
          </div>
        ` : ''}
      `;
    }

    renderExStatusInner() {
      const totalInstructions = this.exBlocks.length;
      const executedCount = (this.exStepCursor >= 0) ? Math.min(totalInstructions, this.exStepCursor + 1) : 0;
      const pendingCount = Math.max(0, totalInstructions - executedCount);
      const isStepModeActive = (this.exExecMode === 'step' && this.exStepCursor < totalInstructions - 1);
      const isBusy = (this.exIsAnimatingStep || this.exExecMode === 'running');

      return `
        <div class="ex-status-counters">
          <span class="ex-counter-pill counter-executed">
            ✅ ${this.exTxt('Ejecutadas')}: <strong id="ex-executed-count">${executedCount}</strong>
          </span>
          <span class="ex-counter-pill counter-pending">
            ⏳ ${this.exTxt('Pendientes')}: <strong id="ex-pending-count">${pendingCount}</strong>
          </span>
          <span class="ex-counter-pill counter-total">
            📋 ${this.exTxt('Total')}: <strong id="ex-total-count">${totalInstructions}</strong>
          </span>
        </div>
        ${isStepModeActive ? `
          <button type="button"
            class="btn-ex-next-step-inline"
            ${isBusy ? 'disabled' : ''}
            onclick="window.algorithmsModule.runExStepByStep()">
            <span>⏭️</span> <span>${this.exTxt('AVANZAR AL SIGUIENTE PASO')} (${executedCount + 1}/${totalInstructions})</span>
          </button>
        ` : ''}
      `;
    }

    renderExFeedbackInner() {
      if (!this.exFeedback) return '';
      return `
        <div class="ex-feedback-card ${this.exFeedback.type === 'won' ? 'ex-feedback-won' : 'ex-feedback-error'}" role="status">
          <div class="ex-feedback-icon">
            ${this.exFeedback.type === 'won' ? '🎉 🎄 🎁' : '💡 🤖'}
          </div>
          <div class="ex-feedback-body">
            <h4 class="ex-feedback-title">${this.exTxt(this.exFeedback.title)}</h4>
            ${this.exFeedback.detail ? `<p class="ex-feedback-detail">${this.exTxt(this.exFeedback.detail)}</p>` : ''}
            ${this.exFeedback.message ? `<p class="ex-feedback-detail">${this.exTxt(this.exFeedback.message)}</p>` : ''}

            ${this.exFeedback.type === 'won' ? `
              <div class="ex-feedback-actions">
                <button type="button" class="btn-ex-victory-next" onclick="window.algorithmsModule.goToNextExerciseChallenge()">
                  <span>🚀</span> <span>${this.exMapIndex < 2 ? this.exTxt('SIGUIENTE DESAFÍO') : (this.exGrade < 5 ? this.exTxt(`PASAR A ${this.exGrade + 1}.º GRADO`) : this.exTxt('VER TODOS LOS GRADOS'))} ➔</span>
                </button>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }

    renderExercisesWorkspace() {
      const map = this.getCurrentExMap();
      const gradeMeta = ALGORITMOS_EXERCISES_GRADES_META[this.exGrade] || ALGORITMOS_EXERCISES_GRADES_META[1];
      const gradeMaps = ALGORITMOS_BLOCK_EXERCISES[this.exGrade] || ALGORITMOS_BLOCK_EXERCISES[1];
      const doneSet = this.exCompletedByGrade[this.exGrade] || new Set();

      const totalInstructions = this.exBlocks.length;
      const isStepModeActive = (this.exExecMode === 'step' && this.exStepCursor < totalInstructions - 1);
      const isBusy = (this.exIsAnimatingStep || this.exExecMode === 'running');

      const movementKeys = ['down', 'up', 'right', 'left'];
      const actionKeys = Array.isArray(map.availableActions) ? map.availableActions : [];

      return `
        <section class="alg-section alg-exercises-workspace-section">
          <!-- BARRA SUPERIOR DE SELECCIÓN DE GRADO Y MAPA (1.º a 5.º Grado • 3 Desafíos por grado) -->
          <div class="ex-workspace-nav-bar">
            <div class="ex-nav-grades-group">
              <button type="button"
                class="btn-ex-hub-grid"
                onclick="window.algorithmsModule.showExercisesGradeSelect()"
                title="Ver todos los grados (1.º a 5.º)">
                <span>🎒</span> <span>${this.exTxt('Grados')}</span>
              </button>
              <div class="ex-grade-QuickPills" role="tablist" aria-label="Seleccionar grado">
                ${[1, 2, 3, 4, 5].map(g => `
                  <button type="button"
                    class="btn-ex-grade-pill ${this.exGrade === g ? 'active' : ''}"
                    onclick="window.algorithmsModule.selectExerciseGrade(${g}, 0)">
                    ${g}.º ${this.exTxt('Grado')}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="ex-nav-maps-group" role="tablist" aria-label="Desafíos del grado">
              ${gradeMaps.map((m, idx) => {
                const isMapDone = doneSet.has(m.id);
                const isCurrent = (this.exMapIndex === idx);
                return `
                  <button type="button"
                    data-map-idx="${idx}"
                    class="btn-ex-map-tab ${isCurrent ? 'active' : ''} ${isMapDone ? 'completed' : ''}"
                    onclick="window.algorithmsModule.selectExerciseMap(${idx})">
                    <span class="map-tab-icon">${isMapDone ? '✅' : m.goalIcon}</span>
                    <span class="map-tab-label">${this.exTxt(`Desafío ${idx + 1}`)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- ========================================================== -->
          <!-- SECTOR A: ENUNCIADO DEL DESAFÍO (Parte Superior)           -->
          <!-- ========================================================== -->
          <div class="ex-sector-prompt alg-card">
            <div class="ex-prompt-bity-box">
              <div class="ex-prompt-bity-svg" id="ex-prompt-bity-svg-mount">
                ${getBitySvg(this.exExecMode === 'won' ? 'celebrating' : (this.exExecMode === 'error' ? 'alert' : 'happy'))}
              </div>
            </div>

            <div class="ex-prompt-text-box">
              <div class="ex-prompt-badges-row" id="ex-prompt-badges-row">
                <span class="ex-badge-grade">${this.exTxt(gradeMeta.badge)} • ${this.exTxt(gradeMeta.levelTag)}</span>
                <span class="ex-badge-challenge">🎄 ${this.exTxt(map.title)}</span>
                ${doneSet.has(map.id) ? `<span class="ex-badge-solved">✅ ${this.exTxt('¡DESAFÍO SUPERADO!')}</span>` : ''}
              </div>
              <p class="ex-prompt-statement">${this.exTxt(map.prompt)}</p>
            </div>

            <div class="ex-prompt-goal-card">
              <div class="ex-goal-icon-preview">${map.goalIcon}</div>
              <div class="ex-goal-meta">
                <span class="ex-goal-kicker">${this.exTxt('OBJETIVO')}</span>
                <strong class="ex-goal-name">${this.exTxt(map.goalLabel || map.goalName || '')}</strong>
                <div class="ex-goal-status-tags-wrap" id="ex-prompt-goal-status-mount">
                  ${this.renderExPromptGoalStatusInner(map)}
                </div>
              </div>
            </div>
          </div>

          <!-- ========================================================== -->
          <!-- CONTENEDOR PRINCIPAL DE DOS COLUMNAS: SECTOR B Y SECTOR C  -->
          <!-- ========================================================== -->
          <div class="ex-main-two-sectors">

            <!-- ======================================================== -->
            <!-- SECTOR B: SECTOR DE CÓDIGO: BLOQUES DE INSTRUCCIONES     -->
            <!-- ======================================================== -->
            <div class="ex-sector-code alg-card">
              <div class="ex-sector-header">
                <span class="ex-sector-tag">🧩 ${this.exTxt('SECTOR DE CÓDIGO: BLOQUES DE INSTRUCCIONES')}</span>
                <span class="ex-sector-subhint">${this.exTxt('Arrastrá o hacé clic en un bloque para agregarlo a tu algoritmo')}</span>
              </div>

              <div class="ex-code-panels-split">
                <!-- SUB-PANEL 1: PALETA DE BLOQUES (MOVIMIENTOS Y ACCIONES) -->
                <div class="ex-palette-column">
                  <h4 class="ex-column-title">📦 ${this.exTxt('BLOQUES DISPONIBLES')}</h4>

                  <!-- 1. Bloque de Inicio: AL EMPEZAR A EJECUTAR (Encabezado único, no duplicable) -->
                  <div class="ex-palette-start-info" title="${this.exTxt('El bloque AL EMPEZAR A EJECUTAR ya está colocado al inicio de tu algoritmo y no se puede duplicar.')}">
                    <div class="ex-block-piece ex-block-start-header-preview">
                      <span class="ex-block-start-icon">🚩</span>
                      <span class="ex-block-start-text">AL EMPEZAR A EJECUTAR</span>
                    </div>
                    <span class="ex-start-unique-note">✓ ${this.exTxt('Encabezado fijo al comienzo del algoritmo')}</span>
                  </div>

                  <!-- 2 a 5. Los 4 Bloques de Movimiento con Flechas Visibles (↓, ↑, →, ←) -->
                  <div class="ex-palette-group-label">🧭 ${this.exTxt('MOVIMIENTOS')}</div>
                  <div class="ex-palette-movements-list">
                    ${movementKeys.map(dir => {
                      const def = ALGORITMOS_BLOCK_DEFS[dir];
                      return `
                        <button type="button"
                          class="ex-palette-block-btn ex-block-dir-${dir}"
                          data-block-dir="${dir}"
                          draggable="${!isBusy}"
                          ${isBusy ? 'disabled' : ''}
                          ondragstart="window.algorithmsModule.handleExPaletteDragStart(event, '${dir}')"
                          ondragend="window.algorithmsModule.handleExDragEnd()"
                          onclick="window.algorithmsModule.addExBlock('${dir}')"
                          title="${this.exTxt(`Agregar bloque ${def.label} (${def.arrow})`)}">
                          <span class="ex-block-arrow-badge" aria-hidden="true">${def.arrow}</span>
                          <span class="ex-block-label-text">${def.label}</span>
                          <span class="ex-block-add-plus">＋</span>
                        </button>
                      `;
                    }).join('')}
                  </div>

                  <!-- 6. Bloques de Acción específicos del desafío (cuando la misión lo requiere) -->
                  ${actionKeys.length > 0 ? `
                    <div class="ex-palette-group-label ex-palette-actions-label">⭐ ${this.exTxt('ACCIONES DE LA MISIÓN')}</div>
                    <div class="ex-palette-actions-list">
                      ${actionKeys.map(actKey => {
                        const def = ALGORITMOS_BLOCK_DEFS[actKey];
                        if (!def) return '';
                        return `
                          <button type="button"
                            class="ex-palette-block-btn ex-block-action ex-block-action-${actKey}"
                            data-block-dir="${actKey}"
                            draggable="${!isBusy}"
                            ${isBusy ? 'disabled' : ''}
                            ondragstart="window.algorithmsModule.handleExPaletteDragStart(event, '${actKey}')"
                            ondragend="window.algorithmsModule.handleExDragEnd()"
                            onclick="window.algorithmsModule.addExBlock('${actKey}')"
                            title="${this.exTxt(`Agregar bloque de acción ${def.label} (${def.arrow})`)}">
                            <span class="ex-block-arrow-badge ex-action-icon-badge" aria-hidden="true">${def.arrow}</span>
                            <span class="ex-block-label-text">${def.label}</span>
                            <span class="ex-block-add-plus">＋</span>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  ` : ''}

                  <div class="ex-palette-helper-card">
                    <span>💡</span>
                    <p>${this.exTxt(
                      actionKeys.length > 0
                        ? 'Usá los bloques de movimiento para llegar al objetivo y luego agregá el bloque de acción para completar la misión.'
                        : 'En este desafío tu misión es llegar al destino usando los bloques de movimiento.'
                    )}</p>
                  </div>
                </div>

                <!-- SUB-PANEL 2: ÁREA DE CÓDIGO (ALGORITMO ORDENADO VERTICALMENTE) -->
                <div class="ex-program-column">
                  <div class="ex-program-header-row">
                    <h4 class="ex-column-title">📜 ${this.exTxt('TU ALGORITMO')}</h4>
                    <span class="ex-program-count-badge" id="ex-program-count-badge">${totalInstructions} ${this.exTxt(totalInstructions === 1 ? 'instrucción' : 'instrucciones')}</span>
                  </div>

                  <div class="ex-program-canvas"
                    id="ex-program-canvas"
                    ondragover="window.algorithmsModule.handleExDragOver(event, this)"
                    ondragleave="window.algorithmsModule.handleExDragLeave(event, this)"
                    ondrop="window.algorithmsModule.handleExDropOnSlot(event, ${totalInstructions})">

                    <!-- BLOQUE 1 (ENCABEZADO FIJO): AL EMPEZAR A EJECUTAR -->
                    <div class="ex-header-cap-block" data-block-type="start">
                      <div class="ex-cap-top-bar"></div>
                      <div class="ex-cap-content">
                        <span class="ex-cap-flag">🚩</span>
                        <span class="ex-cap-title">AL EMPEZAR A EJECUTAR</span>
                      </div>
                      <div class="ex-cap-notch"></div>
                    </div>

                    <!-- LISTA VERTICAL DE INSTRUCCIONES ENCASTRADAS -->
                    <div class="ex-vertical-blocks-stack" id="ex-program-stack-mount">
                      ${this.renderExProgramStackInner()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ======================================================== -->
            <!-- SECTOR C: SECTOR DEL MAPA Y BOTONES DE EJECUCIÓN         -->
            <!-- ======================================================== -->
            <div class="ex-sector-map alg-card">
              <div class="ex-sector-header">
                <span class="ex-sector-tag">🗺️ ${this.exTxt('SECTOR DEL MAPA NAVIDEÑO')}</span>
                <span class="ex-map-dimensions-badge">${map.cols} × ${map.rows} ${this.exTxt('casillas')}</span>
              </div>

              <!-- TABLERO DEL MAPA -->
              <div class="ex-map-board-frame">
                <div class="ex-grid-board" id="ex-grid-board-mount" style="--ex-cols: ${map.cols}; --ex-rows: ${map.rows};">
                  ${this.renderExMapBoard(map)}
                </div>
              </div>

              <!-- LEYENDA DEL MAPA -->
              <div class="ex-map-legend">
                <span class="ex-legend-item">🤖 ${this.exTxt('Bity')}</span>
                <span class="ex-legend-item">🚩 ${this.exTxt('Partida')}</span>
                <span class="ex-legend-item">${map.goalIcon} ${this.exTxt('Objetivo')}</span>
                ${map.collectible ? `<span class="ex-legend-item">${map.collectible.icon} ${this.exTxt('En camino')}</span>` : ''}
                <span class="ex-legend-item">🌲⛄ ${this.exTxt('Obstáculos')}</span>
              </div>

              <!-- PANEL DE ESTADO DE EJECUCIÓN PASO A PASO (Ejecutadas y Pendientes) -->
              <div class="ex-execution-status-bar ${this.exExecMode !== 'idle' ? 'status-active' : ''}" id="ex-status-bar-mount">
                ${this.renderExStatusInner()}
              </div>

              <!-- BOTONES PRINCIPALES DE EJECUCIÓN Y CONTROL -->
              <div class="ex-controls-area">
                <div class="ex-primary-exec-buttons">
                  <button type="button"
                    id="btn-ex-run-all"
                    class="btn-ex-exec btn-ex-run-all"
                    ${isBusy ? 'disabled' : ''}
                    onclick="window.algorithmsModule.runExAll()">
                    <span class="btn-ex-icon">▶️</span>
                    <span class="btn-ex-text">EJECUTAR</span>
                  </button>

                  <button type="button"
                    id="btn-ex-run-step"
                    class="btn-ex-exec btn-ex-run-step ${isStepModeActive ? 'step-mode-active' : ''}"
                    ${isBusy ? 'disabled' : ''}
                    onclick="window.algorithmsModule.runExStepByStep()">
                    <span class="btn-ex-icon">👣</span>
                    <span class="btn-ex-text">EJECUTAR PASO A PASO</span>
                  </button>
                </div>

                <div class="ex-secondary-exec-buttons">
                  <button type="button"
                    id="btn-ex-reset-pos"
                    class="btn-ex-secondary btn-ex-reset"
                    onclick="window.algorithmsModule.resetExPosition()">
                    <span>🔄</span> <span>REINICIAR</span>
                  </button>

                  <button type="button"
                    id="btn-ex-clear-code"
                    class="btn-ex-secondary btn-ex-clear"
                    onclick="window.algorithmsModule.clearExCode()">
                    <span>🗑️</span> <span>BORRAR CÓDIGO</span>
                  </button>
                </div>
              </div>

              <!-- RETROALIMENTACIÓN / VALIDACIÓN DEL RESULTADO -->
              <div id="ex-feedback-mount">
                ${this.renderExFeedbackInner()}
              </div>
            </div>

          </div>
        </section>
      `;
    }

    renderExMapBoard(map) {
      const obstacleIcons = ['🌲', '⛄', '🎄', '📦', '🧊'];
      let html = '';

      const isGoalPickedUp = (
        this.exCompletedGoalActions.includes('grab_gift') && !this.exCompletedGoalActions.includes('open_gift')
      ) || this.exCompletedGoalActions.includes('grab_star');

      let currentGoalIcon = map.goalIcon;
      if (this.exCompletedGoalActions.includes('open_gift')) {
        currentGoalIcon = '🎊';
      } else if (this.exCompletedGoalActions.includes('buy_gift')) {
        currentGoalIcon = '🛍️';
      } else if (this.exCompletedGoalActions.includes('deliver_gift')) {
        currentGoalIcon = '🏠🎁';
      } else if (isGoalPickedUp) {
        currentGoalIcon = '✨';
      }

      for (let r = 0; r < map.rows; r++) {
        for (let c = 0; c < map.cols; c++) {
          const isObstacle = (map.grid[r] && map.grid[r][c] === 1);
          const isStart = (map.start.x === c && map.start.y === r);
          const isGoal = (map.goal.x === c && map.goal.y === r);
          const isBityHere = (this.exBityPos.x === c && this.exBityPos.y === r);
          const hasCollectible = (map.collectible && map.collectible.x === c && map.collectible.y === r);

          let cellClasses = 'ex-grid-cell';
          cellClasses += isObstacle ? ' ex-cell-obstacle' : ' ex-cell-path';
          if (isStart) cellClasses += ' ex-cell-start';
          if (isGoal) cellClasses += ' ex-cell-goal';
          if (hasCollectible) cellClasses += ' ex-cell-collectible';
          if (isBityHere) cellClasses += ' ex-cell-has-bity';

          const obsIcon = obstacleIcons[(r * 7 + c * 3) % obstacleIcons.length];

          html += `
            <div class="${cellClasses}" data-x="${c}" data-y="${r}">
              ${isStart ? `<span class="ex-cell-start-badge" title="${this.exTxt('Punto de partida')}">🚩</span>` : ''}
              ${isObstacle ? `<span class="ex-cell-obstacle-icon" aria-hidden="true">${obsIcon}</span>` : ''}
              ${hasCollectible && !this.exCollectiblePicked ? `
                <span class="ex-cell-collectible-icon item-pulse" title="${this.exTxt(map.collectible.name)}">${map.collectible.icon}</span>
              ` : ''}
              ${hasCollectible && this.exCollectiblePicked ? `
                <span class="ex-cell-collectible-picked" title="${this.exTxt('¡Agarrado por Bity!')}">✨</span>
              ` : ''}
              ${isGoal ? `
                <span class="ex-cell-goal-icon ${isBityHere && this.exExecMode === 'won' ? 'goal-reached-bounce' : 'item-pulse'}" title="${this.exTxt(map.goalLabel || map.goalName || '')}">${currentGoalIcon}</span>
              ` : ''}
              ${isBityHere ? `
                <div class="ex-bity-sprite facing-${this.exBityFacing} ${this.exExecMode === 'won' ? 'bity-spin-celebration' : ''}">
                  ${this.renderExBitySpriteInner(this.exExecMode === 'won' ? 'celebrating' : (this.exExecMode === 'error' ? 'alert' : 'happy'))}
                </div>
              ` : ''}
            </div>
          `;
        }
      }

      return html;
    }

    exitModule() {
      this.stopExExecution();
      this.playSound('click');
      this.saveProgress();
      this.saveExercisesProgress();
      if (typeof window !== 'undefined') {
        if (window.MagicApp && typeof window.MagicApp.navigate === 'function') {
          window.MagicApp.navigate('coding');
        } else if (window.codingManager && typeof window.codingManager.renderSyllabus === 'function') {
          window.codingManager.renderSyllabus();
        }
      }
    }
  }

  // Exportar instancia global
  const algorithmsModuleInstance = new AlgorithmsModule();
  algorithmsModuleInstance.EVERYDAY_ACTIVITIES = EVERYDAY_ACTIVITIES;
  algorithmsModuleInstance.ALL_MAZES = ALL_MAZES;
  algorithmsModuleInstance.ALGORITHM_QUESTIONS = ALGORITHM_QUESTIONS;
  algorithmsModuleInstance.ALGORITHM_SVGS = ALGORITHM_SVGS;
  algorithmsModuleInstance.ALGORITMOS_BLOCK_DEFS = ALGORITMOS_BLOCK_DEFS;
  algorithmsModuleInstance.ALGORITMOS_EXERCISES_GRADES_META = ALGORITMOS_EXERCISES_GRADES_META;
  algorithmsModuleInstance.ALGORITMOS_BLOCK_EXERCISES = ALGORITMOS_BLOCK_EXERCISES;
  global.algorithmsModule = algorithmsModuleInstance;

})(typeof window !== 'undefined' ? window : global);

