import { ARCHIVE, CRIMINALS, STATS } from '../data/criminals.js';
import { esc, icon, profileHref } from '../components/ui.js';

export function renderRecords(main) {
  document.title = 'Investigation Records — Operation Cloud Vault';
  const cases = CRIMINALS.filter((c) => c.status === 'detailed');
  const pending = CRIMINALS.filter((c) => c.status === 'pending');

  main.innerHTML = `
  <section class="page">
    <header class="page-head">
      <div>
        <p class="eyebrow">Case File Register</p>
        <h1 class="page-head__title">Investigation Records</h1>
        <p class="page-head__lead">Case files with a documented investigation record, and records still awaiting documentation.</p>
      </div>
      <div class="page-head__aside">
        <span class="badge badge--red">${STATS.detailed} active case files</span>
        <span class="badge badge--amber">${STATS.pending} awaiting records</span>
      </div>
    </header>

    <div class="section-gap">
      <section class="panel" aria-labelledby="cf-t">
        <div class="panel__head">
          <h2 class="panel__title" id="cf-t">Documented Case Files</h2>
          <span class="badge badge--solid-red">Classified</span>
        </div>
        <div class="table-wrap" style="border:0;border-radius:0 0 8px 8px">
          <table class="table">
            <thead><tr>
              <th scope="col">Case Reference</th><th scope="col">Subject</th><th scope="col">Primary Offence</th>
              <th scope="col">Case Status</th><th scope="col">Risk</th><th scope="col"><span class="visually-hidden">Action</span></th>
            </tr></thead>
            <tbody>
              ${cases.map((c) => `
                <tr data-href="${profileHref(c)}">
                  <td class="t-mono" style="color:var(--amber-2)">${esc(c.caseRef)}</td>
                  <td class="t-name">${esc(c.name)}</td>
                  <td>${esc(c.dossier.offenceSummary)}</td>
                  <td style="color:var(--red-2);font-weight:600">${esc(c.dossier.status)}</td>
                  <td><span class="badge badge--red">${esc(c.dossier.risk.level)}</span></td>
                  <td><a class="t-link" href="${profileHref(c)}">Open Dossier →</a></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <div class="two-col">
        <section class="panel" aria-labelledby="aw-t">
          <div class="panel__head">
            <h2 class="panel__title panel__title--amber" id="aw-t">Awaiting Investigation Records</h2>
            <span class="badge badge--amber">${pending.length}</span>
          </div>
          <div class="panel__body">
            <div class="pending-chips">
              ${pending.map((c) => `<a class="chip" href="${profileHref(c)}"><i></i>${esc(c.name)}</a>`).join('')}
            </div>
            <p class="notice">No case reference or investigation details have been recorded for these profiles yet.</p>
          </div>
        </section>

        <section class="panel" aria-labelledby="ai-t">
          <div class="panel__head">
            <h2 class="panel__title panel__title--amber" id="ai-t">Archive Record Index</h2>
            <span class="badge">Reference only</span>
          </div>
          <div class="panel__body">
            <p class="muted" style="font-size:13px;margin-bottom:12px">Top-level prefixes in <span class="code">${esc(ARCHIVE.bucket)}</span>. Listed for orientation; their contents are not accessed by this website.</p>
            <div class="prefix-grid">
              ${ARCHIVE.prefixes.map((p) => `<div class="prefix ${p.primary ? 'is-primary' : ''}">${icon('folder')}<span>${esc(p.key)}</span></div>`).join('')}
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>`;

  main.querySelector('tbody').addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-href]');
    if (row && !e.target.closest('a')) window.location.hash = row.dataset.href;
  });
}
