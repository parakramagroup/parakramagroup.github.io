/**
 * Parakrama Group of Companies — Portfolio Filtering & Keyboard Lightbox
 */
window.PGPortfolio = (function () {
  function init() {
    initFilters();
    initLightbox();
  }

  function initFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll('[data-category]');
    const statusEl = document.getElementById('portfolio-filter-status');
    if (!filterButtons.length || !items.length) return;

    function applyFilter(category) {
      let visibleCount = 0;

      filterButtons.forEach(function (btn) {
        const isMatch = btn.getAttribute('data-filter') === category;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      items.forEach(function (item) {
        const itemCat = item.getAttribute('data-category');
        const show = category === 'all' || itemCat === category;
        item.classList.toggle('hidden', !show);
        if (show) {
          visibleCount += 1;
          item.classList.add('is-revealed');
        }
      });

      if (statusEl) {
        const label = category === 'all' ? 'all divisions' : category;
        statusEl.textContent = 'Showing ' + visibleCount + ' demonstration showcase items in ' + label + '.';
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    // Support deep link ?category=...
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('category');
    if (initialCat) {
      const targetBtn = document.querySelector('[data-filter="' + initialCat + '"]');
      if (targetBtn) applyFilter(initialCat);
    }
  }

  function initLightbox() {
    const triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
    const modal = document.getElementById('pg-lightbox');
    if (!triggers.length || !modal) return;

    const imgEl = document.getElementById('pg-lightbox-img');
    const titleEl = document.getElementById('pg-lightbox-title');
    const categoryEl = document.getElementById('pg-lightbox-category');
    const descEl = document.getElementById('pg-lightbox-desc');
    const closeBtn = document.getElementById('pg-lightbox-close');
    const prevBtn = document.getElementById('pg-lightbox-prev');
    const nextBtn = document.getElementById('pg-lightbox-next');

    let activeIndex = 0;
    let lastTrigger = null;

    function getVisibleTriggers() {
      return triggers.filter(function (el) {
        const card = el.closest('[data-category]');
        return !card || !card.classList.contains('hidden');
      });
    }

    function renderAt(idx) {
      const visible = getVisibleTriggers();
      if (!visible.length) return;
      activeIndex = (idx + visible.length) % visible.length;
      const trigger = visible[activeIndex];
      if (imgEl) {
        imgEl.src = trigger.getAttribute('data-lightbox-src') || '';
        imgEl.alt = trigger.getAttribute('data-lightbox-alt') || trigger.getAttribute('data-lightbox-title') || 'Showcase visual';
      }
      if (titleEl) titleEl.textContent = trigger.getAttribute('data-lightbox-title') || '';
      if (categoryEl) categoryEl.textContent = trigger.getAttribute('data-lightbox-category') || 'Concept Showcase';
      if (descEl) descEl.textContent = trigger.getAttribute('data-lightbox-desc') || '';
    }

    function openLightbox(trigger) {
      const visible = getVisibleTriggers();
      const idx = visible.indexOf(trigger);
      lastTrigger = trigger;
      renderAt(idx >= 0 ? idx : 0);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        openLightbox(trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { renderAt(activeIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { renderAt(activeIndex + 1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderAt(activeIndex - 1);
      if (e.key === 'ArrowRight') renderAt(activeIndex + 1);
    });
  }

  return { init: init };
})();
