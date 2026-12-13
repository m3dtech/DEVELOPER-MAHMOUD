/* ==========================================================================
   THEME CONTROLLER — DARK / LIGHT MODE WITH LOCALSTORAGE PERSISTENCE
   ========================================================================== */

window.DMTheme = (() => {
  const root = document.documentElement;
  const config = window.DM_PORTFOLIO_CONFIG || {
    themeStorageKey: 'dm-portfolio-theme',
    defaultTheme: 'dark'
  };

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(config.themeStorageKey);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (_) {
      // Fallback gracefully if storage is restricted
    }
    return config.defaultTheme;
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const isLight = theme === 'light';
      toggleBtn.setAttribute('aria-pressed', String(isLight));
      toggleBtn.setAttribute(
        'title',
        isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'
      );
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f6f4fc' : '#06060b');
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(config.themeStorageKey, theme);
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function toggle() {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  }

  function init() {
    applyTheme(getSavedTheme());

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggle);
    }
  }

  return { init, toggle, applyTheme };
})();
