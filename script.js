/* ========================================
   BARBEARIA IMPERADORES DA NAVALHA
   script.js — Interactions & Animations
   ======================================== */

(function () {
  'use strict';

  /* ===== NAVBAR SCROLL EFFECT ===== */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ===== MOBILE NAV TOGGLE ===== */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close nav on outside click
  document.addEventListener('click', function (e) {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !navToggle.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ===== SMOOTH SCROLL for anchor links ===== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = navbar.offsetHeight;
      const targetY = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  /* ===== SCROLL REVEAL ANIMATION ===== */
  const revealElements = document.querySelectorAll('.reveal');

  // Immediately reveal hero elements
  document.querySelectorAll('.hero .reveal').forEach(function (el) {
    requestAnimationFrame(function () {
      el.classList.add('visible');
    });
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(function (el) {
    if (!el.closest('.hero')) {
      revealObserver.observe(el);
    }
  });

  /* ===== SECTION ELEMENTS STAGGERED REVEAL ===== */
  const staggerTargets = [
    '.servico-card',
    '.depo-card',
    '.galeria-item',
    '.info-card',
    '.pillar',
  ];

  staggerTargets.forEach(function (selector) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(function (el, idx) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      el.style.transition = 'opacity 0.55s ease ' + idx * 0.08 + 's, transform 0.55s ease ' + idx * 0.08 + 's';
    });

    const staggerObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach(function (el) {
      staggerObserver.observe(el);
    });
  });

  /* ===== ACTIVE NAV LINK ON SCROLL ===== */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollY = window.scrollY + navbar.offsetHeight + 10;

    sections.forEach(function (section) {
      const sTop = section.offsetTop;
      const sBottom = sTop + section.offsetHeight;

      if (scrollY >= sTop && scrollY < sBottom) {
        navLinkEls.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* ===== WHATSAPP FLOAT HIDE ON SCROLL UP ===== */
  const waFloat = document.querySelector('.whatsapp-float');
  let lastScrollY = window.scrollY;
  let waHideTimer = null;

  window.addEventListener('scroll', function () {
    const currentY = window.scrollY;
    if (currentY < lastScrollY) {
      // Scrolling up — show
      waFloat.style.transform = '';
      waFloat.style.opacity = '1';
    } else if (currentY > 300) {
      // Scrolling down past threshold — keep visible but reduce opacity briefly
      clearTimeout(waHideTimer);
      waHideTimer = setTimeout(function () {
        waFloat.style.opacity = '1';
      }, 400);
    }
    lastScrollY = currentY;
  }, { passive: true });

  /* ===== COUNTER ANIMATION ===== */
  function animateCounter(el, target, suffix) {
    const duration = 1800;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = eased * target;
      el.textContent = (isDecimal ? value.toFixed(1) : Math.round(value)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const statNumbers = document.querySelectorAll('.stat-number');
  const statData = [
    { value: 8, suffix: '+' },
    { value: 5, suffix: 'k+' },
    { value: 100, suffix: '%' }
  ];

  let statsAnimated = false;

  const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach(function (el, idx) {
          if (statData[idx]) {
            animateCounter(el, statData[idx].value, statData[idx].suffix);
          }
        });
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) statsObserver.observe(statsSection);

  /* ===== PARALLAX EFFECT on hero glow ===== */
  const heroGlows = document.querySelectorAll('.hero-glow');
  let ticking = false;

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        const scrolled = window.scrollY;
        heroGlows.forEach(function (glow, idx) {
          const speed = idx === 0 ? 0.15 : 0.08;
          glow.style.transform = 'translateX(-50%) translateY(' + (scrolled * speed) + 'px)';
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ===== ACTIVE NAV LINK STYLE ===== */
  const navStyle = document.createElement('style');
  navStyle.textContent = '.nav-link.active { color: var(--gold); } .nav-link.active::after { width: 60%; }';
  document.head.appendChild(navStyle);

  /* ===== YEAR IN FOOTER ===== */
  const yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ===== PRELOAD EFFECT ===== */
  document.documentElement.style.setProperty('--page-ready', '1');

  console.log(
    '%c✦ Barbearia Imperadores da Navalha %c\nSite desenvolvido com maestria.',
    'color: #C9A84C; font-size: 14px; font-weight: bold; font-family: serif;',
    'color: #888; font-size: 11px;'
  );

})();
