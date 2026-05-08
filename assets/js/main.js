/* ═══════════════════════════════════════════════════════════
   Visit Nampula — main.js
   Navbar · Hero Slider · Testemunhos · Search · Scroll Reveal
   ═══════════════════════════════════════════════════════════ */

/* ─── Utils ──────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ══════════════════════════════════════════════════════════
   1. NAVBAR — scroll + hamburger
   ══════════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar     = $('#navbar');
  const hamburger  = $('.navbar__hamburger') || $('#hamburgerBtn');
  const mobileMenu = $('.mobile-menu')       || $('#mobileMenu');
  const menuLinks  = $$('.mobile-menu a');

  if (!navbar) return;

  /* Scroll state */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hamburger toggle */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', open);
    });

    /* Close on link click */
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    /* Botão ✕ dentro do overlay mobile */
  const closeBtn = document.querySelector('.mobile-menu__close');
  if (closeBtn && mobileMenu) {
    closeBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    });
  }
  }

  /* Active nav link based on scroll position */
  const sections = $$('section[id], div[id]');

  function setActiveLink() {
    const scrollY = window.scrollY + 100;
    let current = '';
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollY) current = sec.id;
    });
    $$('.navbar__links a').forEach(a => {
      const href = a.getAttribute('href')?.replace('#', '');
      a.classList.toggle('active', href === current);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
})();


/* ══════════════════════════════════════════════════════════
   2. HERO SLIDER
   ══════════════════════════════════════════════════════════ */
(function initHeroSlider() {
  const slides     = $$('.hero__slide, .slide');
  const indicators = $$('.hero__indicators button, #slideIndicators button');
  const labelEl    = $('.hero__slide-label, #slideLabel');
  const heroContent = $('.hero__content, #heroContent');

  if (!slides.length) return;

  const labels = [
    'Ilha de Moçambique',
    'Praia de Nacala',
    'Monte Namuli',
    'Cultura Local'
  ];

  let current = 0;
  let timer   = null;

  /* Trigger hero content entrance */
  if (heroContent) {
    requestAnimationFrame(() => heroContent.classList.add('loaded'));
  }

  function goToSlide(index) {
    slides[current].classList.remove('active');
    indicators[current]?.classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    indicators[current]?.classList.add('active');
    if (labelEl) labelEl.textContent = labels[current] || '';
  }

  function autoPlay() {
    timer = setInterval(() => goToSlide(current + 1), 5000);
  }

  function resetTimer() {
    clearInterval(timer);
    autoPlay();
  }

  /* Expose globally for inline onclick handlers */
  window.goToSlide = (i) => { goToSlide(i); resetTimer(); };

  /* Keyboard */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { goToSlide(current - 1); resetTimer(); }
    if (e.key === 'ArrowRight') { goToSlide(current + 1); resetTimer(); }
  });

  /* Touch swipe */
  let touchStartX = 0;
  const hero = $('.hero');
  if (hero) {
    hero.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goToSlide(diff > 0 ? current + 1 : current - 1);
        resetTimer();
      }
    });
  }

  autoPlay();
})();


/* ══════════════════════════════════════════════════════════
   3. TESTEMUNHOS
   ══════════════════════════════════════════════════════════ */
(function initTestimonials() {
  const testimonials = [
    {
      quote: '"Nampula superou todas as minhas expectativas. A mistura entre a história viva na Ilha e a serenidade das praias de Nacala criou memórias que guardarei para sempre. É o segredo mais bem guardado de África."',
      name:  'Elena Rodriguez',
      role:  'Travel Photographer, Espanha',
      img:   'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80',
      initials: 'ER'
    },
    {
      quote: '"Nunca pensei que encontraria praias tão pristinas e uma cultura tão autêntica num só lugar. Monte Namuli é uma experiência espiritual que recomendo a qualquer aventureiro."',
      name:  'Thomas Mbeki',
      role:  'Aventureiro, África do Sul',
      img:   null,
      initials: 'TM'
    },
    {
      quote: '"A gastronomia local, a hospitalidade das pessoas e a beleza da Ilha de Moçambique fizeram desta viagem uma das mais memoráveis da minha vida."',
      name:  'Sophie Laurent',
      role:  'Jornalista de Viagens, França',
      img:   'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
      initials: 'SL'
    }
  ];

  const slideEl   = $('#testimonialSlide,  .testimonial-slide');
  const quoteEl   = $('#testimonialQuote');
  const nameEl    = $('#testimonialName');
  const roleEl    = $('#testimonialRole');
  const avatarEl  = $('#testimonialAvatar');
  const dotsEl    = $('#testimonialDots,   .testimonial-dots');
  const prevBtn   = $('#prevBtn');
  const nextBtn   = $('#nextBtn');

  if (!slideEl || !quoteEl) return;

  let current = 0;

  function render(index) {
    const t = testimonials[index];

    slideEl.style.animation = 'none';
    requestAnimationFrame(() => {
      slideEl.style.animation = '';
      slideEl.classList.add('testimonial-slide');

      quoteEl.textContent = t.quote;
      if (nameEl)   nameEl.textContent  = t.name;
      if (roleEl)   roleEl.textContent  = t.role;

      if (avatarEl) {
        avatarEl.innerHTML = t.img
          ? `<img src="${t.img}" alt="${t.name}" loading="lazy" />`
          : `<span>${t.initials}</span>`;
      }

      $$('button', dotsEl).forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
      });
    });
  }

  window.goToTestimonial = (i) => { current = i; render(i); };

  if (prevBtn) prevBtn.addEventListener('click', () => { current = (current - 1 + testimonials.length) % testimonials.length; render(current); });
  if (nextBtn) nextBtn.addEventListener('click', () => { current = (current + 1) % testimonials.length; render(current); });

  render(0);
})();


/* ══════════════════════════════════════════════════════════
   4. SEARCH BAR — destination suggestions
   ══════════════════════════════════════════════════════════ */
(function initSearch() {
  const destInput   = $('#destInput');
  const suggestions = $('#suggestions, .search-suggestions');
  const checkin     = $('#checkinInput');
  const checkout    = $('#checkoutInput');
  const guestsCount = $('#guestsCount');
  const guestsDown  = $('#guestsDown');
  const guestsUp    = $('#guestsUp');
  const searchBtn   = $('#searchBtn');

  const DESTINATIONS = [
    'Ilha de Moçambique',
    'Praia de Nacala',
    'Monte Namuli',
    'Praia das Chocas',
    'Reserva do Niassa',
    'Quirimbas',
    'Cidade de Nampula',
    'Pemba',
    'Angoche'
  ];

  /* Suggestions */
  if (destInput && suggestions) {
    destInput.addEventListener('input', () => {
      const q = destInput.value.trim().toLowerCase();
      if (!q) { suggestions.classList.remove('show'); suggestions.innerHTML = ''; return; }

      const matches = DESTINATIONS.filter(d => d.toLowerCase().includes(q));
      suggestions.innerHTML = matches
        .map(d => `<button type="button">${d}</button>`)
        .join('');

      suggestions.classList.toggle('show', matches.length > 0);

      $$('button', suggestions).forEach(btn => {
        btn.addEventListener('click', () => {
          destInput.value = btn.textContent;
          suggestions.classList.remove('show');
          suggestions.innerHTML = '';
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!destInput.contains(e.target) && !suggestions.contains(e.target)) {
        suggestions.classList.remove('show');
      }
    });
  }

  /* Date min */
  const today = new Date().toISOString().split('T')[0];
  if (checkin)  checkin.min  = today;
  if (checkout) checkout.min = today;
  if (checkin)  checkin.addEventListener('change', () => { if (checkout) checkout.min = checkin.value; });

  /* Guests counter */
  let guests = 2;
  if (guestsDown && guestsUp && guestsCount) {
    guestsDown.addEventListener('click', () => { if (guests > 1) { guests--; guestsCount.textContent = guests; } });
    guestsUp.addEventListener('click',   () => { if (guests < 20) { guests++; guestsCount.textContent = guests; } });
  }

  /* Search button */
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const dest = destInput?.value.trim() || '';
      const ci   = checkin?.value || '';
      const co   = checkout?.value || '';
      if (!dest) { destInput?.focus(); return; }
      // Navigate or handle search — extend here per project needs
      const params = new URLSearchParams({ destino: dest, checkin: ci, checkout: co, hospedes: guests });
      console.log('Search:', params.toString());
      // window.location.href = `/onde-ficar/?${params}`;
    });
  }
})();


/* ══════════════════════════════════════════════════════════
   5. MAPA — local item click
   ══════════════════════════════════════════════════════════ */
(function initMapa() {
  const items   = $$('.local-item');
  const iframes = {
    'Cidade de Nampula':   'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d966936.8027480163!2d38.40977!3d-15.11646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7e5b61b1abc91%3A0x57cd62c5fb3f5dd8!2sNampula%2C+Mozambique!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s',
    'Ilha de Moçambique':  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15024.6!2d40.7350!3d-15.0280!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7f0e9d6000001%3A0x1!2sIlha+de+Mo%C3%A7ambique!5e0!3m2!1spt!2smz!4v1699999999!5m2!1spt!2smz',
    'Nacala':              'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30000!2d40.6740!3d-14.5420!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7d0000000001%3A0x2!2sNacala%2C+Mozambique!5e0!3m2!1spt!2smz!4v1699999999!5m2!1spt!2smz',
    'Monte Namuli':        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30000!2d37.0380!3d-15.3750!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7b0000000001%3A0x3!2sMonte+Namuli%2C+Mozambique!5e0!3m2!1spt!2smz!4v1699999999!5m2!1spt!2smz',
  };

  const iframe = $('.mapa-embed iframe');
  if (!items.length || !iframe) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const name = item.querySelector('strong')?.textContent;
      if (name && iframes[name]) {
        iframe.src = iframes[name];
      }
    });
  });
})();


/* ══════════════════════════════════════════════════════════
   6. SCROLL REVEAL
   ══════════════════════════════════════════════════════════ */
(function initScrollReveal() {
  const revealEls = $$('.reveal');
  if (!revealEls.length || !('IntersectionObserver' in window)) {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();


/* ══════════════════════════════════════════════════════════
   7. SMOOTH SCROLL para âncoras
   ══════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-h') || '72', 10);
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });
})();