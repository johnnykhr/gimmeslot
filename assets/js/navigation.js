(() => {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  // Keep older article templates aligned with the current brand assets.
  const logo = nav.querySelector('.site-logo img');
  if (logo && logo.getAttribute('src') === '/assets/images/brand/logo.png') {
    logo.setAttribute('src', '/assets/images/brand/gs-logo-horizontal.webp');
  }
  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon && favicon.getAttribute('href') === '/assets/images/home/mascot.webp') {
    favicon.setAttribute('href', '/assets/images/brand/gs-logo-favicon.webp');
  }
  const toggle = nav.querySelector('.site-toggle');
  const links = nav.querySelectorAll('.site-links a');
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('span').textContent = open ? 'Close' : 'Menu';
    toggle.querySelector('path').setAttribute('d', open ? 'M3 3L17 17M17 3L3 17' : 'M1 4H19M1 10H19M1 16H19');
  };
  function updateCurrent() {
    for (const link of links) {
      const active = link.hash ? location.pathname === '/' && link.hash === location.hash
        : /^\/(guides|news)\//.test(location.pathname);
      if (active) link.setAttribute('aria-current', link.hash ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    }
  }
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 850px)').addEventListener('change', () => setOpen(false));
  window.addEventListener('hashchange', updateCurrent);
  window.addEventListener('pageshow', () => setOpen(false));
  updateCurrent();
  nav.classList.add('ready');
})();
