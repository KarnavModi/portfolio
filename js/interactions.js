export function initInteractions() {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  // Theme switcher (persisted)
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const savedTheme = localStorage.getItem('km-theme') || 'dark';

  const applyTheme = theme => {
    root.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
    localStorage.setItem('km-theme', theme);
    window.dispatchEvent(new CustomEvent('km:themechange', { detail: theme }));
  };

  applyTheme(savedTheme);
  themeBtn.addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // Navigation & Sliding Pill
  const navWrap = document.querySelector('.site-nav-wrap');
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  const navPill = document.createElement('span');
  navPill.className = 'nav-pill';
  navPill.setAttribute('aria-hidden', 'true');
  navLinks.prepend(navPill);
  navLinks.classList.add('has-pill');

  const moveNavPill = () => {
    const activeLink = navLinks.querySelector('a.on');
    navPill.style.opacity = activeLink ? '1' : '0';
    if (!activeLink) return;
    navPill.style.width = `${activeLink.offsetWidth}px`;
    navPill.style.height = `${activeLink.offsetHeight}px`;
    navPill.style.transform = `translate(${activeLink.offsetLeft}px, ${activeLink.offsetTop}px)`;
  };

  new MutationObserver(moveNavPill).observe(navLinks, { subtree: true, attributeFilter: ['class'] });
  new ResizeObserver(moveNavPill).observe(navLinks);
  document.fonts?.ready.then(moveNavPill);
  moveNavPill();

  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.site-nav')) closeMenu();
  });

  // Seamless Background Video Switcher
  const videos = [...document.querySelectorAll('.bgv')];
  const brokenVideos = new Set();
  let visibleVideoIdx = 0;
  let desiredVideoIdx = 0;

  videos.forEach((vid, idx) => {
    vid.addEventListener('error', () => brokenVideos.add(idx));
    const src = vid.querySelector('source');
    if (src) src.addEventListener('error', () => brokenVideos.add(idx));
  });

  const transitionToVideo = targetIdx => {
    if (targetIdx === visibleVideoIdx || brokenVideos.has(targetIdx)) return;
    const nextVid = videos[targetIdx];
    const prevVid = videos[visibleVideoIdx];
    if (!nextVid) return;

    const commitSwitch = () => {
      if (desiredVideoIdx !== targetIdx) return;
      nextVid.style.zIndex = '3';
      nextVid.classList.add('on');
      if (!reducedMotion) nextVid.play().catch(() => {});

      const prevRef = prevVid;
      visibleVideoIdx = targetIdx;

      setTimeout(() => {
        if (prevRef && prevRef !== videos[visibleVideoIdx]) {
          prevRef.classList.remove('on');
          prevRef.style.zIndex = '';
          prevRef.pause();
        }
        nextVid.style.zIndex = '';
      }, 1150);
    };

    if (nextVid.readyState >= 2) {
      commitSwitch();
    } else {
      nextVid.load();
      nextVid.addEventListener('canplay', commitSwitch, { once: true });
    }
  };

  const pickVideo = sectionId => {
    desiredVideoIdx = sectionId === 'top' ? 0 : (sectionId === 'skills' || sectionId === 'work') ? 1 : 2;
    transitionToVideo(desiredVideoIdx);
  };

  if (!reducedMotion && videos[0]) {
    videos[0].play().catch(() => {});
  }

  // Deterministic scrollspy + scrolled header state
  const bar = document.getElementById('scroll-bar');
  const links = [...navLinks.querySelectorAll('a')];
  const sections = ['top', 'skills', 'work', 'projects', 'edu', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  let currentActiveId = '';
  let ticking = false;

  const getActiveSectionId = () => {
    if (window.scrollY <= 40) return 'top';
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) return sections[sections.length - 1].id;

    const probe = window.innerHeight * 0.35;
    let activeId = sections[0].id;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= probe) {
        activeId = sec.id;
      }
    }
    return activeId;
  };

  const syncOnScroll = () => {
    ticking = false;
    if (navWrap) navWrap.classList.toggle('scrolled', window.scrollY > 40);

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = scrollable > 0 ? `${Math.min((window.scrollY / scrollable) * 100, 100)}%` : '0%';

    const activeId = getActiveSectionId();
    if (activeId !== currentActiveId) {
      currentActiveId = activeId;
      links.forEach(l => l.classList.toggle('on', l.hash === `#${activeId}`));
      pickVideo(activeId);
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncOnScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', syncOnScroll, { passive: true });
  syncOnScroll();

  // Pointer Aura, Dual-Ring Orbital Reticle, Spark Trail & Veil Tracking
  const veil = document.getElementById('veil');
  let ringEl = null;

  if (finePointer && !reducedMotion) {
    const aura = document.createElement('div');
    aura.id = 'pointer-aura';
    aura.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('div');
    ring.id = 'pointer-ring';
    ring.setAttribute('aria-hidden', 'true');

    const outer = document.createElement('span');
    outer.className = 'pointer-outer';
    const inner = document.createElement('span');
    inner.className = 'pointer-inner';
    const sat = document.createElement('span');
    sat.className = 'pointer-sat';

    ring.append(outer, inner, sat);
    document.body.append(aura, ring);
    ringEl = ring;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let auraX = targetX;
    let auraY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let lastTrailX = targetX;
    let lastTrailY = targetY;
    let pointerActive = false;

    const getThemeColors = () => {
      const style = getComputedStyle(root);
      return [
        style.getPropertyValue('--accent').trim(),
        style.getPropertyValue('--accent-2').trim(),
        style.getPropertyValue('--accent-3').trim()
      ];
    };

    const spawnTrailSpark = (x, y) => {
      const colors = getThemeColors();
      const spark = document.createElement('i');
      spark.className = 'trail-dot';
      const color = colors[Math.floor(Math.random() * colors.length)];
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.background = color;
      spark.style.boxShadow = `0 0 8px ${color}`;
      document.body.appendChild(spark);

      const dx = (Math.random() - 0.5) * 22;
      const dy = (Math.random() - 0.5) * 22;
      spark.animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 0.9 },
          { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
        ],
        { duration: 900, easing: 'ease-out' }
      ).onfinish = () => spark.remove();
    };

    window.addEventListener(
      'pointermove',
      e => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!pointerActive) {
          pointerActive = true;
          aura.style.opacity = '1';
          ring.style.opacity = '1';
        }
        if (veil) {
          veil.style.setProperty('--px', `${targetX}px`);
          veil.style.setProperty('--py', `${targetY}px`);
        }
        if (Math.hypot(targetX - lastTrailX, targetY - lastTrailY) > 26) {
          lastTrailX = targetX;
          lastTrailY = targetY;
          spawnTrailSpark(targetX, targetY);
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerover', e => {
      ring.classList.toggle('hovering', !!e.target.closest('a, button, .chip, .card, .tab'));
    });

    document.documentElement.addEventListener('mouseleave', () => {
      pointerActive = false;
      aura.style.opacity = '0';
      ring.style.opacity = '0';
    });

    (function followPointer() {
      requestAnimationFrame(followPointer);
      auraX += (targetX - auraX) * 0.1;
      auraY += (targetY - auraY) * 0.1;
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    })();
  }

  // Scroll reveal
  const revealObserver = new IntersectionObserver(
    entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('in')),
    { threshold: 0.08 }
  );
  document.querySelectorAll('.rv').forEach(el => revealObserver.observe(el));

  // Project filter tabs
  const tabs = [...document.querySelectorAll('#project-tabs .tab')];
  const projectCards = [...document.querySelectorAll('#projects-grid .card')];

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
      const filter = tab.dataset.filter;
      projectCards.forEach(card => {
        const show = filter === 'all' || card.dataset.categories.split(' ').includes(filter);
        card.classList.toggle('hide', !show);
        if (show) {
          card.classList.remove('pop');
          void card.offsetWidth;
          card.classList.add('pop');
        }
      });
    });
  });

  // Subtle magnetic CTA & card tilt on desktop pointers
  if (finePointer && !reducedMotion) {
    document.querySelectorAll('.mag').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.24}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    document.querySelectorAll('.card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
        card.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // Slower, clearly visible click burst + expanding shockwave ring + pointer ring recoil
  let clickTimer;
  window.addEventListener('pointerdown', e => {
    if (reducedMotion) return;

    if (ringEl) {
      ringEl.classList.add('clicking');
      clearTimeout(clickTimer);
      clickTimer = setTimeout(() => ringEl.classList.remove('clicking'), 320);
    }

    const style = getComputedStyle(root);
    const colors = [
      style.getPropertyValue('--accent').trim(),
      style.getPropertyValue('--accent-2').trim(),
      style.getPropertyValue('--accent-3').trim()
    ];

    const wave = document.createElement('i');
    wave.className = 'click-ring';
    wave.style.left = `${e.clientX}px`;
    wave.style.top = `${e.clientY}px`;
    wave.style.borderColor = colors[1];
    document.body.appendChild(wave);
    wave.animate(
      [
        { transform: 'scale(0.6)', opacity: 0.9 },
        { transform: 'scale(6.8)', opacity: 0 }
      ],
      { duration: 1100, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    ).onfinish = () => wave.remove();

    for (let i = 0; i < 14; i++) {
      const dot = document.createElement('i');
      dot.className = 'burst';
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      const color = colors[i % colors.length];
      dot.style.background = color;
      dot.style.boxShadow = `0 0 10px ${color}`;
      document.body.appendChild(dot);

      const angle = (i / 14) * Math.PI * 2;
      const dist = 48 + Math.random() * 54;
      dot.animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0)`, opacity: 0 }
        ],
        { duration: 1350, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      ).onfinish = () => dot.remove();
    }
  });

  // Copy email + toast
  const copyBtn = document.getElementById('copy-email');
  const toast = document.getElementById('toast');
  let toastTimer;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('karnavmodi09@gmail.com');
      toast.textContent = 'Email copied: karnavmodi09@gmail.com';
    } catch {
      toast.textContent = 'Email: karnavmodi09@gmail.com';
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  });
}