// Zero-dependency production build.
// Copies the static site into ./dist, which is the folder you upload to the
// separate S3 website bucket. Nothing here talks to AWS.
import { cp, rm, mkdir, readdir, stat, access } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');

const REQUIRED = [
  'index.html',
  'public/favicon.svg',
  'public/images/sandhanam.png',
  'public/images/suhirtharaja.png',
  'public/images/placeholder-silhouette.svg',
  'src/main.js',
  'src/styles/main.css',
  'src/data/criminals.js',
];

for (const file of REQUIRED) {
  try {
    await access(join(root, file));
  } catch {
    console.error(`BUILD FAILED — required file missing: ${file}`);
    process.exit(1);
  }
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

await cp(join(root, 'index.html'), join(dist, 'index.html'));
await cp(join(root, 'public'), join(dist, 'public'), { recursive: true });
await cp(join(root, 'src'), join(dist, 'src'), { recursive: true });

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push({ path: relative(dist, full).replaceAll('\\', '/'), size: (await stat(full)).size });
  }
  return out;
}

const files = await walk(dist);
const total = files.reduce((n, f) => n + f.size, 0);
console.log('OPERATION CLOUD VAULT — production build complete\n');
for (const f of files) console.log(`  ${f.path.padEnd(48)} ${(f.size / 1024).toFixed(1).padStart(9)} KB`);
console.log(`\n  ${files.length} files, ${(total / 1024 / 1024).toFixed(2)} MB → dist/`);
console.log('  Upload the CONTENTS of dist/ (index.html, public/, src/) into the website/ folder of your bucket.');
