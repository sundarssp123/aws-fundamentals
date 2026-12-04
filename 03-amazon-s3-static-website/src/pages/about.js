import { ARCHIVE, STATS } from '../data/criminals.js';
import { esc, icon } from '../components/ui.js';

const archSVG = `
<svg viewBox="0 0 920 320" role="img" aria-labelledby="arch-title arch-desc">
  <title id="arch-title">Hosting architecture</title>
  <desc id="arch-desc">A visitor's browser requests the site over HTTP from the S3 website endpoint. Only the website folder of the bucket is publicly readable; the archive folders in the same bucket stay private and return 403.</desc>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" fill="#d4a440"/>
    </marker>
  </defs>

  <!-- browser -->
  <rect x="10" y="110" width="170" height="100" rx="6" fill="#0a0c10" stroke="#2c3544"/>
  <rect x="10" y="110" width="170" height="22" rx="6" fill="#181c24"/>
  <circle cx="24" cy="121" r="3.5" fill="#d43d45"/><circle cx="36" cy="121" r="3.5" fill="#d4a440"/><circle cx="48" cy="121" r="3.5" fill="#6fa58a"/>
  <text x="95" y="162" text-anchor="middle" fill="#e9ebef" font-size="13" font-weight="700" letter-spacing="2">VISITOR</text>
  <text x="95" y="182" text-anchor="middle" fill="#8f98a8" font-size="11">web browser</text>

  <!-- request arrow -->
  <line x1="186" y1="160" x2="282" y2="160" stroke="#d4a440" stroke-width="2" marker-end="url(#arrow)"/>
  <text x="234" y="148" text-anchor="middle" fill="#d4a440" font-size="10.5" letter-spacing="1">HTTP GET</text>
  <text x="234" y="180" text-anchor="middle" fill="#626b7b" font-size="10">/website/</text>

  <!-- bucket -->
  <rect x="290" y="20" width="620" height="285" rx="10" fill="#0b0d12" stroke="#2c3544" stroke-dasharray="6 5"/>
  <text x="310" y="46" fill="#8f98a8" font-size="10.5" font-weight="700" letter-spacing="2">S3 BUCKET · ${esc(ARCHIVE.region)} · STATIC WEBSITE HOSTING ON</text>
  <text x="310" y="66" fill="#ffffff" font-size="12.5" font-weight="700">${esc(ARCHIVE.bucket)}</text>

  <!-- website folder -->
  <rect x="310" y="86" width="270" height="200" rx="8" fill="#0e1117" stroke="#d4a440" stroke-opacity="0.65"/>
  <text x="330" y="114" fill="#d4a440" font-size="10.5" font-weight="700" letter-spacing="2">PUBLIC · READ-ONLY</text>
  <text x="330" y="140" fill="#ffffff" font-size="14" font-weight="700">${esc(ARCHIVE.websitePrefix)}</text>
  <text x="330" y="168" fill="#c3c9d3" font-size="11.5">• index.html · src/ · public/</text>
  <text x="330" y="188" fill="#c3c9d3" font-size="11.5">• Bucket policy: s3:GetObject</text>
  <text x="330" y="206" fill="#c3c9d3" font-size="11.5">  on website/* only</text>
  <text x="330" y="226" fill="#c3c9d3" font-size="11.5">• Fictional demo data</text>
  <text x="330" y="262" fill="#6fa58a" font-size="11" font-weight="700">HTTP 200</text>

  <!-- archive folders -->
  <rect x="600" y="86" width="290" height="200" rx="8" fill="#140c0e" stroke="#d43d45" stroke-opacity="0.7"/>
  <text x="620" y="114" fill="#d43d45" font-size="10.5" font-weight="700" letter-spacing="2">PRIVATE · ARCHIVE</text>
  <text x="620" y="142" fill="#c3c9d3" font-size="11.5">criminal-profiles/  evidence/</text>
  <text x="620" y="162" fill="#c3c9d3" font-size="11.5">audio-recordings/   photographs/</text>
  <text x="620" y="182" fill="#c3c9d3" font-size="11.5">historical-records/</text>
  <text x="620" y="202" fill="#c3c9d3" font-size="11.5">investigation-records/</text>
  <text x="620" y="222" fill="#c3c9d3" font-size="11.5">video-recordings/</text>
  <text x="620" y="262" fill="#d43d45" font-size="11" font-weight="700">HTTP 403 FORBIDDEN</text>
  <rect x="852" y="246" width="22" height="18" rx="3" fill="none" stroke="#d43d45" stroke-width="1.5"/>
  <path d="M856 246v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#d43d45" stroke-width="1.5"/>
</svg>`;

export function renderAbout(main) {
  document.title = 'About Archive — Operation Cloud Vault';
  main.innerHTML = `
  <section class="page">
    <header class="page-head">
      <div>
        <p class="eyebrow">Briefing</p>
        <h1 class="page-head__title">About the Archive</h1>
        <p class="page-head__lead">The story behind Operation Cloud Vault, and how this fictional portal is hosted on Amazon S3.</p>
      </div>
      <div class="page-head__aside"><span class="badge badge--amber">Educational demo</span></div>
    </header>

    <div class="section-gap">
      <div class="two-col">
        <section class="panel corner-marks" aria-labelledby="story-t">
          <div class="panel__head"><h2 class="panel__title" id="story-t">Operation Briefing</h2></div>
          <div class="panel__body prose">
            <p><strong>Vikram</strong> is a retired police and intelligence officer who has kept a confidential archive of criminal investigation records for several decades — dossiers, photographs, audio and video recordings, evidence logs and historical files.</p>
            <p>To organise and protect that archive, he works with <strong>SSP</strong>, a Cloud Architect. The original records live in a private Amazon S3 bucket, <span class="code">${esc(ARCHIVE.bucket)}</span>, in ${esc(ARCHIVE.regionName)}.</p>
            <p>This portal is the public-facing demonstration: a static website that presents a fictional index of the ${STATS.total} criminal profiles, hosted from the <span class="code">website/</span> folder of the same bucket. Only that folder is public; the archive folders stay private and the site never reads them.</p>
            <p class="notice notice--red">Every name, record and image here is fictional and exists only for an AWS educational demonstration. This is not a government, intelligence-agency or law-enforcement system.</p>
          </div>
        </section>

        <section class="panel" aria-labelledby="sec-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="sec-t">Security Principles</h2></div>
          <div class="panel__body">
            <ul class="checklist">
              <li>${icon('check', 'ok')}<span>Archive folders stay <strong>private</strong>; ACL-based public access remains blocked.</span></li>
              <li>${icon('check', 'ok')}<span>The bucket policy grants public read on <strong>website/*</strong> only — archive folders return 403.</span></li>
              <li>${icon('check', 'ok')}<span>All data is bundled into the static build — no database and no backend.</span></li>
              <li>${icon('check', 'ok')}<span>No AWS credentials, SDK or API calls exist in the browser code.</span></li>
              <li>${icon('x', 'no')}<span>The “CLASSIFIED” markings and Operator label are visual styling only — this site has no login and provides no access control.</span></li>
              <li>${icon('x', 'no')}<span>Activity entries on the dashboard are simulated, not live AWS events.</span></li>
            </ul>
          </div>
        </section>
      </div>

      <section class="panel arch" aria-labelledby="arch-t">
        <div class="panel__head" style="margin:-22px -22px 22px"><h2 class="panel__title panel__title--amber" id="arch-t">Hosting Architecture</h2><span class="badge">One bucket · two access levels</span></div>
        ${archSVG}
      </section>

      <div class="two-col">
        <section class="panel" aria-labelledby="tech-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="tech-t">How the Site Works</h2></div>
          <div class="panel__body prose">
            <p><strong>Static files only.</strong> HTML, CSS, vanilla JavaScript modules and images. Any web server — or S3 website hosting — can serve it.</p>
            <p><strong>Hash-based routing.</strong> Pages live after the <span class="code">#</span> in the URL (for example <span class="code">#/profile/sandhanam</span>). The browser never sends that part to S3, so refreshing or opening a deep link always loads <span class="code">index.html</span> and the page is resolved in the browser.</p>
            <p><strong>Local dataset.</strong> All ${STATS.total} records come from <span class="code">src/data/criminals.js</span>; search and filters run instantly in the browser.</p>
          </div>
        </section>

        <section class="panel" aria-labelledby="ep-t">
          <div class="panel__head"><h2 class="panel__title panel__title--amber" id="ep-t">Website Endpoint</h2></div>
          <div class="panel__body">
            <div class="ref-list">
              <div class="ref-row"><span class="ref-row__k">Website Folder</span><span class="code">${esc(ARCHIVE.bucket)}/${esc(ARCHIVE.websitePrefix)}</span></div>
              <div class="ref-row"><span class="ref-row__k">Endpoint Format</span><span class="code">http://&lt;bucket&gt;.s3-website.${esc(ARCHIVE.region)}.amazonaws.com/website/</span></div>
              <div class="ref-row"><span class="ref-row__k">Protocol</span><span>HTTP only · add CloudFront later for HTTPS</span></div>
              <div class="ref-row"><span class="ref-row__k">Index Document</span><span class="code">index.html</span></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>`;
}
