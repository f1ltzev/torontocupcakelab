/* ===== MOBILE MENU TOGGLE ===== */
(function initMobileMenu() {
  const burger = document.querySelector('[data-burger]');
  const nav = document.querySelector('[data-nav]');
  const body = document.body;

  if (!burger || !nav) return;

  function openMenu() {
    burger.setAttribute('aria-expanded', 'true');
    nav.classList.add('is-open');
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = nav.classList.contains('is-open');
    if (isOpen) closeMenu();
    else openMenu();
  }

  burger.addEventListener('click', toggleMenu);

  // Close when clicking a nav link (for anchor navigation)
  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.matchMedia('(max-width: 768px)').matches) {
        closeMenu();
      }
    });
  });

  // Close on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
    }
  });

  // Close on resize to desktop (optional)
  window.addEventListener('resize', function () {
    if (window.matchMedia('(min-width: 769px)').matches) {
      closeMenu();
    }
  });
})();

/* ===== CARD FADE-IN ON SCROLL ===== */
(function initScrollFadeIn() {
  const cards = document.querySelectorAll('[data-fade-in]');
  if (!cards.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, observerOptions);

  cards.forEach(function (card) {
    observer.observe(card);
  });
})();

/* ===== SMOOTH HOVER ANIMATIONS (enhanced via JS - CSS handles most) ===== */
(function initHoverEnhancements() {
  const buttons = document.querySelectorAll('.footer__button, .header__cart');
  const links = document.querySelectorAll('.nav__link, .footer__social-link');

  buttons.forEach(function (btn) {
    btn.addEventListener('focus', function () {
      btn.style.outline = '2px solid #D4A5A5';
      btn.style.outlineOffset = '2px';
    });
    btn.addEventListener('blur', function () {
      btn.style.outline = '';
      btn.style.outlineOffset = '';
    });
  });

  links.forEach(function (link) {
    link.addEventListener('focus', function () {
      link.style.outline = '2px solid #D4A5A5';
      link.style.outlineOffset = '2px';
    });
    link.addEventListener('blur', function () {
      link.style.outline = '';
      link.style.outlineOffset = '';
    });
  });
})();
