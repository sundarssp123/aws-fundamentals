// App shell behaviour: active nav state, mobile menu, skip link.

const nav = () => document.getElementById('primary-nav');
const toggle = () => document.querySelector('.nav-toggle');

export function setMenuOpen(open) {
  const n = nav();
  const t = toggle();
  if (!n || !t) return;
  n.classList.toggle('is-open', open);
  t.setAttribute('aria-expanded', String(open));
  t.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

export function initLayout() {
  toggle()?.addEventListener('click', () => {
    setMenuOpen(toggle().getAttribute('aria-expanded') !== 'true');
  });

  // Close the mobile menu when a link is chosen, on Escape, or when clicking outside.
  nav()?.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenuOpen(false);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#topbar')) setMenuOpen(false);
  });
  window.matchMedia('(min-width: 1061px)').addEventListener('change', (mq) => {
    if (mq.matches) setMenuOpen(false);
  });

  // Skip link uses JS focus instead of an in-page #anchor so it never clashes with hash routing.
  document.querySelector('[data-skip]')?.addEventListener('click', () => {
    document.getElementById('main')?.focus();
  });
}

export function setActiveNav(section) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const active = link.dataset.nav === section;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
