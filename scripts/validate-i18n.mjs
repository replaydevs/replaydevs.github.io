import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/pages');
const enPages = [];
const jaPages = [];

function walk(dir, base, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.join(base, entry.name);
    if (entry.isDirectory()) {
      walk(full, rel, out);
    } else if (entry.name.endsWith('.astro')) {
      out.push(rel.replace(/\\/g, '/'));
    }
  }
}

// Collect EN pages (excluding ja/ subtree and rss.xml.ts endpoint)
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.name === 'ja') continue;
  const full = path.join(root, entry.name);
  if (entry.isDirectory()) {
    walk(full, entry.name, enPages);
  } else if (entry.name.endsWith('.astro')) {
    enPages.push(entry.name);
  }
}

// Collect JA pages
const jaRoot = path.join(root, 'ja');
if (fs.existsSync(jaRoot)) {
  walk(jaRoot, '', jaPages);
}

const enSet = new Set(enPages);
const jaSet = new Set(jaPages);

const missingInJa = enPages.filter((p) => !jaSet.has(p)).sort();
const missingInEn = jaPages.filter((p) => !enSet.has(p)).sort();

let errors = 0;
if (missingInJa.length) {
  console.error('ERROR: EN pages missing JA mirror:');
  for (const p of missingInJa) console.error(`  - ${p}`);
  errors += missingInJa.length;
}
if (missingInEn.length) {
  console.error('ERROR: JA pages missing EN counterpart:');
  for (const p of missingInEn) console.error(`  - ${p}`);
  errors += missingInEn.length;
}

if (errors > 0) {
  console.error(`\nvalidate-i18n: FAILED (${errors} mismatch(es))`);
  process.exit(1);
}
console.log(`validate-i18n: OK (${enPages.length} EN pages mirrored in JA)`);
