import { CRIMINALS, STATS, PLACEHOLDER_IMAGE } from '../data/criminals.js';
import { esc, icon, highlight, normalise, pad2, availabilityBadge, profileHref } from '../components/ui.js';
import { replaceQuery } from '../router.js';

const DEFAULTS = { q: '', filter: 'all', sort: 'az', view: 'cards' };
const FILTERS = ['all', 'detailed', 'pending'];
const SORTS = ['az', 'za'];
const VIEWS = ['cards', 'table'];

let lastDirectoryHash = '#/directory';
export const getDirectoryHref = () => lastDirectoryHash;

function readState(query) {
  const pick = (key, allowed) => (allowed.includes(query.get(key)) ? query.get(key) : DEFAULTS[key]);
  return {
    q: (query.get('q') || '').slice(0, 80),
    filter: pick('filter', FILTERS),
    sort: pick('sort', SORTS),
    view: pick('view', VIEWS),
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  for (const key of Object.keys(DEFAULTS)) {
    if (state[key] && state[key] !== DEFAULTS[key]) params.set(key, state[key]);
  }
  replaceQuery('/directory', params);
  const qs = params.toString();
  lastDirectoryHash = `#/directory${qs ? `?${qs}` : ''}`;
}

/** Pure filtering — exported so it can be unit-checked. */
export function filterCriminals({ q, filter, sort }) {
  const nq = normalise(q);
  const list = CRIMINALS.filter((c) => {
    if (filter !== 'all' && c.status !== filter) return false;
    if (!nq) return true;
    return normalise(c.name).includes(nq) || (c.caseRef && normalise(c.caseRef).includes(nq));
  });
  list.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
  if (sort === 'za') list.reverse();
  return list;
}

function cardHTML(c, q) {
  const detailed = c.status === 'detailed';
  const media = detailed
    ? `<div class="card__media"><img src="${esc(c.dossier.image)}" alt="${esc(c.dossier.imageAlt)}" width="${c.dossier.imageWidth}" height="${c.dossier.imageHeight}" loading="lazy" decoding="async"></div>`
    : `<div class="card__media card__media--placeholder"><img src="${PLACEHOLDER_IMAGE}" alt="Classified silhouette — no photograph on file" width="300" height="360" loading="lazy"></div>`;
  return `
    <a class="card ${detailed ? 'is-detailed' : ''}" href="${profileHref(c)}" aria-label="View profile: ${esc(c.name)}">
      <div style="position:relative">
        ${media}
        <span class="card__index">IDX-${pad2(c.index)}</span>
        ${detailed ? '<span class="card__flag badge badge--solid-red">High Risk</span>' : ''}
      </div>
      <div class="card__body">
        <h2 class="card__name">${highlight(c.name, q)}</h2>
        <div class="card__rows">
          <div class="card__row"><span>Case Ref</span><span class="${c.caseRef ? '' : 'is-none'}">${c.caseRef ? highlight(c.caseRef, q) : 'Not on file'}</span></div>
          <div class="card__row"><span>Folder</span><span>${esc(c.folder)}</span></div>
        </div>
        <div class="card__foot">
          ${availabilityBadge(c)}
          <span class="card__cta">View Profile <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </a>`;
}

function tableHTML(list, q) {
  return `
    <div class="table-wrap">
      <table class="table">
        <thead><tr>
          <th scope="col">Idx</th><th scope="col">Criminal Name</th><th scope="col">Profile Reference</th>
          <th scope="col">Archive Folder</th><th scope="col">Availability</th><th scope="col"><span class="visually-hidden">Action</span></th>
        </tr></thead>
        <tbody>
          ${list.map((c) => `
            <tr data-href="${profileHref(c)}">
              <td class="t-mono t-dim">${pad2(c.index)}</td>
              <td class="t-name">${highlight(c.name, q)}</td>
              <td class="t-mono ${c.caseRef ? '' : 't-dim'}">${c.caseRef ? highlight(c.caseRef, q) : '—'}</td>
              <td class="t-mono">criminal-profiles/${esc(c.folder)}</td>
              <td>${availabilityBadge(c)}</td>
              <td><a class="t-link" href="${profileHref(c)}">View Profile →</a></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

export function renderDirectory(main, route) {
  document.title = 'Criminal Directory — Operation Cloud Vault';
  const state = readState(route.query);
  writeState(state);

  main.innerHTML = `
  <section class="page">
    <header class="page-head">
      <div>
        <p class="eyebrow">Archive Index · criminal-profiles/</p>
        <h1 class="page-head__title">Criminal Intelligence Directory</h1>
        <p class="page-head__lead">All ${STATS.total} criminal records catalogued in the archive. Search by name or case reference.</p>
      </div>
      <div class="page-head__aside">
        <span class="badge badge--red">${STATS.detailed} detailed</span>
        <span class="badge badge--amber">${STATS.pending} pending</span>
      </div>
    </header>

    <form class="panel toolbar" role="search" data-toolbar onsubmit="return false">
      <div class="search">
        ${icon('search', 'search__icon')}
        <label class="visually-hidden" for="dir-search">Search by criminal name or case reference</label>
        <input class="search__input" id="dir-search" type="search" autocomplete="off" spellcheck="false"
          placeholder="Search name or case reference (e.g. CR-1985-0427)" value="${esc(state.q)}" data-search>
        <button class="search__clear" type="button" data-clear aria-label="Clear search" ${state.q ? '' : 'hidden'}>✕</button>
      </div>
      <div class="segmented" role="group" aria-label="Filter by profile availability" data-filter>
        <button type="button" data-value="all">All<span class="count">${STATS.total}</span></button>
        <button type="button" data-value="detailed">Detailed<span class="count">${STATS.detailed}</span></button>
        <button type="button" data-value="pending">Pending<span class="count">${STATS.pending}</span></button>
      </div>
      <label class="visually-hidden" for="dir-sort">Sort order</label>
      <select class="select" id="dir-sort" data-sort>
        <option value="az">Sort: A → Z</option>
        <option value="za">Sort: Z → A</option>
      </select>
      <button class="btn" type="button" data-reset>Reset Filters</button>
    </form>

    <div class="results-bar">
      <p class="results-bar__count" data-count aria-live="polite"></p>
      <div class="segmented" role="group" aria-label="Display mode" data-view>
        <button type="button" data-value="cards" aria-label="Card view">${icon('grid', '')}<span class="visually-hidden">Cards</span></button>
        <button type="button" data-value="table" aria-label="Table view">${icon('list', '')}<span class="visually-hidden">Table</span></button>
      </div>
    </div>

    <div data-results></div>
  </section>`;

  const $ = (sel) => main.querySelector(sel);
  const input = $('[data-search]');
  const clearBtn = $('[data-clear]');
  const sortSel = $('[data-sort]');
  const results = $('[data-results]');
  const count = $('[data-count]');

  function syncControls() {
    main.querySelectorAll('[data-filter] button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === state.filter)));
    main.querySelectorAll('[data-view] button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === state.view)));
    sortSel.value = state.sort;
    clearBtn.hidden = !state.q;
  }

  function renderResults() {
    const list = filterCriminals(state);
    count.innerHTML = `Showing <strong>${list.length}</strong> of ${STATS.total} records`;
    if (!list.length) {
      results.innerHTML = `
        <div class="empty">
          <p class="empty__title">NO MATCHING RECORDS</p>
          <p>No criminal name or case reference matches “${esc(state.q)}”${state.filter !== 'all' ? ` in <strong>${esc(state.filter)}</strong> profiles` : ''}.</p>
          <button class="btn" type="button" data-reset>Reset Filters</button>
        </div>`;
      return;
    }
    results.innerHTML = state.view === 'table'
      ? tableHTML(list, state.q)
      : `<div class="cards">${list.map((c) => cardHTML(c, state.q)).join('')}</div>`;
  }

  function update(patch) {
    Object.assign(state, patch);
    writeState(state);
    syncControls();
    renderResults();
  }

  input.addEventListener('input', () => update({ q: input.value.slice(0, 80) }));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value) { e.stopPropagation(); input.value = ''; update({ q: '' }); }
  });
  clearBtn.addEventListener('click', () => { input.value = ''; update({ q: '' }); input.focus(); });
  sortSel.addEventListener('change', () => update({ sort: sortSel.value }));
  $('[data-filter]').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-value]');
    if (b) update({ filter: b.dataset.value });
  });
  $('[data-view]').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-value]');
    if (b) update({ view: b.dataset.value });
  });
  main.addEventListener('click', (e) => {
    if (e.target.closest('[data-reset]')) {
      input.value = '';
      update({ ...DEFAULTS, view: state.view });
      return;
    }
    // Whole table row is clickable; the explicit link inside it still works on its own.
    const row = e.target.closest('tr[data-href]');
    if (row && !e.target.closest('a')) window.location.hash = row.dataset.href;
  });

  syncControls();
  renderResults();
}
