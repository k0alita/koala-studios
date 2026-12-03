(function () {
  const { STUDIO_GAMES } = window.KOALA_GAMES || { STUDIO_GAMES: [] };
  const { TRANSLATIONS, getInitialLang, persistLang } = window.KOALA_I18N || {
    TRANSLATIONS: { es: {}, en: {} },
    getInitialLang: () => 'es',
    persistLang: () => {},
  };

  let currentLang = getInitialLang();
  let currentFilter = 'all';
  let activeLightboxIndex = 0;

  const mainGame = STUDIO_GAMES.find(g => g.id === 'vialix') || STUDIO_GAMES[0];
  const gallerySlides = mainGame?.screenshots || [];

  function t(key) {
    return TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS.es[key] || key;
  }

  function localized(field) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[currentLang] || field.es || field.en || '';
  }

  function escapeHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTeaserThumb(game) {
    const colors = game.accentColors || ['#8f6bff', '#ffd43b', '#2ec4b6'];
    if (game.teaserVariant === 'orbit') {
      return `<div class="teaser-art orbit">
        <span class="teaser-ring" style="border-color:${colors[0]}"></span>
        <span class="teaser-ring inner" style="border-color:${colors[1]}"></span>
        <span class="teaser-dot" style="background:${colors[2]}"></span>
      </div>`;
    }
    return `<div class="teaser-art blocks">
      <span style="background:${colors[0]}"></span>
      <span style="background:${colors[1]}"></span>
      <span style="background:${colors[2]}"></span>
    </div>`;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-lang-block]').forEach(el => {
      el.classList.toggle('hidden', el.dataset.langBlock !== currentLang);
    });
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = currentLang === 'es' ? 'ES · EN' : 'EN · ES';
      langBtn.setAttribute(
        'aria-label',
        currentLang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'
      );
    }
  }

  function renderCatalog() {
    const grid = document.getElementById('games-grid');
    if (!grid) return;

    const filtered = STUDIO_GAMES.filter(game => {
      if (currentFilter === 'all') return true;
      return game.status === currentFilter;
    });

    grid.innerHTML = filtered
      .map(game => {
        const isReleased = game.status === 'released';
        const badgeCls = isReleased ? 'status-badge live' : 'status-badge soon';
        const badgeText = isReleased ? t('badge_released') : t('badge_soon');
        const tags = (localized(game.tags) || [])
          .map(tag => `<span class="game-tag">${escapeHtml(tag)}</span>`)
          .join('');
        const versionText = localized(game.version);

        const mediaHtml = game.banner
          ? `<div class="game-card-media">
               <img src="${game.banner}" alt="${escapeHtml(localized(game.title))}" loading="lazy" />
               <span class="${badgeCls}">${badgeText}</span>
               ${versionText ? `<span class="version-chip">${escapeHtml(versionText)}</span>` : ''}
             </div>`
          : `<div class="game-card-media teaser">
               ${renderTeaserThumb(game)}
               <span class="${badgeCls}">${badgeText}</span>
               ${versionText ? `<span class="version-chip muted">${escapeHtml(versionText)}</span>` : ''}
             </div>`;

        const iconHtml = game.icon
          ? `<img class="game-mini-icon" src="${game.icon}" alt="" />`
          : `<div class="game-mini-icon placeholder" aria-hidden="true"><span>#</span></div>`;

        const primaryBtn =
          isReleased && game.playStoreUrl
            ? `<a class="btn gold sm" href="${game.playStoreUrl}" target="_blank" rel="noopener noreferrer">${t('btn_play_store')}</a>`
            : `<button class="btn secondary sm" type="button" disabled>${t('btn_notify')}</button>`;

        return `<article class="game-card ${isReleased ? 'is-live' : 'is-soon'}">
          ${mediaHtml}
          <div class="game-card-body">
            <div class="game-card-head">
              ${iconHtml}
              <div>
                <h3>${escapeHtml(localized(game.title))}</h3>
                <p class="game-tagline">${escapeHtml(localized(game.tagline))}</p>
              </div>
            </div>
            <p class="game-summary">${escapeHtml(localized(game.summary))}</p>
            <div class="game-tags">${tags}</div>
            <div class="game-card-actions">
              ${primaryBtn}
              <button class="btn violet sm" type="button" data-open-game="${game.id}">${t('btn_details')}</button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderGallery() {
    const track = document.getElementById('gallery-track');
    if (!track) return;

    track.innerHTML = gallerySlides
      .map(
        (shot, idx) => `<button type="button" class="shot-card" data-open-shot="${idx}" aria-label="${escapeHtml(localized(shot.alt))}">
          <img src="${shot.src}" alt="${escapeHtml(localized(shot.alt))}" loading="lazy" />
          <span class="shot-caption">${escapeHtml(localized(shot.caption))}</span>
        </button>`
      )
      .join('');
  }

  function openGameModal(gameId) {
    const modal = document.getElementById('game-modal');
    const body = document.getElementById('game-modal-body');
    if (!modal || !body) return;

    const game = STUDIO_GAMES.find(g => g.id === gameId);
    if (!game) return;

    const isReleased = game.status === 'released';
    const versionText = localized(game.version);
    const feats = (localized(game.features) || [])
      .map(item => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const shotsHtml = game.screenshots?.length
      ? `<div class="modal-section-label">${t('modal_gallery_title')}</div>
         <div class="modal-shots-row">
           ${game.screenshots
             .map(
               (shot, idx) => `<button type="button" class="modal-shot-thumb" data-open-shot="${idx}">
                 <img src="${shot.src}" alt="${escapeHtml(localized(shot.alt))}" loading="lazy" />
               </button>`
             )
             .join('')}
         </div>`
      : '';

    const storeCta =
      isReleased && game.playStoreUrl
        ? `<a class="btn gold" href="${game.playStoreUrl}" target="_blank" rel="noopener noreferrer">${t('hero_cta_play')}</a>`
        : '';

    const privacyCta = game.privacyUrl
      ? `<a class="btn secondary" href="${game.privacyUrl}">${t('btn_privacy')}</a>`
      : '';

    const appAdsLink = game.appAdsUrl
      ? `<a class="modal-ads-link" href="${game.appAdsUrl}" target="_blank" rel="noopener noreferrer">${t('btn_app_ads')}</a>`
      : '';

    body.innerHTML = `
      <div class="modal-game-header">
        ${
          game.icon
            ? `<img class="modal-game-icon" src="${game.icon}" alt="" />`
            : `<div class="modal-game-icon placeholder">#</div>`
        }
        <div>
          <span class="status-badge ${isReleased ? 'live' : 'soon'}">${isReleased ? t('badge_released') : t('badge_soon')}</span>
          <h2>${escapeHtml(localized(game.title))}</h2>
          <p class="modal-game-meta">${escapeHtml(game.platform)}${versionText ? ` · ${escapeHtml(versionText)}` : ''}</p>
        </div>
      </div>
      <p class="modal-game-desc">${escapeHtml(localized(game.summary))}</p>
      <div class="modal-section-label">${t('modal_features_title')}</div>
      <ul class="modal-features">${feats}</ul>
      ${shotsHtml}
      <div class="modal-footer-actions">
        ${storeCta}
        ${privacyCta}
        <button type="button" class="btn secondary" data-close-modal>${t('modal_close')}</button>
      </div>
      ${appAdsLink}
    `;

    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function closeGameModal() {
    const modal = document.getElementById('game-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    if (document.getElementById('lightbox')?.classList.contains('hidden')) {
      document.body.classList.remove('modal-open');
    }
  }

  function renderLightboxSlide() {
    const img = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');
    const counter = document.getElementById('lightbox-counter');
    const shot = gallerySlides[activeLightboxIndex];
    if (!img || !shot) return;

    img.src = shot.src;
    img.alt = localized(shot.alt);
    if (caption) caption.textContent = localized(shot.caption);
    if (counter) counter.textContent = `${activeLightboxIndex + 1} / ${gallerySlides.length}`;
  }

  function openLightbox(index = 0) {
    const lb = document.getElementById('lightbox');
    if (!lb || !gallerySlides.length) return;
    activeLightboxIndex = ((index % gallerySlides.length) + gallerySlides.length) % gallerySlides.length;
    renderLightboxSlide();
    lb.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.add('hidden');
    if (document.getElementById('game-modal')?.classList.contains('hidden')) {
      document.body.classList.remove('modal-open');
    }
  }

  function stepLightbox(delta) {
    if (!gallerySlides.length) return;
    activeLightboxIndex =
      (activeLightboxIndex + delta + gallerySlides.length) % gallerySlides.length;
    renderLightboxSlide();
  }

  function setupFilterPills() {
    const wrap = document.getElementById('catalog-filters');
    if (!wrap) return;
    wrap.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      currentFilter = btn.dataset.filter;
      wrap.querySelectorAll('[data-filter]').forEach(el => {
        el.classList.toggle('active', el.dataset.filter === currentFilter);
      });
      renderCatalog();
    });
  }

  function setupGalleryControls() {
    const track = document.getElementById('gallery-track');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    if (!track) return;

    const scrollStep = () => Math.max(280, Math.round(track.clientWidth * 0.72));
    prevBtn?.addEventListener('click', () => {
      track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
    });
    nextBtn?.addEventListener('click', () => {
      track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
    });
  }

  function setupNavAndLanguage() {
    const langBtn = document.getElementById('lang-toggle');
    langBtn?.addEventListener('click', () => {
      currentLang = currentLang === 'es' ? 'en' : 'es';
      persistLang(currentLang);
      applyStaticTranslations();
      renderCatalog();
      renderGallery();
      if (!document.getElementById('lightbox')?.classList.contains('hidden')) {
        renderLightboxSlide();
      }
    });

    const navToggle = document.getElementById('nav-toggle');
    const navDrawer = document.getElementById('mobile-nav');
    navToggle?.addEventListener('click', () => {
      const isOpen = navDrawer?.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navDrawer?.addEventListener('click', e => {
      if (e.target.closest('a')) {
        navDrawer.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function setupGlobalEvents() {
    document.addEventListener('click', e => {
      const openGameBtn = e.target.closest('[data-open-game]');
      if (openGameBtn) {
        openGameModal(openGameBtn.dataset.openGame);
        return;
      }

      const openShotBtn = e.target.closest('[data-open-shot]');
      if (openShotBtn) {
        closeGameModal();
        openLightbox(Number(openShotBtn.dataset.openShot || 0));
        return;
      }

      if (e.target.closest('[data-close-modal]') || e.target.id === 'game-modal') {
        closeGameModal();
        return;
      }

      if (e.target.closest('[data-close-lightbox]') || e.target.id === 'lightbox') {
        closeLightbox();
        return;
      }

      if (e.target.closest('#lightbox-prev')) {
        stepLightbox(-1);
        return;
      }

      if (e.target.closest('#lightbox-next')) {
        stepLightbox(1);
      }
    });

    document.addEventListener('keydown', e => {
      const lbOpen = !document.getElementById('lightbox')?.classList.contains('hidden');
      const modalOpen = !document.getElementById('game-modal')?.classList.contains('hidden');
      if (e.key === 'Escape') {
        if (lbOpen) closeLightbox();
        else if (modalOpen) closeGameModal();
      } else if (lbOpen && e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (lbOpen && e.key === 'ArrowRight') {
        stepLightbox(1);
      }
    });
  }

  applyStaticTranslations();
  renderCatalog();
  renderGallery();
  setupFilterPills();
  setupGalleryControls();
  setupNavAndLanguage();
  setupGlobalEvents();
})();
