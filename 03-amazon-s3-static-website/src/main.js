// OPERATION CLOUD VAULT — entry point.
import { createRouter } from './router.js';
import { initLayout, setActiveNav, setMenuOpen } from './components/layout.js';
import { initLightbox } from './components/lightbox.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderDirectory } from './pages/directory.js';
import { renderProfile } from './pages/profile.js';
import { renderRecords } from './pages/records.js';
import { renderAbout } from './pages/about.js';
import { renderNotFound } from './pages/notfound.js';

const main = document.getElementById('main');

// Which top-level nav item is highlighted for each route head.
const SECTION = { dashboard: 'dashboard', directory: 'directory', profile: 'directory', records: 'records', about: 'about' };

const router = createRouter(
  {
    dashboard: () => renderDashboard(main),
    directory: (route) => renderDirectory(main, route),
    profile: (route) => renderProfile(main, route),
    records: () => renderRecords(main),
    about: () => renderAbout(main),
    '*': () => renderNotFound(main),
  },
  {
    onNavigate({ head, samePage }) {
      setActiveNav(SECTION[head] || '');
      setMenuOpen(false);
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' });
    },
  },
);

initLayout();
initLightbox();
router.start();
