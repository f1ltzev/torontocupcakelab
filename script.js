/* ===== PAGE TEMPLATES ===== */
var PAGE_TEMPLATES = {
  home: function () {
    return (
      '<section class="hero">' +
      '  <div class="container hero__container">' +
      '    <div class="hero__slider" data-hero-slider>' +
      '      <button class="hero__arrow hero__arrow--prev" type="button" data-hero-prev aria-label="Previous slide">‹</button>' +
      '      <div class="hero__slides">' +
      '        <div class="hero__slide hero__slide--active"><div class="hero__placeholder">Image</div></div>' +
      '        <div class="hero__slide"><div class="hero__placeholder">Image</div></div>' +
      '        <div class="hero__slide"><div class="hero__placeholder">Image</div></div>' +
      '      </div>' +
      '      <button class="hero__arrow hero__arrow--next" type="button" data-hero-next aria-label="Next slide">›</button>' +
      '    </div>' +
      '  </div>' +
      '</section>' +
      '<section class="popular" aria-labelledby="popular-title">' +
      '  <div class="container">' +
      '    <h2 class="section__title" id="popular-title">Popular</h2>' +
      '    <div class="popular__wrapper">' +
      '      <button class="popular__arrow popular__arrow--prev" type="button" data-popular-prev aria-label="Scroll left">‹</button>' +
      '      <div class="popular__viewport" data-popular-viewport>' +
      '        <div class="popular__track">' +
      '          <article class="product-card" data-fade-in><div class="product-card__image-wrap"><img src="https://via.placeholder.com/280x200/4A2C2A/FADADD?text=Cupcake" alt="Strawberry Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Strawberry Dream</h3><span class="product-card__price">$4.50</span></div></article>' +
      '          <article class="product-card" data-fade-in><div class="product-card__image-wrap"><img src="https://via.placeholder.com/280x200/4A2C2A/FADADD?text=Cupcake" alt="Chocolate Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Chocolate Velvet</h3><span class="product-card__price">$4.90</span></div></article>' +
      '          <article class="product-card" data-fade-in><div class="product-card__image-wrap"><img src="https://via.placeholder.com/280x200/4A2C2A/FADADD?text=Cupcake" alt="Vanilla Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Vanilla Cloud</h3><span class="product-card__price">$4.20</span></div></article>' +
      '          <article class="product-card" data-fade-in><div class="product-card__image-wrap"><img src="https://via.placeholder.com/280x200/4A2C2A/FADADD?text=Cupcake" alt="Red Velvet Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Red Velvet</h3><span class="product-card__price">$5.10</span></div></article>' +
      '          <article class="product-card" data-fade-in><div class="product-card__image-wrap"><img src="https://via.placeholder.com/280x200/4A2C2A/FADADD?text=Cupcake" alt="Blueberry Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Blueberry Kiss</h3><span class="product-card__price">$4.80</span></div></article>' +
      '        </div>' +
      '      </div>' +
      '      <button class="popular__arrow popular__arrow--next" type="button" data-popular-next aria-label="Scroll right">›</button>' +
      '    </div>' +
      '  </div>' +
      '</section>' +
      '<section class="category" aria-labelledby="category-title" data-fade-in>' +
      '  <div class="container"><h2 class="section__title" id="category-title">Category</h2>' +
      '    <div class="category__grid">' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/280x220/4A2C2A/FADADD?text=Cupcake" alt="Cupcake" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/280x220/4A2C2A/FADADD?text=Cupcake" alt="Cupcake" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/280x220/4A2C2A/FADADD?text=Cupcake" alt="Cupcake" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/280x220/4A2C2A/FADADD?text=Cupcake" alt="Cupcake" class="category-card__image"></div></article>' +
      '    </div>' +
      '  </div>' +
      '</section>' +
      '<section class="category category--secondary" aria-labelledby="category2-title" data-fade-in>' +
      '  <div class="container"><h2 class="section__title" id="category2-title">Category 2</h2>' +
      '    <div class="category__grid category__grid--large">' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '      <article class="category-card"><div class="category-card__image-wrap"><img src="https://via.placeholder.com/260x200/4A2C2A/FADADD?text=Item" alt="Product" class="category-card__image"></div></article>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  },
  about: function () {
    return (
      '<section class="about">' +
      '  <div class="container about__container">' +
      '    <header class="about__header">' +
      '      <h1 class="about__title">About us</h1>' +
      '      <p class="about__subtitle">A cozy Toronto bakery crafting small-batch cupcakes with a big heart.</p>' +
      '    </header>' +
      '    <div class="about__cards">' +
      '      <article class="about-card about-card--founder" data-fade-in>' +
      '        <div class="about-card__media">' +
      '          <img src="https://images.pexels.com/photos/8530065/pexels-photo-8530065.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Smiling blonde woman holding a pink cupcake gift box in a bakery kitchen" class="about-card__image">' +
      '        </div>' +
      '        <div class="about-card__content">' +
      '          <h2 class="about-card__title">About Michelle</h2>' +
      '          <p class="about-card__text">Michelle started Toronto Cupcake with a simple promise: to turn everyday moments into something a little more magical. What began as late-night baking experiments in her tiny apartment kitchen grew into a warm neighborhood bakery, where every cupcake is piped by hand, ingredients are thoughtfully sourced, and guests are treated like old friends. From signature pink gift boxes to seasonal flavors inspired by the city, each batch is a love letter to Toronto and the people who call it home.</p>' +
      '        </div>' +
      '      </article>' +
      '      <article class="about-card about-card--story" data-fade-in>' +
      '        <div class="about-card__content about-card__content--wide">' +
      '          <h2 class="about-card__title">Our bakery story</h2>' +
      '          <p class="about-card__text">Founded in 2010, Toronto Cupcake is proud to be one of Toronto\'s leading destinations for gourmet cupcakes. Our handcrafted treats are baked fresh daily using the finest ingredients and are perfect for birthdays, corporate events, weddings, or simply enjoying something sweet. We offer a wide range of classic and seasonal flavors with fast, reliable delivery across the GTA. Giving back is at the heart of what we do. We proudly support local organizations and charitable events, helping make a positive impact in our community. Let us make your next occasion unforgettable with our delicious cupcakes!</p>' +
      '          <p class="about-card__text">Whether you visit our bakery, order online, or send a surprise to someone special, our team is here to help you choose the perfect flavors, accommodate dietary preferences, and add those little touches that make an occasion truly yours.</p>' +
      '        </div>' +
      '        <div class="about-card__media about-card__media--illustration" aria-hidden="true">' +
      '          <div class="about-card__cupcake"><div class="about-card__cupcake-base"></div><div class="about-card__cupcake-frosting"></div><div class="about-card__cupcake-cherry"></div></div>' +
      '        </div>' +
      '      </article>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  },
  contacts: function () {
    return (
      '<section class="contacts">' +
      '  <div class="container contacts__container">' +
      '    <header class="contacts__header"><h1 class="contacts__title">Contacts</h1></header>' +
      '    <article class="contact-card" data-fade-in>' +
      '      <div class="contact-card__section">' +
      '        <h2 class="contact-card__heading">Phone</h2>' +
      '        <ul class="contact-card__list">' +
      '          <li class="contact-card__item"><span class="contact-card__label">North America:</span><a href="tel:+18773349468" class="contact-card__link">+1-877-334-9468</a></li>' +
      '          <li class="contact-card__item"><span class="contact-card__label">Outside North America:</span><a href="tel:+0016474789464" class="contact-card__link">+001-647-478-9464</a></li>' +
      '          <li class="contact-card__item"><span class="contact-card__label">Local Toronto and GTA:</span><a href="tel:+16474789464" class="contact-card__link">647-478-9464</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <hr class="contact-card__divider">' +
      '      <div class="contact-card__section">' +
      '        <h2 class="contact-card__heading">Email</h2>' +
      '        <a href="mailto:inquiry@torontocupcake.com" class="contact-card__email">inquiry@torontocupcake.com</a>' +
      '      </div>' +
      '      <hr class="contact-card__divider">' +
      '      <div class="contact-card__section">' +
      '        <h2 class="contact-card__heading">Hours of operation</h2>' +
      '        <ul class="contact-card__list contact-card__list--hours">' +
      '          <li class="contact-card__item"><span class="contact-card__label">Monday – Saturday:</span><span class="contact-card__value">7am – 10pm</span></li>' +
      '          <li class="contact-card__item"><span class="contact-card__label">Sunday:</span><span class="contact-card__value">7am – 10pm <em>(no pick-ups, deliveries for 2 dozen or more)</em></span></li>' +
      '        </ul>' +
      '      </div>' +
      '    </article>' +
      '  </div>' +
      '</section>'
    );
  }
};

/* ===== HASH ROUTING & PAGE SWAPPING ===== */
(function initRouter() {
  var root = document.querySelector('[data-page-root]');
  if (!root) return;

  function getPageFromHash() {
    var hash = (window.location.hash || '#home').slice(1).toLowerCase();
    return hash === 'home' || hash === 'menu' ? 'home' : (hash === 'about' ? 'about' : hash === 'contacts' ? 'contacts' : 'home');
  }

  function renderPage(pageId) {
    var template = PAGE_TEMPLATES[pageId];
    if (!template) template = PAGE_TEMPLATES.home;

    root.classList.add('is-transitioning');
    setTimeout(function () {
      root.innerHTML = template();
      root.classList.remove('is-transitioning');
      document.title = (pageId === 'home' ? 'Toronto Cupcake — Handcrafted Gourmet Cupcakes' : pageId === 'about' ? 'About Us — Toronto Cupcake' : 'Contacts — Toronto Cupcake');
      updateActiveNav(pageId);
      initPageFeatures();
    }, 150);
  }

  function updateActiveNav(pageId) {
    var links = document.querySelectorAll('[data-nav-link]');
    links.forEach(function (link) {
      var href = (link.getAttribute('href') || '').slice(1).toLowerCase();
      var isActive = (href === 'home' || href === 'menu') && pageId === 'home' || href === pageId;
      link.classList.toggle('nav__link--active', isActive);
    });
  }

  function handleNavClick(e) {
    var link = e.target.closest('[data-nav-link]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      var pageId = href.slice(1).toLowerCase();
      pageId = pageId === 'menu' ? 'home' : pageId || 'home';
      if (pageId === 'home') window.location.hash = 'home';
      else window.location.hash = pageId;
      renderPage(pageId);
    }
  }

  function onHashChange() {
    renderPage(getPageFromHash());
  }

  document.addEventListener('click', handleNavClick);
  window.addEventListener('hashchange', onHashChange);

  onHashChange();
})();

/* ===== INIT PAGE-SPECIFIC FEATURES (slider, carousel, fade-in) ===== */
function initPageFeatures() {
  initHeroSlider();
  initPopularCarousel();
  initScrollFadeIn();
}

function initHeroSlider() {
  var slider = document.querySelector('[data-hero-slider]');
  if (!slider) return;

  var slides = Array.from(slider.querySelectorAll('.hero__slide'));
  var prevBtn = slider.querySelector('[data-hero-prev]');
  var nextBtn = slider.querySelector('[data-hero-next]');

  if (!slides.length || !prevBtn || !nextBtn) return;

  var currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('hero__slide--active', i === currentIndex);
    });
  }

  prevBtn.onclick = function () { showSlide(currentIndex - 1); };
  nextBtn.onclick = function () { showSlide(currentIndex + 1); };
}

function initPopularCarousel() {
  var viewport = document.querySelector('[data-popular-viewport]');
  var track = viewport ? viewport.querySelector('.popular__track') : null;
  var prevBtn = document.querySelector('[data-popular-prev]');
  var nextBtn = document.querySelector('[data-popular-next]');

  if (!viewport || !track || !prevBtn || !nextBtn) return;

  function getScrollAmount() {
    var firstCard = track.querySelector('.product-card');
    if (!firstCard) return 300;
    var style = getComputedStyle(track);
    var gap = parseFloat(style.gap) || 20;
    return firstCard.offsetWidth + gap;
  }

  prevBtn.onclick = function () { track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' }); };
  nextBtn.onclick = function () { track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' }); };
}

function initScrollFadeIn() {
  var elements = document.querySelectorAll('[data-fade-in]');
  if (!elements.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    },
    { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.1 }
  );

  elements.forEach(function (el) { observer.observe(el); });
}

/* ===== MOBILE MENU TOGGLE ===== */
(function initMobileMenu() {
  var burger = document.querySelector('[data-burger]');
  var nav = document.querySelector('[data-nav]');
  var body = document.body;

  if (!burger || !nav) return;

  function closeMenu() {
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (nav.classList.contains('is-open')) closeMenu();
    else {
      burger.setAttribute('aria-expanded', 'true');
      nav.classList.add('is-open');
      body.style.overflow = 'hidden';
    }
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('.nav__link') && window.matchMedia('(max-width: 768px)').matches) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) closeMenu();
  });

  window.addEventListener('resize', function () {
    if (window.matchMedia('(min-width: 769px)').matches) closeMenu();
  });
})();

/* ===== FOCUS ENHANCEMENTS (event delegation for dynamic content) ===== */
(function initFocusEnhancements() {
  var selector = '.footer__button, .header__cart, .nav__link, .footer__social-link, .hero__arrow, .popular__arrow, [data-nav-link]';

  document.addEventListener('focusin', function (e) {
    if (e.target.matches && e.target.matches(selector)) {
      e.target.style.outline = '2px solid #D4A5A5';
      e.target.style.outlineOffset = '2px';
    }
  });

  document.addEventListener('focusout', function (e) {
    if (e.target.matches && e.target.matches(selector)) {
      e.target.style.outline = '';
      e.target.style.outlineOffset = '';
    }
  });
})();
