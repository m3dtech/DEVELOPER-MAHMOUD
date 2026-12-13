/* ==========================================================================
   PROJECT CATEGORY FILTERS — WORKS AUTOMATICALLY WITH REUSABLE HTML CARDS
   ========================================================================== */

window.DMFilters = (() => {
  let filterButtons = [];
  let projectsGrid;
  let emptyState;

  function applyFilter(category) {
    if (!projectsGrid) return;

    const cards = Array.from(projectsGrid.querySelectorAll('.project-card'));
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCat = (card.dataset.category || '').trim().toLowerCase();
      const shouldShow = category === 'all' || cardCat === category;

      card.classList.toggle('is-filtered-out', !shouldShow);
      if (shouldShow) {
        card.classList.add('is-revealed');
        visibleCount += 1;
      }
    });

    projectsGrid.dataset.activeFilter = category;
    projectsGrid.dataset.visibleCount = String(visibleCount);

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  function init() {
    filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    projectsGrid = document.getElementById('projects-grid');
    emptyState = document.getElementById('projects-empty');

    if (!filterButtons.length || !projectsGrid) return;

    projectsGrid.dataset.activeFilter = 'all';
    projectsGrid.dataset.visibleCount = String(
      projectsGrid.querySelectorAll('.project-card').length
    );

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = (btn.dataset.filter || 'all').trim().toLowerCase();

        filterButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });

        applyFilter(chosen);
      });
    });
  }

  return { init, applyFilter };
})();
