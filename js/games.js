/**
 * Catálogo escalable de juegos de Koala Studios.
 * Para añadir un juego nuevo, agrega un objeto al array STUDIO_GAMES.
 */
(function () {
  const PLAY_STORE_DEVELOPER_URL =
    'https://play.google.com/store/apps/dev?id=8002537762667477128';

  const STUDIO_GAMES = [
    {
      id: 'vialix',
      status: 'released',
      version: 'V2.0',
      platform: 'Android · Google Play',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.koalastudios.colorsort',
      privacyUrl: './vialix-privacy.html',
      appAdsUrl: './app-ads.txt',
      icon: './assets/vialix/icon-512.png',
      banner: './assets/vialix/feature-graphic-1024x500.png',
      accentColors: ['#ff4d6d', '#ffbe0b', '#2ec4b6', '#00bbf9', '#8f6bff'],
      screenshots: [
        {
          src: './assets/vialix/screenshot-1-gameplay-1080x1920.png',
          alt: {
            es: 'Vialix — Ordena los colores sin prisas ni internet',
            en: 'Vialix — Sort colors offline at your own pace',
          },
          caption: {
            es: 'Gameplay relajante sin temporizadores',
            en: 'Relaxing timer-free gameplay',
          },
        },
        {
          src: './assets/vialix/screenshot-5-misiones-1080x1920.png',
          alt: {
            es: 'Vialix — Calendario Mensual y Reto Diario con Coronas',
            en: 'Vialix — Monthly Calendar & Daily Challenge Crowns',
          },
          caption: {
            es: 'Calendario Mensual y Coronas',
            en: 'Monthly Calendar & Crowns',
          },
        },
        {
          src: './assets/vialix/screenshot-2-menu-1080x1920.png',
          alt: {
            es: 'Vialix — Menú principal, Racha de Fuego y Cofre de Estrellas',
            en: 'Vialix — Home menu, Fire Streak & Star Chest',
          },
          caption: {
            es: 'Cofres evolutivos y Racha de Fuego',
            en: 'Evolving Chests & Fire Streak',
          },
        },
        {
          src: './assets/vialix/screenshot-4-estilos-1080x1920.png',
          alt: {
            es: 'Vialix — 8 temas visuales desbloqueables',
            en: 'Vialix — 8 unlockable visual themes',
          },
          caption: {
            es: '8 temas y modos especiales',
            en: '8 visual themes & special modes',
          },
        },
        {
          src: './assets/vialix/screenshot-3-tienda-1080x1920.png',
          alt: {
            es: 'Vialix — Tienda de frascos y Escudos de Racha',
            en: 'Vialix — Flask skins & Streak Shields shop',
          },
          caption: {
            es: 'Frascos únicos y potenciadores',
            en: 'Unique flasks & boosters',
          },
        },
      ],
      title: {
        es: 'Vialix: Puzzle Agua y Colores',
        en: 'Vialix: Water Sort Puzzle',
      },
      tagline: {
        es: 'Ordena líquidos de colores sin estrés ni conexión',
        en: 'Sort colored liquids offline with zero stress',
      },
      summary: {
        es: 'Clasifica líquidos vibrantes en frascos de vidrio a tu ritmo. Supera más de 100 niveles progresivos, domina retos diarios y desbloquea frascos y temas exclusivos.',
        en: 'Sort vibrant liquids into glass flasks at your own pace. Clear 100+ progressive levels, master daily challenges, and unlock exclusive flasks and themes.',
      },
      tags: {
        es: ['Puzzle', 'Sin internet', 'Reto Diario', 'Gratis'],
        en: ['Puzzle', 'Offline', 'Daily Challenge', 'Free'],
      },
      features: {
        es: [
          '100+ niveles progresivos y modo infinito con dificultades Misterio (?) y Congelado.',
          'Calendario Mensual, Reto Diario (Mié ?, Vie ❄, Dom x2) y premios por hitos.',
          'Racha de Fuego hasta x30 con Escudos de Racha y Cofres de Estrellas evolutivos.',
          '6 diseños de frascos y 8 temas visuales desbloqueables jugando + modo daltonismo.',
        ],
        en: [
          '100+ progressive levels & endless mode with Mystery (?) and Frozen modifiers.',
          'Monthly Calendar, Daily Challenges (Wed ?, Fri ❄, Sun x2) & milestone rewards.',
          'Fire Streak up to x30 with Streak Shields & evolving Bronze-to-Royal Star Chests.',
          '6 flask designs & 8 visual themes unlockable by playing + full colorblind mode.',
        ],
      },
    },
    {
      id: 'project-nova',
      status: 'coming-soon',
      version: '2027',
      platform: 'Android',
      playStoreUrl: null,
      privacyUrl: null,
      icon: null,
      banner: null,
      teaserVariant: 'blocks',
      accentColors: ['#00bbf9', '#8f6bff', '#2ec4b6'],
      screenshots: [],
      title: {
        es: 'Proyecto #02 · Lógica Neon',
        en: 'Project #02 · Neon Logic',
      },
      tagline: {
        es: 'Nuevo puzzle minimalista en desarrollo',
        en: 'New minimalist puzzle in development',
      },
      summary: {
        es: 'Experimento de lógica espacial por turnos con estética luminosa, partidas rápidas de 2 minutos y progresión limpia sin presiones.',
        en: 'Turn-based spatial logic experiment featuring luminous visuals, quick 2-minute sessions, and pressure-free progression.',
      },
      tags: {
        es: ['Lógica', 'En desarrollo', 'Sin prisas'],
        en: ['Logic', 'In Progress', 'Relaxing'],
      },
      features: {
        es: [
          'Mecánica táctica de cuadrícula con reacciones en cadena.',
          'Estética cuidada y jugable 100 % sin conexión.',
        ],
        en: [
          'Tactical grid mechanics with satisfying chain reactions.',
          'Polished visuals and 100% offline play.',
        ],
      },
    },
    {
      id: 'project-arcade',
      status: 'coming-soon',
      version: { es: 'Concepto', en: 'Concept' },
      platform: 'Android',
      playStoreUrl: null,
      privacyUrl: null,
      icon: null,
      banner: null,
      teaserVariant: 'orbit',
      accentColors: ['#ff4d6d', '#ffbe0b', '#fb5607'],
      screenshots: [],
      title: {
        es: 'Proyecto #03 · Ritmo Zen',
        en: 'Project #03 · Zen Orbit',
      },
      tagline: {
        es: 'Desafíos diarios relajantes de precisión',
        en: 'Relaxing daily precision challenges',
      },
      summary: {
        es: 'Un título ligero enfocado en partidas breves, audio reactivo y colección de estilos visuales diseñados para desconectar.',
        en: 'A lightweight title focused on short sessions, reactive audio, and collectible visual themes built to help you unwind.',
      },
      tags: {
        es: ['Casual', 'En desarrollo', 'Audio Zen'],
        en: ['Casual', 'In Progress', 'Zen Audio'],
      },
      features: {
        es: [
          'Controles de un solo toque adaptados a una mano.',
          'Colección de tableros y paletas desbloqueables.',
        ],
        en: [
          'One-handed single-tap controls.',
          'Collectible boards and unlockable palettes.',
        ],
      },
    },
  ];

  window.KOALA_GAMES = {
    PLAY_STORE_DEVELOPER_URL,
    STUDIO_GAMES,
  };
})();
