/* ==========================================================================
   CINEMATIC 3D INTRO CONTROLLER — DEVELOPER MAHMOUD (DM)
   - Plays once per browser tab session (~2.2s) with a Skip button.
   - Uses sessionStorage so opening the site in a fresh tab always shows
     the Intro cleanly, while intra-tab reloads stay fast.
   - Supports ?intro=1 query param to replay/preview anytime.
   ========================================================================== */

window.DMIntro = (() => {
  const SESSION_KEY = 'dm-portfolio-intro-session-v2';

  let overlay;
  let skipBtn;
  let autoTimer = null;
  let hideTimer = null;
  let dismissed = false;

  function hasSeenIntroThisSession() {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch (_) {
      return false;
    }
  }

  function markIntroSeen() {
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch (_) {
      // Ignore storage errors
    }
  }

  function isPreviewRequested() {
    try {
      return new URLSearchParams(window.location.search).get('intro') === '1';
    } catch (_) {
      return false;
    }
  }

  function dismiss() {
    if (!overlay || dismissed) return;
    dismissed = true;

    if (autoTimer) window.clearTimeout(autoTimer);
    if (hideTimer) window.clearTimeout(hideTimer);

    markIntroSeen();
    overlay.classList.add('is-exiting');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    hideTimer = window.setTimeout(() => {
      overlay.hidden = true;
    }, 560);
  }

  function init() {
    overlay = document.getElementById('intro-overlay');
    skipBtn = document.getElementById('intro-skip-btn');
    if (!overlay) return;

    const shouldPlay = !hasSeenIntroThisSession() || isPreviewRequested();
    if (!shouldPlay) {
      overlay.hidden = true;
      return;
    }

    dismissed = false;
    overlay.classList.remove('is-exiting');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    document.body.classList.add('modal-open');

    if (skipBtn) {
      skipBtn.addEventListener('click', dismiss);
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !overlay.hidden && !dismissed) {
        dismiss();
      }
    });

    autoTimer = window.setTimeout(dismiss, 2200);
  }

  return { init, dismiss };
})();
