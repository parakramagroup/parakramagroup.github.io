/**
 * Parakrama Group of Companies — Navigation & Chrome Controller
 */
window.PGNavigation = (function () {
  function init() {
    const header = document.getElementById('site-header');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileClose = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const backToTop = document.getElementById('back-to-top');
    const activePage = document.body.getAttribute('data-page') || '';

    // Highlight active nav links
    if (activePage) {
      document.querySelectorAll('[data-nav]').forEach(function (link) {
        if (link.getAttribute('data-nav') === activePage) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'page');
        }
      });
    }

    // Sticky scroll state
    function updateScrollState() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        if (y > 36) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }
      if (backToTop) {
        if (y > 420) {
          backToTop.classList.add('is-visible');
        } else {
          backToTop.classList.remove('is-visible');
        }
      }
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    // Mobile drawer controls
    let lastFocused = null;

    function openMenu() {
      if (!mobileMenu || !mobileToggle) return;
      lastFocused = document.activeElement;
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (mobileClose) mobileClose.focus();
    }

    function closeMenu() {
      if (!mobileMenu || !mobileToggle) return;
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    if (mobileToggle) {
      mobileToggle.addEventListener('click', openMenu);
    }
    if (mobileClose) {
      mobileClose.addEventListener('click', closeMenu);
    }
    if (mobileMenu) {
      mobileMenu.querySelectorAll('a').forEach(function (anchor) {
        anchor.addEventListener('click', closeMenu);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('is-open')) {
        closeMenu();
      }
    });

    // Back to top button
    if (backToTop) {
      backToTop.addEventListener('click', function () {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: 0,
          behavior: reduced ? 'auto' : 'smooth'
        });
      });
    }
  }

  return { init: init };
})();
