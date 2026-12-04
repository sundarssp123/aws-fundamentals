import { esc } from '../components/ui.js';

export function renderNotFound(main, message = 'The requested page does not exist in this archive.') {
  document.title = 'Record Not Found — Operation Cloud Vault';
  main.innerHTML = `
  <section class="page">
    <div class="empty" style="margin-top:40px">
      <p class="eyebrow" style="margin-bottom:14px">Error 404</p>
      <p class="empty__title">RECORD NOT FOUND</p>
      <p>${esc(message)}</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <a class="btn btn--primary" href="#/directory">Open Directory</a>
        <a class="btn" href="#/dashboard">Dashboard</a>
      </div>
    </div>
  </section>`;
}
