import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
if (!fs.existsSync(dist)) {
  console.error('ERROR: dist/ not found. Run build first.');
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
const errors = [];
const checked = new Set();

function existsForUrl(urlPath) {
  // strip query/hash
  const clean = urlPath.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return { ok: true, reason: 'relative-skipped' };
  if (clean === '/') {
    return { ok: fs.existsSync(path.join(dist, 'index.html')) };
  }
  const filePath = path.join(dist, clean);
  // direct file (e.g. /rss.xml, /favicon.svg)
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return { ok: true };
  // directory index
  const asDir = path.join(filePath, 'index.html');
  if (fs.existsSync(asDir)) return { ok: true };
  // .html direct
  if (fs.existsSync(filePath + '.html')) return { ok: true };
  return { ok: false };
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relFile = path.relative(dist, file);
  // href/src/action
  const attrRe = /\b(?:href|src|action)="([^"]+)"/g;
  let m;
  while ((m = attrRe.exec(html))) {
    const raw = m[1].trim();
    if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('data:') || raw.startsWith('javascript:')) continue;
    if (raw.startsWith('https://') || raw.startsWith('http://')) continue;
    // internal
    const key = `${relFile} -> ${raw}`;
    if (checked.has(key)) continue;
    checked.add(key);
    const res = existsForUrl(raw);
    if (!res.ok) {
      errors.push(`${relFile}: broken internal link: ${raw}`);
    }
  }
}

if (errors.length) {
  console.error('ERROR: broken internal links found:');
  for (const e of errors) console.error(`  - ${e}`);
  console.error(`\ncheck-links: FAILED (${errors.length} broken link(s))`);
  process.exit(1);
}
console.log(`check-links: OK (${htmlFiles.length} HTML files scanned, ${checked.size} internal link refs checked)`);
