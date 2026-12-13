/* ==========================================================================
   MAIN APPLICATION ENTRY POINT — DEVELOPER MAHMOUD
   ========================================================================== */

(() => {
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast || !message) return;

    toast.textContent = message;
    toast.classList.add('is-visible');

    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3400);
  }

  function initPlaceholders() {
    const config = window.DM_PORTFOLIO_CONFIG;
    const cvBtn = document.getElementById('download-cv-btn');

    if (cvBtn && cvBtn.dataset.cvPlaceholder === 'true') {
      cvBtn.addEventListener('click', (event) => {
        event.preventDefault();
        showToast(
          config?.messages?.cvPlaceholder ||
            'CV placeholder — attach your PDF file to enable download.'
        );
      });
    }

    document.querySelectorAll('[data-placeholder="true"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = (link.getAttribute('href') || '').trim();
        if (href === '' || href === '#') {
          event.preventDefault();
          const platform = link.dataset.platform || 'Social';
          const msg = config?.messages?.socialPlaceholder
            ? config.messages.socialPlaceholder(platform)
            : `${platform} link is currently a placeholder.`;
          showToast(msg);
        }
      });
    });
  }

  function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-ready');

    window.DMI18n?.init();
    window.DMTheme?.init();
    window.DMIntro?.init();
    window.DMNavigation?.init();
    window.DMFilters?.init();
    window.DMProjects?.init();
    window.DMAnimations?.init();

    initPlaceholders();
    updateFooterYear();
  });
})();
