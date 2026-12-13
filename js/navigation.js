/* ==========================================================================
   NAVIGATION BAR, MOBILE DRAWER, SCROLL PROGRESS & ACTIVE SECTION TRACKING
   ========================================================================== */

window.DMNavigation = (() => {
  let navbar;
  let mobileToggle;
  let mobileDrawer;
  let progressBar;
  let backToTopBtn;
  let desktopLinks = [];
  let mobileLinks = [];
  let sections = [];

  function setDrawerOpen(isOpen) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileDrawer.classList.toggle('is-open', isOpen);
  }

  function setActiveSection(sectionId) {
    const allLinks = [...desktopLinks, ...mobileLinks];
    allLinks.forEach((link) => {
      const matches = link.dataset.section === sectionId;
      link.classList.toggle('is-active', matches);
    });
  }

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 420);
    }

    if (progressBar) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
  }

  function observeSections() {
    if (!sections.length) return;

    if (!('IntersectionObserver' in window)) {
      setActiveSection(sections[0].id);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        setDrawerOpen(false);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function init() {
    navbar = document.getElementById('navbar');
    mobileToggle = document.getElementById('mobile-menu-toggle');
    mobileDrawer = document.getElementById('mobile-drawer');
    progressBar = document.getElementById('scroll-progress-bar');
    backToTopBtn = document.getElementById('back-to-top');

    desktopLinks = Array.from(document.querySelectorAll('.navbar__link'));
    mobileLinks = Array.from(document.querySelectorAll('.mobile-drawer__link'));
    sections = Array.from(document.querySelectorAll('main section[id]'));

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        setDrawerOpen(!expanded);
      });

      document.addEventListener('click', (event) => {
        if (
          mobileDrawer.classList.contains('is-open') &&
          !mobileDrawer.contains(event.target) &&
          !mobileToggle.contains(event.target)
        ) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
          setDrawerOpen(false);
          mobileToggle.focus();
        }
      });
    }

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    initSmoothAnchors();
    observeSections();
    updateScrollUI();

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI, { passive: true });
  }

  return { init, setDrawerOpen };
})();
