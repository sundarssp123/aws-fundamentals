// Data integrity check: exact names, folders, image files and filter behaviour.
// Usage: npm run check
import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CRIMINALS, STATS, ARCHIVE } from '../src/data/criminals.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const EXPECTED = [
  'Adaikalam', 'Anbu', 'Bohra', 'Cutting-Plier', 'Elango', 'Francis', 'Hussain', 'Jose', 'Rolex',
  'Rudra-Prathap', 'Sandhanam', 'Sniper', 'Stephen-Raj', 'Sugirtharaja', 'Sultan', 'Thangaraj', 'Veerapandian',
];
let failures = 0;
const check = (ok, label) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`); if (!ok) failures++; };

check(JSON.stringify(CRIMINALS.map((c) => c.name)) === JSON.stringify(EXPECTED), '17 display names match the archive exactly');
check(CRIMINALS.every((c) => c.folder === `${c.name}/` && c.archivePath === `criminal-profiles/${c.name}/`), 'Folder references match criminal-profiles/<Name>/');
check(STATS.total === 17 && STATS.detailed === 2 && STATS.pending === 15, 'Stats: 17 total / 2 detailed / 15 pending');
check(new Set(CRIMINALS.map((c) => c.id)).size === 17, 'All 17 profile ids are unique');

const sug = CRIMINALS.find((c) => c.name === 'Sugirtharaja');
const san = CRIMINALS.find((c) => c.name === 'Sandhanam');
check(sug.dossier?.image === 'public/images/suhirtharaja.png' && sug.dossier.sourceObject === 'criminal-profiles/Sugirtharaja/Suhirtharaja.png', 'Sugirtharaja → suhirtharaja.png, S3 key preserved');
check(san.dossier?.image === 'public/images/sandhanam.png' && san.dossier.sourceObject === 'criminal-profiles/Sandhanam/Sandhanam.png', 'Sandhanam → sandhanam.png, S3 key preserved');
check(sug.caseRef === 'CR-1985-0427' && san.caseRef === 'CR-2012-0789', 'Case references correct');
check(CRIMINALS.filter((c) => c.status === 'pending').every((c) => !c.dossier && !c.caseRef), 'Pending profiles carry no invented details');
check(ARCHIVE.bucket === 'vikram-classified-investigation-archive' && ARCHIVE.region === 'ap-south-1', 'Archive reference correct');

for (const f of ['public/images/sandhanam.png', 'public/images/suhirtharaja.png', 'public/images/placeholder-silhouette.svg', 'public/favicon.svg']) {
  check(await access(join(root, f)).then(() => true, () => false), `Asset exists: ${f}`);
}

// Spelling guard: "Santhanam" must never appear in UI code or data (comments excepted).
async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(js|html|css)$/.test(e.name)) out.push(p);
  }
  return out;
}
const files = [join(root, 'index.html'), ...(await walk(join(root, 'src')))];
let bad = [];
for (const f of files) {
  (await readFile(f, 'utf8')).split('\n').forEach((line, i) => {
    if (/santhanam/i.test(line) && !/^\s*(\*|\/\/|\/\*)/.test(line)) bad.push(`${f}:${i + 1}`);
  });
}
check(bad.length === 0, `No "Santhanam" misspelling in UI code${bad.length ? ' → ' + bad.join(', ') : ''}`);

// Filter logic (imported without DOM by stubbing what directory.js needs at import time).
globalThis.window = { location: { pathname: '/', search: '' } };
globalThis.history = { replaceState() {}, state: null };
const { filterCriminals } = await import('../src/pages/directory.js');
const names = (s) => filterCriminals({ filter: 'all', sort: 'az', ...s }).map((c) => c.name);
check(JSON.stringify(names({ q: 'Sugirtharaja' })) === '["Sugirtharaja"]', 'Search "Sugirtharaja" → Sugirtharaja');
check(JSON.stringify(names({ q: 'Sandhanam' })) === '["Sandhanam"]', 'Search "Sandhanam" → Sandhanam');
check(JSON.stringify(names({ q: 'CR-1985-0427' })) === '["Sugirtharaja"]', 'Search case ref CR-1985-0427 → Sugirtharaja');
check(JSON.stringify(names({ q: 'cr 2012' })) === '["Sandhanam"]', 'Search "cr 2012" → Sandhanam (forgiving match)');
check(names({ filter: 'detailed' }).length === 2 && names({ filter: 'pending' }).length === 15, 'Availability filter 2 / 15');
check(names({ sort: 'za' })[0] === 'Veerapandian' && names({})[0] === 'Adaikalam', 'Sorting A→Z and Z→A');
check(names({ q: 'zzz' }).length === 0, 'No-match search returns empty');

console.log(`\n${failures ? `${failures} check(s) FAILED` : 'All checks passed.'}`);
process.exit(failures ? 1 : 0);
