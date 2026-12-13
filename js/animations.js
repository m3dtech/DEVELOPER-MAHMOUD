/* ==========================================================================
   ANIMATIONS, 3D CANVAS BACKGROUND & 3D INTERACTIVE CARDS
   - Scroll Reveal (IntersectionObserver)
   - Interactive 3D Canvas Scene:
     * 3D Perspective Cyber Horizon Grid (reacts to mouse & scroll)
     * 3D Rotating Wireframe Polyhedrons (Cubes & Octahedrons)
     * Floating Depth Particles
   - 3D Card Tilt + Mouse-Tracking Specular Glare + 3D Mini-Cube Ornaments
   - Magnetic Buttons & Desktop Custom Cursor
   - Respects prefers-reduced-motion
   ========================================================================== */

window.DMAnimations = (() => {
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isFinePointer = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function initScrollReveal() {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function inject3DCubeOrnaments() {
    if (prefersReducedMotion()) return;

    const targets = [
      ...document.querySelectorAll('.skill-card'),
      ...document.querySelectorAll('.project-card__body'),
      ...document.querySelectorAll('.achievement-card__body'),
      ...document.querySelectorAll('.achievements__status')
    ];

    targets.forEach((target) => {
      if (target.querySelector('.card-3d-ornament')) return;

      const ornament = document.createElement('div');
      ornament.className = 'card-3d-ornament';
      ornament.setAttribute('aria-hidden', 'true');

      const cube = document.createElement('div');
      cube.className = 'card-3d-cube';
      for (let i = 0; i < 6; i += 1) {
        cube.appendChild(document.createElement('span'));
      }

      ornament.appendChild(cube);
      target.appendChild(ornament);
    });
  }

  function init3DCards() {
    inject3DCubeOrnaments();

    if (prefersReducedMotion() || !isFinePointer()) return;

    const cardConfigs = [
      { selector: '.tilt-card', defaultMax: 8, lift: 0 },
      { selector: '.skill-card', defaultMax: 4.5, lift: -5 },
      { selector: '.project-card', defaultMax: 4, lift: -6 },
      { selector: '.achievement-card', defaultMax: 4.5, lift: -5 },
      { selector: '.social-card', defaultMax: 4, lift: -4 },
      { selector: '.achievements__status', defaultMax: 3, lift: -3 }
    ];

    cardConfigs.forEach(({ selector, defaultMax, lift }) => {
      document.querySelectorAll(selector).forEach((card) => {
        if (card.dataset.tiltBound === 'true') return;
        card.dataset.tiltBound = 'true';

        const maxTilt = Number(card.dataset.tiltMax) || defaultMax;

        card.addEventListener('mousemove', (event) => {
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const relX = event.clientX - rect.left;
          const relY = event.clientY - rect.top;
          const normX = relX / rect.width;
          const normY = relY / rect.height;

          card.style.setProperty('--mouse-x', `${relX.toFixed(1)}px`);
          card.style.setProperty('--mouse-y', `${relY.toFixed(1)}px`);

          const rotateY = (normX - 0.5) * maxTilt * 2;
          const rotateX = (0.5 - normY) * maxTilt * 2;

          card.style.transform = `perspective(1100px) translateY(${lift}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        });

        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    });
  }

  function initMagneticButtons() {
    if (prefersReducedMotion() || !isFinePointer()) return;

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (event) => {
        const rect = btn.getBoundingClientRect();
        const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.18;
        const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initCustomCursor() {
    if (prefersReducedMotion() || !isFinePointer()) return;

    const cursor = document.getElementById('custom-cursor');
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!cursor || !dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let active = false;

    const interactiveSelector =
      'a, button, .filter-btn, .project-card, .social-card, .skill-card';

    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;

      if (!active) {
        active = true;
        ringX = mouseX;
        ringY = mouseY;
        cursor.classList.add('is-visible');
      }

      const overInteractive = Boolean(event.target.closest(interactiveSelector));
      cursor.classList.toggle('is-hovering', overInteractive);
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
      active = false;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      window.requestAnimationFrame(animateRing);
    }

    window.requestAnimationFrame(animateRing);
  }

  function initBackgroundCanvas() {
    if (prefersReducedMotion()) return;

    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let shapes = [];
    let rafId = null;

    let mouseNormX = 0;
    let mouseNormY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let gridOffset = 0;

    // 3D Geometry Definitions
    const CUBE_VERTS = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
    ];
    const CUBE_EDGES = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    const OCTA_VERTS = [
      [0, -1.3, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1.3, 0]
    ];
    const OCTA_EDGES = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ];

    function buildScene() {
      const isSmall = width < 768;
      const particleCount = isSmall ? 26 : 56;
      const shapeCount = isSmall ? 3 : 6;

      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.8 + 0.2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.8 + 0.7
      }));

      shapes = Array.from({ length: shapeCount }, (_, idx) => ({
        type: idx % 2 === 0 ? 'cube' : 'octa',
        xFrac: (idx + 0.5) / shapeCount,
        yFrac: 0.18 + ((idx * 37) % 58) / 100,
        size: isSmall ? 26 + (idx % 3) * 10 : 38 + (idx % 3) * 16,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        vrx: (Math.random() * 0.004 + 0.002) * (idx % 2 === 0 ? 1 : -1),
        vry: (Math.random() * 0.005 + 0.003) * (idx % 2 === 0 ? -1 : 1),
        depth: 0.5 + (idx % 3) * 0.35
      }));
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildScene();
    }

    function rotatePoint(p, rx, ry) {
      // Rotate Y then X
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = p[0] * cosY - p[2] * sinY;
      const z1 = p[0] * sinY + p[2] * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = p[1] * cosX - z1 * sinX;
      const z2 = p[1] * sinX + z1 * cosX;

      return [x1, y2, z2];
    }

    function drawPerspectiveGrid(scrollY, lineBase) {
      const horizonY = height * 0.58 - smoothMouseY * 22;
      const floorHeight = height - horizonY;
      if (floorHeight <= 40) return;

      const vanishX = width * 0.5 + smoothMouseX * 48;
      const cols = width < 768 ? 10 : 18;
      const rows = 10;

      ctx.save();
      ctx.lineWidth = 1;

      // Vertical receding perspective lines
      for (let i = -cols; i <= cols; i += 1) {
        const bottomX = vanishX + i * (width / cols) * 1.45;
        const grad = ctx.createLinearGradient(vanishX, horizonY, bottomX, height);
        grad.addColorStop(0, `rgba(${lineBase}, 0)`);
        grad.addColorStop(0.35, `rgba(${lineBase}, 0.14)`);
        grad.addColorStop(1, `rgba(${lineBase}, 0.04)`);

        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.strokeStyle = grad;
        ctx.stroke();
      }

      // Horizontal perspective lines moving smoothly with scroll + idle drift
      const scrollPhase = ((scrollY * 0.0018 + gridOffset) % 1 + 1) % 1;
      for (let r = 0; r < rows; r += 1) {
        const t = (r + scrollPhase) / rows;
        const eased = t * t * t;
        const y = horizonY + eased * floorHeight;
        const alpha = Math.sin(t * Math.PI) * 0.16;

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }
      ctx.restore();
    }

    function draw3DShapes(scrollY, lineBase) {
      const fov = 320;
      const scrollShift = (scrollY * 0.08) % (height * 0.4);

      shapes.forEach((shape) => {
        shape.rx += shape.vrx;
        shape.ry += shape.vry;

        const verts = shape.type === 'cube' ? CUBE_VERTS : OCTA_VERTS;
        const edges = shape.type === 'cube' ? CUBE_EDGES : OCTA_EDGES;

        const cx =
          shape.xFrac * width + smoothMouseX * 36 * shape.depth;
        const cy =
          ((shape.yFrac * height - scrollShift * shape.depth + height) % height) +
          smoothMouseY * 28 * shape.depth;

        const projected = verts.map((v) => {
          const rot = rotatePoint(v, shape.rx, shape.ry);
          const scale = fov / (fov + rot[2] * shape.size + 180);
          return [
            cx + rot[0] * shape.size * scale,
            cy + rot[1] * shape.size * scale
          ];
        });

        ctx.beginPath();
        edges.forEach(([a, b]) => {
          ctx.moveTo(projected[a][0], projected[a][1]);
          ctx.lineTo(projected[b][0], projected[b][1]);
        });
        ctx.strokeStyle = `rgba(${lineBase}, ${(0.22 * shape.depth).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });
    }

    function draw() {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      smoothMouseX += (mouseNormX - smoothMouseX) * 0.06;
      smoothMouseY += (mouseNormY - smoothMouseY) * 0.06;
      gridOffset += 0.0022;

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const lineBase = isLight ? '126, 34, 206' : '168, 85, 247';
      const particleColor = isLight
        ? 'rgba(126, 34, 206, 0.35)'
        : 'rgba(192, 132, 252, 0.5)';

      ctx.clearRect(0, 0, width, height);

      drawPerspectiveGrid(scrollY, lineBase);
      draw3DShapes(scrollY, lineBase);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx + smoothMouseX * 0.25 * p.z;
        p.y += p.vy + smoothMouseY * 0.25 * p.z;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dist = Math.hypot(p.x - other.x, p.y - other.y);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    }

    if (isFinePointer()) {
      window.addEventListener(
        'mousemove',
        (event) => {
          mouseNormX = (event.clientX / window.innerWidth - 0.5) * 2;
          mouseNormY = (event.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }

  function init() {
    initScrollReveal();
    init3DCards();
    initMagneticButtons();
    initCustomCursor();
    initBackgroundCanvas();
  }

  return { init, init3DCards };
})();
