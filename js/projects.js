/* ==========================================================================
   PROJECTS SYSTEM & DETAILS MODAL
   Reads data directly from each .project-card in index.html so copying and
   pasting a Project Card works automatically with zero JavaScript edits!
   ========================================================================== */

window.DMProjects = (() => {
  let modal;
  let backdrop;
  let closeBtn;
  let coverImg;
  let categoryEl;
  let statusEl;
  let titleEl;
  let fullDescEl;
  let featuresSection;
  let featuresList;
  let techSection;
  let techList;
  let gallerySection;
  let galleryGrid;
  let actionsContainer;
  let demoBtn;
  let githubBtn;
  let lastTriggerEl = null;
  let activeCard = null;

  function isValidUrl(href) {
    if (!href) return false;
    const trimmed = href.trim();
    return trimmed !== '' && trimmed !== '#';
  }

  /**
   * Automatically hide card GitHub / Live Demo buttons if their href is empty.
   */
  function syncCardExternalLinks() {
    document.querySelectorAll('.project-card__ext-link').forEach((link) => {
      const rawHref = link.getAttribute('href');
      if (!isValidUrl(rawHref)) {
        link.setAttribute('data-empty', 'true');
        link.setAttribute('aria-hidden', 'true');
        link.setAttribute('tabindex', '-1');
      } else {
        link.removeAttribute('data-empty');
        link.removeAttribute('aria-hidden');
        link.removeAttribute('tabindex');
      }
    });
  }

  function populateModalFromCard(card) {
    const cardImg = card.querySelector('.project-card__img');
    const cardCategory = card.querySelector('.project-card__category');
    const cardTitle = card.querySelector('.project-card__title');
    const cardShortDesc = card.querySelector('.project-card__description');
    const cardTechBadges = Array.from(card.querySelectorAll('.project-card__tech .tech-badge'));

    const detailsRoot = card.querySelector('.project-card__details');
    const statusNode = detailsRoot?.querySelector('.js-modal-status');
    const fullDescNode = detailsRoot?.querySelector('.js-modal-full-desc');
    const featureNodes = Array.from(
      detailsRoot?.querySelectorAll('.js-modal-features li') || []
    );
    const galleryImgs = Array.from(
      detailsRoot?.querySelectorAll('.js-modal-gallery img') || []
    );

    const githubHref =
      card.querySelector('[data-link-type="github"]')?.getAttribute('href') || '';
    const demoHref =
      card.querySelector('[data-link-type="demo"]')?.getAttribute('href') || '';

    // Cover & header metadata
    const coverWrap = coverImg?.parentElement;
    if (coverWrap) {
      const cardMedia = card.querySelector('.project-card__media');
      coverWrap.classList.toggle(
        'project-modal__cover--emblem',
        Boolean(cardMedia?.classList.contains('project-card__media--emblem'))
      );
      coverWrap.classList.toggle(
        'project-modal__cover--light-logo',
        Boolean(cardMedia?.classList.contains('project-card__media--light-logo'))
      );
    }
    if (coverImg && cardImg) {
      coverImg.src = cardImg.getAttribute('src') || '';
      coverImg.alt = cardImg.getAttribute('alt') || cardTitle?.textContent || 'Project Preview';
    }
    if (categoryEl) {
      categoryEl.textContent = cardCategory ? cardCategory.textContent.trim() : '';
    }
    if (statusEl) {
      const statusText = statusNode?.textContent.trim() || '';
      statusEl.textContent = statusText;
      statusEl.hidden = statusText === '';
    }
    if (titleEl) {
      titleEl.textContent = cardTitle ? cardTitle.textContent.trim() : '';
    }
    if (fullDescEl) {
      const fullText = fullDescNode?.textContent.trim();
      fullDescEl.textContent =
        fullText || (cardShortDesc ? cardShortDesc.textContent.trim() : '');
    }

    // Features list (hide section if empty)
    if (featuresList && featuresSection) {
      featuresList.innerHTML = '';
      if (featureNodes.length > 0) {
        featureNodes.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item.textContent.trim();
          featuresList.appendChild(li);
        });
        featuresSection.hidden = false;
      } else {
        featuresSection.hidden = true;
      }
    }

    // Technologies used
    if (techList && techSection) {
      techList.innerHTML = '';
      if (cardTechBadges.length > 0) {
        cardTechBadges.forEach((badge) => {
          const span = document.createElement('span');
          span.className = 'tech-badge';
          span.textContent = badge.textContent.trim();
          techList.appendChild(span);
        });
        techSection.hidden = false;
      } else {
        techSection.hidden = true;
      }
    }

    // Additional Project Images Gallery (hide section completely if none provided)
    if (galleryGrid && gallerySection) {
      galleryGrid.innerHTML = '';
      const validGalleryImgs = galleryImgs.filter((img) =>
        isValidUrl(img.getAttribute('src'))
      );

      if (validGalleryImgs.length > 0) {
        validGalleryImgs.forEach((img) => {
          const clone = document.createElement('img');
          clone.src = img.getAttribute('src');
          clone.alt = img.getAttribute('alt') || 'Project gallery image';
          clone.loading = 'lazy';
          galleryGrid.appendChild(clone);
        });
        gallerySection.hidden = false;
      } else {
        gallerySection.hidden = true;
      }
    }

    // GitHub & Live Demo action buttons (hide unavailable links)
    const hasDemo = isValidUrl(demoHref);
    const hasGithub = isValidUrl(githubHref);

    if (demoBtn) {
      demoBtn.hidden = !hasDemo;
      if (hasDemo) demoBtn.setAttribute('href', demoHref.trim());
    }
    if (githubBtn) {
      githubBtn.hidden = !hasGithub;
      if (hasGithub) githubBtn.setAttribute('href', githubHref.trim());
    }
    if (actionsContainer) {
      actionsContainer.hidden = !hasDemo && !hasGithub;
    }
  }

  function openModal(card, triggerEl) {
    if (!modal || !card) return;
    lastTriggerEl = triggerEl || null;
    activeCard = card;
    populateModalFromCard(card);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const scrollArea = modal.querySelector('.project-modal__scroll');
    if (scrollArea) scrollArea.scrollTop = 0;

    if (closeBtn) {
      window.setTimeout(() => closeBtn.focus(), 60);
    }
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    activeCard = null;

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function init() {
    modal = document.getElementById('project-modal');
    backdrop = document.getElementById('project-modal-backdrop');
    closeBtn = document.getElementById('project-modal-close');
    coverImg = document.getElementById('modal-cover-img');
    categoryEl = document.getElementById('modal-category');
    statusEl = document.getElementById('modal-status');
    titleEl = document.getElementById('modal-project-title');
    fullDescEl = document.getElementById('modal-full-desc');
    featuresSection = document.getElementById('modal-features-section');
    featuresList = document.getElementById('modal-features-list');
    techSection = document.getElementById('modal-tech-section');
    techList = document.getElementById('modal-tech-list');
    gallerySection = document.getElementById('modal-gallery-section');
    galleryGrid = document.getElementById('modal-gallery-grid');
    actionsContainer = document.getElementById('modal-actions');
    demoBtn = document.getElementById('modal-demo-btn');
    githubBtn = document.getElementById('modal-github-btn');

    syncCardExternalLinks();

    // Event delegation supports any newly copied/pasted Project Cards automatically
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
      projectsGrid.addEventListener('click', (event) => {
        const trigger = event.target.closest('.js-open-project-modal');
        if (!trigger) return;
        const card = trigger.closest('.project-card');
        if (card) openModal(card, trigger);
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal?.classList.contains('is-open')) {
        closeModal();
      }
    });

    document.addEventListener('dm:languagechange', () => {
      if (activeCard && modal?.classList.contains('is-open')) {
        populateModalFromCard(activeCard);
      }
    });
  }

  return { init, openModal, closeModal, syncCardExternalLinks };
})();
