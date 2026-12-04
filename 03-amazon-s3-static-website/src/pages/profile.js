import { ARCHIVE, CRIMINALS, DOSSIER_NOTES, PENDING_MESSAGE, PLACEHOLDER_IMAGE, findCriminal } from '../data/criminals.js';
import { esc, icon, pad2, profileHref } from '../components/ui.js';
import { getDirectoryHref } from './directory.js';
import { renderNotFound } from './notfound.js';

const ALPHA = [...CRIMINALS].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

function kvHTML(rows) {
  return `<dl class="kv">${rows.map(([k, v]) => {
    const alert = /status/i.test(k);
    return `<dt>${esc(k)}</dt><dd class="${alert ? 'is-alert' : ''}">${esc(v)}</dd>`;
  }).join('')}</dl>`;
}

function crumbs(c) {
  return `
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="${getDirectoryHref()}">${icon('arrowLeft', '')} Back to Directory</a>
      <span class="sep">/</span>
      <span>criminal-profiles</span>
      <span class="sep">/</span>
      <span class="here">${esc(c.folder)}</span>
    </nav>`;
}

function pager(c) {
  const i = ALPHA.indexOf(c);
  const prev = ALPHA[i - 1];
  const next = ALPHA[i + 1];
  return `
    <nav class="pager" aria-label="Adjacent records">
      ${prev ? `<a class="prev" href="${profileHref(prev)}"><small>← Previous record</small><span>${esc(prev.name)}</span></a>` : ''}
      ${next ? `<a class="next" href="${profileHref(next)}"><small>Next record →</small><span>${esc(next.name)}</span></a>` : ''}
    </nav>`;
}

function detailedHTML(c) {
  const d = c.dossier;
  return `
  <section class="page">
    ${crumbs(c)}
    <header class="profile-head">
      <div>
        <p class="eyebrow">Criminal Dossier · IDX-${pad2(c.index)}</p>
        <h1 class="profile-head__name">${esc(c.name)}</h1>
        <p class="profile-head__ref">Case Reference: <strong>${esc(d.caseRef)}</strong> · ${esc(d.status)}</p>
      </div>
      <div class="profile-head__badges">
        <span class="badge badge--solid-red">${icon('lock', '')} Classified</span>
        <span class="badge badge--red">${icon('alert', '')} ${esc(d.risk.level)}</span>
        <span class="badge badge--ok"><span class="badge__dot"></span>Profile Available</span>
      </div>
    </header>

    <div class="profile-grid">
      <div class="profile-col">
        <figure class="panel dossier corner-marks" style="margin:0">
          <button class="dossier__frame" type="button" style="--ar:${d.imageWidth} / ${d.imageHeight}"
            data-lightbox-src="${esc(d.image)}" data-lightbox-alt="${esc(d.imageAlt)}"
            data-lightbox-caption="${esc(c.name)} — ${esc(d.caseRef)} — identification dossier"
            aria-label="Enlarge dossier image for ${esc(c.name)}">
            <img src="${esc(d.image)}" alt="${esc(d.imageAlt)}" width="${d.imageWidth}" height="${d.imageHeight}" decoding="async" fetchpriority="high">
            <span class="dossier__zoom">${icon('zoom', '')} Enlarge</span>
          </button>
          <figcaption class="dossier__caption">
            <span>THREE-VIEW IDENTIFICATION DOSSIER</span>
            <span>${d.imageWidth} × ${d.imageHeight} · original aspect ratio</span>
          </figcaption>
        </figure>
      </div>

      <div class="profile-col">
        <section class="panel" aria-labelledby="risk-t">
          <div class="panel__head"><h2 class="panel__title" id="risk-t">Risk Classification</h2></div>
          <div class="panel__body risk">
            <div class="risk__level">
              <div>
                <p class="risk__label">${esc(d.risk.level)}</p>
                <p class="risk__sub">${esc(d.risk.classification)}</p>
              </div>
              <div class="risk__meter" role="img" aria-label="Threat level ${d.risk.score} of 5">
                ${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= d.risk.score ? 'on' : ''}"></i>`).join('')}
              </div>
            </div>
            ${kvHTML([['Threat Scope', d.risk.threat], ['Category', d.risk.category]])}
          </div>
        </section>

        <section class="panel" aria-labelledby="pers-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="pers-t">Personal Details</h2></div>
          <div class="panel__body">${kvHTML(d.personal)}</div>
        </section>

        <section class="panel" aria-labelledby="case-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="case-t">Case Information</h2></div>
          <div class="panel__body">${kvHTML(d.case)}</div>
        </section>
      </div>
    </div>

    <div class="below-grid">
      <section class="panel" aria-labelledby="off-t">
        <div class="panel__head">
          <h2 class="panel__title" id="off-t">Criminal Record / Offence</h2>
          <span class="badge badge--red">Fictional record</span>
        </div>
        <div class="panel__body"><ol class="offences">${d.offences.map((o) => `<li>${esc(o)}</li>`).join('')}</ol></div>
      </section>

      <div class="profile-col">
        <section class="panel" aria-labelledby="notes-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="notes-t">Investigation Notes</h2></div>
          <div class="panel__body"><ul class="notes">${DOSSIER_NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div>
        </section>

        <section class="panel" aria-labelledby="arc-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="arc-t">Associated Archive Reference</h2></div>
          <div class="panel__body">
            <div class="ref-list">
              <div class="ref-row"><span class="ref-row__k">Bucket</span><span class="code">${esc(ARCHIVE.bucket)}</span></div>
              <div class="ref-row"><span class="ref-row__k">Folder</span><span class="code">${esc(c.archivePath)}</span></div>
              <div class="ref-row"><span class="ref-row__k">Object Key</span><span class="code">${esc(d.sourceObject)}</span></div>
              <div class="ref-row"><span class="ref-row__k">Website Copy</span><span class="code">${esc(d.image)}</span></div>
            </div>
            <p class="notice">Reference only. The image shown is a copy bundled with this website; the archive object is never requested.</p>
          </div>
        </section>
      </div>
    </div>

    ${pager(c)}
  </section>`;
}

function pendingHTML(c) {
  return `
  <section class="page">
    ${crumbs(c)}
    <header class="profile-head">
      <div>
        <p class="eyebrow">Criminal Record · IDX-${pad2(c.index)}</p>
        <h1 class="profile-head__name">${esc(c.name)}</h1>
        <p class="profile-head__ref">Folder Reference: <strong>${esc(c.archivePath)}</strong></p>
      </div>
      <div class="profile-head__badges">
        <span class="badge badge--solid-red">${icon('lock', '')} Classified</span>
        <span class="badge badge--amber"><span class="badge__dot"></span>Details Pending</span>
      </div>
    </header>

    <div class="pending-grid">
      <figure class="panel pending-photo corner-marks" style="margin:0">
        <img src="${PLACEHOLDER_IMAGE}" alt="Neutral classified silhouette — no photograph on file for ${esc(c.name)}" width="300" height="360">
        <figcaption class="dossier__caption"><span>${esc(c.archivePath)}</span></figcaption>
      </figure>

      <div class="profile-col">
        <div class="pending-banner" role="status">
          ${icon('clock', '')}
          <div>
            <p class="pending-banner__title">DETAILED PROFILE PENDING</p>
            <p class="pending-banner__text">${esc(PENDING_MESSAGE)}</p>
          </div>
        </div>

        <section class="panel" aria-labelledby="rec-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="rec-t">Record Summary</h2></div>
          <div class="panel__body">
            <dl class="kv">
              <dt>Criminal Name</dt><dd>${esc(c.name)}</dd>
              <dt>Folder Reference</dt><dd class="code">${esc(c.archivePath)}</dd>
              <dt>Profile Status</dt><dd class="is-alert" style="color:var(--amber-2)">DETAILS PENDING</dd>
              <dt>Case Reference</dt><dd class="muted">Not on file</dd>
            </dl>
          </div>
        </section>

        <section class="panel" aria-labelledby="red-t">
          <div class="panel__head">
            <h2 class="panel__title" id="red-t">Investigation Record</h2>
            <span class="badge">Awaiting records</span>
          </div>
          <div class="panel__body">
            <div class="redacted" aria-hidden="true">
              <span style="width:92%"></span><span style="width:78%"></span><span style="width:85%"></span><span style="width:54%"></span>
            </div>
            <p class="notice">No personal details, photographs, criminal history or case reference have been added for this record.</p>
          </div>
        </section>
      </div>
    </div>

    ${pager(c)}
  </section>`;
}

export function renderProfile(main, route) {
  const c = findCriminal(route.params[0]);
  if (!c) {
    renderNotFound(main, `No criminal record matches “${route.params[0] || ''}”.`);
    return;
  }
  document.title = `${c.name} — ${c.status === 'detailed' ? c.caseRef : 'Details Pending'} — Operation Cloud Vault`;
  main.innerHTML = c.status === 'detailed' ? detailedHTML(c) : pendingHTML(c);
}
