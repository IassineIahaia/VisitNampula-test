/* ═══════════════════════════════════════════════════════════
   Visit Nampula — components.js
   Injector de Navbar e Footer via fetch()
   ═══════════════════════════════════════════════════════════ */

(function () {

  /* ─── 1. ROOT path ─────────────────────────────────────── */
  function getRoot() {
    const parts = window.location.pathname
      .replace(/^\//, '')
      .split('/')
      .filter(Boolean);
    const depth = (parts.length > 0 && parts[parts.length - 1].includes('.'))
      ? parts.length - 1
      : parts.length;
    return depth === 0 ? '' : '../'.repeat(depth);
  }

  const ROOT = getRoot();

  /* ─── 2. Fetch helper ──────────────────────────────────── */
  function loadComponent(url, slotId) {
    return fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error('Erro ao carregar ' + url + ' (' + res.status + ')');
        return res.text();
      })
      .then(function (html) {
        const slot = document.getElementById(slotId);
        if (slot) slot.innerHTML = html;
      })
      .catch(function (err) {
        console.warn('[components.js]', err.message);
      });
  }

  /* ─── 3. Marcar link activo ────────────────────────────── */
  function markActiveLink() {
    const page = document.body.dataset.page || '';
    if (!page || page === 'home') return;
    const allLinks = document.querySelectorAll(
      '.navbar__links a, .navbar__dropdown-menu a, .mobile-menu__nav a'
    );
    allLinks.forEach(function (a) {
      const href = a.getAttribute('href') || '';
      const normalized = href.replace(/^(\.\.\/)+/, '').replace(/^\//, '');
      if (normalized.startsWith(page + '/') || normalized === page + '/index.html') {
        a.classList.add('active');
      }
    });
  }

  /* ─── 4. Inicializar navbar ─────────────────────────────── */
  function initNavbarBehavior() {
    const navbar     = document.getElementById('navbar');
    const hamburger  = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeBtn   = document.getElementById('mobileMenuClose');

    if (!navbar) return;

    /* Scroll → classe .scrolled */
    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ── Abrir menu ── */
    function openMenu() {
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(function () { if (closeBtn) closeBtn.focus(); }, 420);
    }

    /* ── Fechar menu ── */
    function closeMenu() {
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
      /* Fechar todos os acordeões */
      document.querySelectorAll('.mobile-menu__sub.open').forEach(function (sub) {
        sub.classList.remove('open');
      });
      document.querySelectorAll('.mobile-menu__section[aria-expanded="true"]').forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'false');
      });
    }

    if (hamburger) hamburger.addEventListener('click', openMenu);
    if (closeBtn)  closeBtn.addEventListener('click', closeMenu);

    /* Fechar com Escape */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });

    /* Fechar ao navegar para um link */
    document.querySelectorAll('.mobile-menu__sub a, .mobile-menu__link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    /* ── Acordeão dos grupos ── */
    document.querySelectorAll('.mobile-menu__section').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetId = btn.getAttribute('aria-controls');
        const sub = document.getElementById(targetId);
        const isOpen = btn.getAttribute('aria-expanded') === 'true';

        /* Fechar todos os outros grupos */
        document.querySelectorAll('.mobile-menu__section').forEach(function (b) {
          if (b !== btn) {
            b.setAttribute('aria-expanded', 'false');
            const s = document.getElementById(b.getAttribute('aria-controls'));
            if (s) s.classList.remove('open');
          }
        });

        /* Alternar o grupo actual */
        btn.setAttribute('aria-expanded', String(!isOpen));
        if (sub) sub.classList.toggle('open', !isOpen);
      });
    });
  }

  /* ─── 5. Ano no footer ─────────────────────────────────── */
  function setFooterYear() {
    const el = document.getElementById('footerYear');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ─── 6. Corrigir caminhos relativos ────────────────────── */
  function fixRelativePaths(slotId) {
    if (!ROOT) return;
    const slot = document.getElementById(slotId);
    if (!slot) return;
    slot.querySelectorAll('a[href]').forEach(function (a) {
      const href = a.getAttribute('href');
      if (href && !href.startsWith('/') && !href.startsWith('http') &&
          !href.startsWith('#') && !href.startsWith('mailto') &&
          !href.startsWith('tel')) {
        a.setAttribute('href', ROOT + href);
      }
    });
    slot.querySelectorAll('img[src]').forEach(function (img) {
      const src = img.getAttribute('src');
      if (src && !src.startsWith('/') && !src.startsWith('http') &&
          !src.startsWith('data:')) {
        img.setAttribute('src', ROOT + src);
      }
    });
  }

  /* ─── 7. Carregar componentes ───────────────────────────── */
  const navbarUrl = ROOT + 'components/navbar.html';
  const footerUrl = ROOT + 'components/footer.html';

  Promise.all([
    loadComponent(navbarUrl, 'navbar-slot'),
    loadComponent(footerUrl, 'footer-slot')
  ]).then(function () {
    fixRelativePaths('navbar-slot');
    fixRelativePaths('footer-slot');
    markActiveLink();
    initNavbarBehavior();
    setFooterYear();
    document.dispatchEvent(new CustomEvent('components:ready', {
      detail: { root: ROOT }
    }));
  });

})();