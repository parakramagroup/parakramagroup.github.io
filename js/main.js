/**
 * Parakrama Group of Companies — Application Entrypoint
 */
document.addEventListener('DOMContentLoaded', function () {
  // Update dynamic copyright year
  document.querySelectorAll('[data-current-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  if (window.PGNavigation) window.PGNavigation.init();
  if (window.PGAnimations) window.PGAnimations.init();
  if (window.PGPortfolio) window.PGPortfolio.init();
  if (window.PGContact) window.PGContact.init();
});
