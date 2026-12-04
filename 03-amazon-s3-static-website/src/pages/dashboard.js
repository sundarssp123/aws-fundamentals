import { ARCHIVE, CRIMINALS, STATS } from '../data/criminals.js';
import { SIMULATED_ACTIVITY } from '../data/activity.js';
import { esc, icon, profileHref } from '../components/ui.js';

const TONE = { red: 'badge--red', amber: 'badge--amber', neutral: '' };

export function renderDashboard(main) {
  document.title = 'Dashboard — Operation Cloud Vault';
  const detailed = CRIMINALS.filter((c) => c.status === 'detailed');
  const coverage = Math.round((STATS.detailed / STATS.total) * 1000) / 10;

  main.innerHTML = `
  <section class="page">
    <header class="page-head">
      <div>
        <p class="eyebrow">Command Overview</p>
        <h1 class="page-head__title">Criminal Intelligence Overview</h1>
        <p class="page-head__lead">Centralized investigation records and criminal intelligence archive.</p>
      </div>
      <div class="page-head__aside">
        <a class="btn btn--primary" href="#/directory">${icon('search', '')} Search Directory</a>
      </div>
    </header>

    <div class="stats">
      <article class="panel stat corner-marks" style="--accent: var(--red-2)">
        ${icon('users', 'stat__icon')}
        <p class="stat__label">Total Criminal Records</p>
        <p class="stat__value">${STATS.total}</p>
        <p class="stat__foot">Folders under <span class="mono">criminal-profiles/</span></p>
      </article>
      <article class="panel stat" style="--accent: var(--red-2)">
        ${icon('file', 'stat__icon')}
        <p class="stat__label">Detailed Profiles Available</p>
        <p class="stat__value">${STATS.detailed}</p>
        <p class="stat__foot">Full dossier with identification sheet</p>
      </article>
      <article class="panel stat" style="--accent: var(--amber)">
        ${icon('clock', 'stat__icon')}
        <p class="stat__label">Pending Profile Details</p>
        <p class="stat__value">${STATS.pending}</p>
        <p class="stat__foot">Awaiting investigation records</p>
      </article>
      <article class="panel stat" style="--accent: var(--amber)">
        ${icon('database', 'stat__icon')}
        <p class="stat__label">Archive Status</p>
        <p class="stat__value stat__value--text">DEMO DATABASE</p>
        <p class="stat__foot">Fictional data · static local dataset</p>
      </article>
    </div>

    <div class="dash-grid">
      <div class="dash-col">
        <section class="panel" aria-labelledby="pri-title">
          <div class="panel__head">
            <h2 class="panel__title" id="pri-title">Priority Dossiers</h2>
            <span class="badge badge--solid-red">High Risk</span>
          </div>
          <div class="panel__body">
            <div class="priority">
              ${detailed.map((c) => `
                <a class="priority__card" href="${profileHref(c)}" aria-label="Open dossier: ${esc(c.name)}">
                  <div class="priority__media">
                    <img src="${esc(c.dossier.image)}" alt="${esc(c.dossier.imageAlt)}" width="${c.dossier.imageWidth}" height="${c.dossier.imageHeight}" loading="lazy" decoding="async">
                  </div>
                  <div class="priority__body">
                    <h3 class="priority__name">${esc(c.name)}</h3>
                    <div class="priority__meta">
                      <span class="mono muted" style="font-size:12px">${esc(c.caseRef)}</span>
                      <span class="badge badge--red">${esc(c.dossier.status)}</span>
                    </div>
                  </div>
                </a>`).join('')}
            </div>
          </div>
        </section>

        <section class="panel" aria-labelledby="feed-title">
          <div class="panel__head">
            <h2 class="panel__title panel__title--amber" id="feed-title">Recent Activity</h2>
            <span class="badge">Simulated · Demo data</span>
          </div>
          <div class="panel__body">
            <ul class="feed">
              ${SIMULATED_ACTIVITY.map((a) => `
                <li class="feed__item">
                  <span class="feed__time">${esc(a.time)}</span>
                  <span class="badge ${TONE[a.tone] || ''}">${esc(a.tag)}</span>
                  <span class="feed__text">${esc(a.text)}</span>
                </li>`).join('')}
            </ul>
            <p class="notice">These entries are static, fictional demo events. They are not real AWS events — no live synchronisation or monitoring takes place.</p>
          </div>
        </section>
      </div>

      <div class="dash-col">
        <section class="panel corner-marks" aria-labelledby="ref-title">
          <div class="panel__head">
            <h2 class="panel__title panel__title--amber" id="ref-title">Archive Reference</h2>
            ${icon('lock', '')}
          </div>
          <div class="panel__body">
            <div class="ref-list">
              <div class="ref-row"><span class="ref-row__k">Bucket</span><span class="code">${esc(ARCHIVE.bucket)}</span></div>
              <div class="ref-row"><span class="ref-row__k">Region</span><span>${esc(ARCHIVE.regionName)} <span class="mono muted">· ${esc(ARCHIVE.region)}</span></span></div>
              <div class="ref-row"><span class="ref-row__k">Archive Prefix</span><span class="code">${esc(ARCHIVE.profilesPrefix)}</span></div>
              <div class="ref-row"><span class="ref-row__k">Access</span><span><span class="badge badge--ok"><span class="badge__dot"></span>Archive folders private</span></span></div>
            </div>
            <p class="notice">Reference information only. The site is served from this bucket’s <span class="code">website/</span> folder; it never reads the archive folders, which stay private.</p>
          </div>
        </section>

        <section class="panel" aria-labelledby="cov-title">
          <div class="panel__head">
            <h2 class="panel__title" id="cov-title">Dossier Coverage</h2>
            <span class="mono muted" style="font-size:12px">${coverage}%</span>
          </div>
          <div class="panel__body coverage">
            <div class="coverage__bar" role="progressbar" aria-valuemin="0" aria-valuemax="${STATS.total}" aria-valuenow="${STATS.detailed}" aria-label="Detailed profiles">
              <div class="coverage__fill" style="width:${coverage}%"></div>
            </div>
            <div class="coverage__legend"><span>${STATS.detailed} DETAILED</span><span>${STATS.pending} PENDING</span></div>
          </div>
        </section>

        <section class="panel" aria-labelledby="pfx-title">
          <div class="panel__head">
            <h2 class="panel__title panel__title--amber" id="pfx-title">Archive Structure</h2>
            <span class="badge">Reference</span>
          </div>
          <div class="panel__body">
            <div class="prefix-grid">
              ${ARCHIVE.prefixes.map((p) => `
                <div class="prefix ${p.primary ? 'is-primary' : ''}">${icon('folder')}<span>${esc(p.key)}</span></div>`).join('')}
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>`;
}
