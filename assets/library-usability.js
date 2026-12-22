/* Accessible mobile navigation and back-to-top utility. */
(() => {
  'use strict';
  const libraryBase = (() => {
    const src = document.currentScript && document.currentScript.src;
    if (src) return new URL(src, window.location.href).pathname.replace(/assets\/library-usability\.js$/, '');
    return '/grand-library-of-the-realms/';
  })();

  /* Apply the shared sapphire-blue visual identity across every Library page. */
  const themeLink = document.createElement('link');
  themeLink.rel = 'stylesheet';
  themeLink.href = libraryBase + 'assets/library-blue-theme.css';
  document.head.appendChild(themeLink);
  const readerContrastLink = document.createElement('link');
  readerContrastLink.rel = 'stylesheet';
  readerContrastLink.href = libraryBase + 'assets/book-legibility.css';
  document.head.appendChild(readerContrastLink);

  const setupNavigation = () => {
    const header = document.querySelector('header');
    if (!header) return;
    let nav = header.querySelector('nav[aria-label="Main navigation"], nav.nav-links, nav.nav, nav');
    if (!nav) {
      nav = document.createElement('nav');
      nav.setAttribute('aria-label', 'Main navigation');
      nav.innerHTML =
        '<a href="' + libraryBase + 'index.html">Home</a>' +
        '<a href="' + libraryBase + 'departments/grand-atrium.html">Find Your Way</a>' +
        '<a href="' + libraryBase + 'index.html#departments">Departments</a>' +
        '<a href="' + libraryBase + 'catalogue/index.html">Catalogue</a>' +
        '<a href="' + libraryBase + 'characters/index.html">Characters</a>';
      header.appendChild(nav);
    }
    if (nav.dataset.libraryEnhanced === 'true') return;
    nav.dataset.libraryEnhanced = 'true';
    nav.classList.add('library-nav-collapsible');
    if (!nav.id) nav.id = 'library-main-navigation';
    if (!nav.hasAttribute('aria-label')) nav.setAttribute('aria-label', 'Main navigation');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'library-mobile-menu-button';
    button.setAttribute('aria-controls', nav.id);
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = '<span aria-hidden="true">☰</span><span>Menu</span>';
    const setMenuOpen = open => {
      button.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      button.querySelector('span:last-child').textContent = open ? 'Close menu' : 'Menu';
    };
    button.addEventListener('click', () => setMenuOpen(button.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => {
      if (event.target.closest('a[href]') && button.getAttribute('aria-expanded') === 'true') setMenuOpen(false);
    });
    const closeOnEscape = event => {
      if (event.key !== 'Escape' || button.getAttribute('aria-expanded') !== 'true') return;
      event.preventDefault();
      setMenuOpen(false);
      button.focus();
    };
    button.addEventListener('keydown', closeOnEscape);
    nav.addEventListener('keydown', closeOnEscape);
    nav.parentNode.insertBefore(button, nav);
    const desktop = window.matchMedia('(min-width: 761px)');
    const resetForViewport = () => {
      if (desktop.matches) {
        setMenuOpen(false);
      }
    };
    if (desktop.addEventListener) desktop.addEventListener('change', resetForViewport);
    else if (desktop.addListener) desktop.addListener(resetForViewport);
  };
  const setupFieldIndexes = () => {
    document.querySelectorAll('details.field-index').forEach(index => {
      index.addEventListener('click', event => {
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href^="#"]');
        if (link && index.contains(link) && window.matchMedia('(max-width: 760px)').matches) index.open = false;
      });
      index.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !index.open) return;
        event.preventDefault();
        index.open = false;
        const summary = index.querySelector('summary');
        if (summary) summary.focus();
      });
    });
  };
  const setupBackToTop = () => {
    if (document.querySelector('.library-back-to-top')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'library-back-to-top';
    button.setAttribute('aria-label', 'Back to top');
    button.title = 'Back to top';
    button.innerHTML = '<span aria-hidden="true">↑</span><span class="library-back-to-top-label"> Top</span>';
    button.addEventListener('click', () => {
      const firstHeaderLink = document.querySelector('header a[href]');
      if (document.activeElement === button && firstHeaderLink) firstHeaderLink.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    document.body.appendChild(button);
    let ticking = false;
    const update = () => {
      button.classList.toggle('is-visible', window.scrollY > 500);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  };
  const recordVisit = () => {
    try {
      const key = 'grand-library:visited-pages';
      const stored = JSON.parse(localStorage.getItem(key) || '[]');
      const history = Array.isArray(stored) ? stored : [];
      const page = { title: document.title.replace(/\s*\|\s*(?:The )?Grand Library(?: of the Realms)?$/, ''), url: location.pathname, visitedAt: new Date().toISOString() };
      localStorage.setItem(key, JSON.stringify([page, ...history.filter(item => item && item.url !== page.url)].slice(0, 20)));
    } catch (error) {}
  };
  const init = () => { recordVisit(); setupNavigation(); setupFieldIndexes(); setupBackToTop(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
