(function () {
  const TRANSLATIONS = {
    es: {
      nav_games: 'Juegos',
      nav_gallery: 'Vialix V2',
      nav_studio: 'Estudio',
      nav_privacy: 'Privacidad',
      hero_badge: 'ESTUDIO INDIE ANDROID · PUZZLES RELAJANTES',
      hero_title_1: 'Juegos pequeños,',
      hero_title_2: 'detalles infinitos.',
      hero_desc:
        'En Koala Studios diseñamos juegos de lógica y puzzles para móvil sin temporizadores ni estrés: estética luminosa, partidas sin internet y progresión pensada para disfrutar cada movimiento.',
      hero_cta_play: 'Descargar Vialix en Google Play',
      hero_cta_catalog: 'Explorar juegos',
      stat_levels_val: '100+',
      stat_levels_lbl: 'Niveles + infinito',
      stat_offline_val: '100%',
      stat_offline_lbl: 'Jugable sin internet',
      stat_lang_val: 'ES / EN',
      stat_lang_lbl: 'Doble idioma',
      spotlight_pill: 'NUEVA VERSIÓN V2.0',
      spotlight_sub: 'Puzzle de agua y colores · Gratis en Android',
      spotlight_open_gallery: 'Ver capturas V2',
      catalog_kicker: 'CATÁLOGO DE JUEGOS',
      catalog_title: 'Nuestros proyectos',
      catalog_sub:
        'Títulos propios creados con mimo. Empezamos con Vialix y seguimos preparando nuevas experiencias para Android.',
      filter_all: 'Todos',
      filter_released: 'Disponibles',
      filter_soon: 'Próximamente',
      badge_released: 'Disponible',
      badge_soon: 'Próximamente',
      btn_play_store: 'Google Play',
      btn_details: 'Ver detalles',
      btn_notify: 'En desarrollo',
      btn_privacy: 'Política de privacidad',
      btn_app_ads: 'Fichero de anuncios (app-ads.txt)',
      gallery_kicker: 'ESCAPARATE VIALIX V2',
      gallery_title: 'Así luce la nueva versión',
      gallery_sub:
        'Toca cualquier captura para ampliarla. Incluye Racha de Fuego, Cofres evolutivos, Calendario Mensual y 8 temas visuales.',
      studio_kicker: 'NUESTRA FILOSOFÍA',
      studio_title: 'Hecho por Koala Studios',
      studio_sub: 'Tres pilares que guían cada juego que publicamos en Google Play.',
      pillar_1_t: 'Sin estrés ni relojes',
      pillar_1_d:
        'Diseñamos para desconectar. Sin cuentas atrás agresivas ni bloqueos injustos: piensa a tu ritmo y relájate.',
      pillar_2_t: 'Progresión que recompensa',
      pillar_2_d:
        'Todos los frascos y temas exclusivos de Vialix se pueden desbloquear jugando con rachas, estrellas o coronas diarias.',
      pillar_3_t: 'Accesible y sin conexión',
      pillar_3_d:
        'Modo daltonismo integrado, traducciones ES/EN y partidas fluidas estés donde estés, incluso en modo avión.',
      footer_tagline: 'Juegos móviles relajantes hechos con cariño para Android.',
      footer_links_title: 'Recursos',
      footer_legal_title: 'Legal y Soporte',
      footer_app_ads: 'Verificador app-ads.txt',
      footer_vialix_privacy: 'Privacidad de Vialix',
      footer_rights: '© 2026 Koala Studios · Todos los derechos reservados',
      modal_features_title: 'Qué incluye',
      modal_close: 'Cerrar',
      modal_gallery_title: 'Capturas',
      privacy_back: 'Volver al estudio',
      privacy_kicker: 'DOCUMENTACIÓN LEGAL',
      privacy_studio_title: 'Política de Privacidad — Koala Studios',
      privacy_studio_updated: 'Última actualización: 3 de diciembre de 2026 · Koala Studios',
      privacy_vialix_title: 'Política de Privacidad — Vialix',
      privacy_vialix_updated: 'Última actualización: 19 de noviembre de 2026 · Desarrollador: Koala Studios',
    },
    en: {
      nav_games: 'Games',
      nav_gallery: 'Vialix V2',
      nav_studio: 'Studio',
      nav_privacy: 'Privacy',
      hero_badge: 'INDIE ANDROID STUDIO · RELAXING PUZZLES',
      hero_title_1: 'Small games,',
      hero_title_2: 'crafted in detail.',
      hero_desc:
        'At Koala Studios we craft mobile logic and puzzle games with zero timers and zero pressure: vibrant visuals, offline play, and progression that rewards every move.',
      hero_cta_play: 'Get Vialix on Google Play',
      hero_cta_catalog: 'Explore games',
      stat_levels_val: '100+',
      stat_levels_lbl: 'Levels + endless',
      stat_offline_val: '100%',
      stat_offline_lbl: 'Playable offline',
      stat_lang_val: 'ES / EN',
      stat_lang_lbl: 'Dual language',
      spotlight_pill: 'NEW V2.0 RELEASE',
      spotlight_sub: 'Color water sort puzzle · Free on Android',
      spotlight_open_gallery: 'View V2 screenshots',
      catalog_kicker: 'GAME CATALOG',
      catalog_title: 'Our projects',
      catalog_sub:
        'Original mobile titles crafted with care. Launching with Vialix while new Android experiences take shape.',
      filter_all: 'All',
      filter_released: 'Released',
      filter_soon: 'Coming Soon',
      badge_released: 'Available',
      badge_soon: 'Coming Soon',
      btn_play_store: 'Google Play',
      btn_details: 'View details',
      btn_notify: 'In development',
      btn_privacy: 'Privacy Policy',
      btn_app_ads: 'Ads file (app-ads.txt)',
      gallery_kicker: 'VIALIX V2 SHOWCASE',
      gallery_title: 'Inside the latest update',
      gallery_sub:
        'Click any poster to zoom in. Packed with Fire Streaks, evolving Star Chests, Monthly Calendar, and 8 visual themes.',
      studio_kicker: 'OUR PHILOSOPHY',
      studio_title: 'Crafted by Koala Studios',
      studio_sub: 'Three core principles guiding every game we ship to Google Play.',
      pillar_1_t: 'Zero stress, no timers',
      pillar_1_d:
        'Built to help you unwind. No aggressive countdowns or unfair paywalls — solve at your own pace.',
      pillar_2_t: 'Rewarding progression',
      pillar_2_d:
        'Every exclusive flask skin and theme in Vialix can be unlocked purely by playing streaks, stars, or daily crowns.',
      pillar_3_t: 'Accessible & offline',
      pillar_3_d:
        'Built-in colorblind symbols, full ES/EN localization, and smooth offline sessions anywhere.',
      footer_tagline: 'Relaxing mobile puzzle games crafted for Android.',
      footer_links_title: 'Explore',
      footer_legal_title: 'Legal & Support',
      footer_app_ads: 'app-ads.txt verifier',
      footer_vialix_privacy: 'Vialix Privacy Policy',
      footer_rights: '© 2026 Koala Studios · All rights reserved',
      modal_features_title: 'Highlights',
      modal_close: 'Close',
      modal_gallery_title: 'Screenshots',
      privacy_back: 'Back to studio',
      privacy_kicker: 'LEGAL DOCUMENTATION',
      privacy_studio_title: 'Privacy Policy — Koala Studios',
      privacy_studio_updated: 'Last updated: December 3, 2026 · Koala Studios',
      privacy_vialix_title: 'Privacy Policy — Vialix',
      privacy_vialix_updated: 'Last updated: November 19, 2026 · Developer: Koala Studios',
    },
  };

  const LANG_KEY = 'koala-studio-lang';

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch {}
    return 'es';
  }

  function persistLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
  }

  window.KOALA_I18N = {
    TRANSLATIONS,
    getInitialLang,
    persistLang,
  };
})();
