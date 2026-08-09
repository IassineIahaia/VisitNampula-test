/* ═══════════════════════════════════════════════════════════
   Visit Nampula — main.js
   Navbar · Hero Slider · Testemunhos · Search · Mapa · Reveal
   Dados reais do Roteiro Turístico de Nampula
   ═══════════════════════════════════════════════════════════ */

/* ─── Utils ──────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ══════════════════════════════════════════════════════════
   1. NAVBAR — scroll + hamburger
   ══════════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburgerBtn');
  const mobileMenu = $('#mobileMenu');

  if (!navbar) return;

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

    /* Fechar com botão ✕ */
    const closeBtn = $('#mobileMenuClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
      });
    }

    /* Fechar ao clicar num link */
    $$('.mobile-menu__sub a, .mobile-menu__link, .mobile-menu__cta').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    /* Fechar com Escape */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    /* Acordeão mobile */
    $$('.mobile-menu__section').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('aria-controls');
        const sub = document.getElementById(targetId);
        const isOpen = btn.getAttribute('aria-expanded') === 'true';

        /* Fechar todos */
        $$('.mobile-menu__section').forEach(b => {
          if (b !== btn) {
            b.setAttribute('aria-expanded', 'false');
            const s = document.getElementById(b.getAttribute('aria-controls'));
            if (s) s.classList.remove('open');
          }
        });

        /* Alternar actual */
        btn.setAttribute('aria-expanded', String(!isOpen));
        if (sub) sub.classList.toggle('open', !isOpen);
      });
    });
  }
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

  /* Labels reais dos slides */
  const labels = [
    'Ilha de Moçambique — Património UNESCO',
    'Praia de Nacala — Baía Turquesa',
    'Montes Nairuco — Aventura Sagrada',
    'Cultura Local — Povo Macua'
  ];

  let current = 0;
  let timer   = null;

  if (heroContent) {
    requestAnimationFrame(() => heroContent.classList.add('loaded'));
  }

  function goToSlide(index) {
    slides[current]?.classList.remove('active');
    indicators[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    indicators[current]?.classList.add('active');
    if (labelEl) labelEl.textContent = labels[current] || '';
  }

  function autoPlay() {
    timer = setInterval(() => goToSlide(current + 1), 5000);
  }

  function resetTimer() { clearInterval(timer); autoPlay(); }

  window.goToSlide = (i) => { goToSlide(i); resetTimer(); };

  /* Teclado */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { goToSlide(current - 1); resetTimer(); }
    if (e.key === 'ArrowRight') { goToSlide(current + 1); resetTimer(); }
  });

  /* Swipe touch */
  let touchStartX = 0;
  const hero = $('.hero');
  if (hero) {
    hero.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goToSlide(diff > 0 ? current + 1 : current - 1); resetTimer(); }
    });
  }

  autoPlay();
})();


/* ══════════════════════════════════════════════════════════
   3. TESTEMUNHOS — pessoas reais ligadas a Nampula
   ══════════════════════════════════════════════════════════ */
(function initTestimonials() {

  const testimonials = [
    {
      quote: '"Nampula é uma terra que surpreende. A diversidade cultural do povo Macua, a grandiosidade da Ilha de Moçambique e a hospitalidade das comunidades locais tornam esta província num destino único em África."',
      name:     'Jamila Sara Hassane',
      role:     'Directora Provincial de Turismo de Nampula',
      img:      './images/jamila.jpeg',
      initials: 'JH'
    },
    {
      quote: '"A Gala de Turismo de Moçambique 2026 em Nampula é um marco histórico. Pela primeira vez, o norte do país recebe o maior fórum de turismo e investimento da região — um reconhecimento do potencial imenso desta província."',
      name:     'Organização Gala de Turismo 2026',
      role:     'Fórum de Turismo · 3–6 Junho 2026 · Nampula',
      img:      '',
      initials: 'GT'
    },
    {
      quote: '"O Ossimba Beach Lodge em Nacala é simplesmente deslumbrante. Acordar com o som das ondas do Oceano Índico e mergulhar em águas cristalinas com recifes de coral intactos — isto é o turismo que Moçambique tem para oferecer."',
      name:     'Hóspede Internacional',
      role:     'Ossimba Beach Lodge, Nacala',
      img:      '',
      initials: 'HI'
    }
  ];

  const slideEl  = $('#testimonialSlide,  .testimonial-slide');
  const quoteEl  = $('#testimonialQuote');
  const nameEl   = $('#testimonialName');
  const roleEl   = $('#testimonialRole');
  const avatarEl = $('#testimonialAvatar');
  const dotsEl   = $('#testimonialDots,   .testimonial-dots');
  const prevBtn  = $('#prevBtn');
  const nextBtn  = $('#nextBtn');

  if (!slideEl || !quoteEl) return;

  let current = 0;
  let autoTimer = null;

  function render(index) {
    const t = testimonials[index];

    /* Reset animação */
    slideEl.style.animation = 'none';
    requestAnimationFrame(() => {
      slideEl.style.animation = '';

      quoteEl.textContent = t.quote;
      if (nameEl)   nameEl.textContent = t.name;
      if (roleEl)   roleEl.textContent = t.role;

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

  function goTo(i) {
    current = (i + testimonials.length) % testimonials.length;
    render(current);
  }

  window.goToTestimonial = (i) => { goTo(i); clearInterval(autoTimer); };

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); clearInterval(autoTimer); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); clearInterval(autoTimer); });

  /* Auto-avanço */
  autoTimer = setInterval(() => goTo(current + 1), 7000);

  render(0);
})();


/* ══════════════════════════════════════════════════════════
   4. SEARCH BAR — destinos reais do roteiro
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

  /* ── Destinos reais do Roteiro Turístico de Nampula ─── */
  const DESTINATIONS = [
    /* Destinos principais */
    'Ilha de Moçambique',
    'Nacala',
    'Baía de Nacala',
    'Mossuril',
    'Chocas Mar',
    'Angoche',
    'Moma',
    'Montes Nairuco',
    'Arquipélago das Quirimbas',
    'Reserva do Niassa',
    'Cidade de Nampula',
    /* Praias reais */
    'Praia das Chocas Mar',
    'Praia da Carrusca',
    'Praia de Cabaceira',
    'Praia de Fernão Veloso',
    'Praia de Quissimajulo',
    'Praia do Farol',
    /* Hotéis / Lodges */
    'Coral Lodge',
    'Ossimba Beach Lodge',
    'Nuarro Lodge',
    'Kwalala Lodge',
    'Nuru Lodge',
    'Grand Plaza Hotel',
    'Hotel Milénio',
    'Hotel H2K',
    /* Rota de cidade */
    'Praça da Liberdade',
    'Museu Nacional de Etnologia',
    'Museu Militar',
    'Sé Catedral Nossa Srª de Fátima',
    'Namicopo'
  ];

  if (destInput && suggestions) {
    destInput.addEventListener('input', () => {
      const q = destInput.value.trim().toLowerCase();
      if (!q) { suggestions.classList.remove('show'); suggestions.innerHTML = ''; return; }

      const matches = DESTINATIONS.filter(d => d.toLowerCase().includes(q)).slice(0, 7);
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

    document.addEventListener('click', e => {
      if (!destInput.contains(e.target) && !suggestions.contains(e.target)) {
        suggestions.classList.remove('show');
      }
    });
  }

  /* Datas mínimas */
  const today = new Date().toISOString().split('T')[0];
  if (checkin)  checkin.min  = today;
  if (checkout) checkout.min = today;
  if (checkin)  checkin.addEventListener('change', () => {
    if (checkout) checkout.min = checkin.value || today;
  });

  /* Counter hóspedes */
  let guests = 2;
  if (guestsDown && guestsUp && guestsCount) {
    guestsDown.addEventListener('click', () => { if (guests > 1)  { guests--; guestsCount.textContent = guests; } });
    guestsUp.addEventListener('click',   () => { if (guests < 20) { guests++; guestsCount.textContent = guests; } });
  }

  /* Botão pesquisar */
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const dest = destInput?.value.trim() || '';
      const ci   = checkin?.value  || '';
      const co   = checkout?.value || '';
      if (!dest) { destInput?.focus(); return; }
      const params = new URLSearchParams({ destino: dest, checkin: ci, checkout: co, hospedes: guests });
      window.location.href = `/onde-ficar/?${params}`;
    });
  }
})();


/* ══════════════════════════════════════════════════════════
   5. MAPA — locais reais do roteiro com coordenadas
   ══════════════════════════════════════════════════════════ */
(function initMapa() {
  const items  = $$('.local-item');
  const iframe = $('.mapa-embed iframe');
  if (!items.length || !iframe) return;

  /* Coordenadas reais dos destinos do roteiro */
  const MAPS = {
    'Cidade de Nampula': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119577.4!2d39.2184!3d-15.1165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7e5b61b1abc91%3A0x57cd62c5fb3f5dd8!2sNampula%2C+Mozambique!5e0!3m2!1spt!2smz!4v1699999999999',
    'Ilha de Moçambique': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15024.6!2d40.7350!3d-15.0280!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c73f96baf00001%3A0xabc!2sIlha+de+Mo%C3%A7ambique!5e0!3m2!1spt!2smz!4v1699999999',
    'Nacala':             'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60000!2d40.6740!3d-14.5420!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7d3000000001%3A0x2!2sNacala%2C+Mozambique!5e0!3m2!1spt!2smz!4v1699999999',
    'Monte Namuli':       'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60000!2d37.0380!3d-15.3750!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7b0000000001%3A0x3!2sMonte+Namuli%2C+Mozambique!5e0!3m2!1spt!2smz!4v1699999999',
    'Montes Nairuco':     'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30000!2d39.2600!3d-15.0900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c7e5000000001%3A0x4!2sMontes+Nairuco%2C+Nampula!5e0!3m2!1spt!2smz!4v1699999999',
    'Angoche':            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60000!2d39.9070!3d-16.2330!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c6f0000000001%3A0x5!2sAngoche%2C+Mozambique!5e0!3m2!1spt!2smz!4v1699999999',
    'Mossuril':           'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30000!2d40.7100!3d-14.9800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18c73f000000001%3A0x6!2sMossuril%2C+Mozambique!5e0!3m2!1spt!2smz!4v1699999999',
  };

  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const name = item.querySelector('strong')?.textContent?.trim();
      if (name && MAPS[name]) {
        iframe.src = MAPS[name];
      }
    });
  });
})();


/* ══════════════════════════════════════════════════════════
   6. SCROLL REVEAL
   ══════════════════════════════════════════════════════════ */
(function initScrollReveal() {
  const revealEls = $$('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        /* Delay escalonado com base em classe */
        const el = entry.target;
        let delay = 0;
        if (el.classList.contains('reveal-delay-2')) delay = 120;
        if (el.classList.contains('reveal-delay-3')) delay = 200;
        if (el.classList.contains('reveal-delay-4')) delay = 300;

        setTimeout(() => el.classList.add('visible'), delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();


/* ══════════════════════════════════════════════════════════
   7. SMOOTH SCROLL para âncoras
   ══════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--navbar-h') || '72', 10
      );
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });
})();


/* ══════════════════════════════════════════════════════════
   8. BACK TO TOP
   ══════════════════════════════════════════════════════════ */
(function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  btn.textContent = 'keyboard_arrow_up';
  btn.style.fontFamily = "'Material Symbols Outlined'";
  btn.style.fontSize   = '22px';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();