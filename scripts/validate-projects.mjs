import { projects } from '../src/data/projects.ts';

const required = [
  'id', 'name', 'category', 'series', 'status', 'statusLabel',
  'visibility', 'repoUrl', 'license', 'featured', 'languages', 'lastVerified', 'summary'
];

let errors = 0;
const ids = new Set();

for (const p of projects) {
  for (const key of required) {
    if (p[key] === undefined || p[key] === null || p[key] === '') {
      console.error(`ERROR: ${p.id ?? '(unknown)'} missing required field: ${key}`);
      errors++;
    }
  }
  if (ids.has(p.id)) {
    console.error(`ERROR: duplicate id: ${p.id}`);
    errors++;
  }
  ids.add(p.id);

  const urlFields = ['repoUrl', 'releaseUrl', 'docsUrl'];
  for (const f of urlFields) {
    if (p[f] && !String(p[f]).startsWith('https://')) {
      console.error(`ERROR: ${p.id} ${f} must be https: ${p[f]}`);
      errors++;
    }
  }
  if (!['replay', 'related'].includes(p.category)) {
    console.error(`ERROR: ${p.id} invalid category: ${p.category}`);
    errors++;
  }
  if (!Array.isArray(p.languages) || p.languages.length === 0) {
    console.error(`ERROR: ${p.id} languages must be non-empty array`);
    errors++;
  }
  if (!p.summary?.en || !p.summary?.ja) {
    console.error(`ERROR: ${p.id} summary must have en and ja`);
    errors++;
  }
  if (!p.statusLabel?.en || !p.statusLabel?.ja) {
    console.error(`ERROR: ${p.id} statusLabel must have en and ja`);
    errors++;
  }
}

const featured = projects.filter((p) => p.featured);
if (featured.length !== 1) {
  console.error(`ERROR: expected exactly 1 featured project, found ${featured.length}`);
  errors++;
}

if (errors > 0) {
  console.error(`\nvalidate-projects: FAILED (${errors} error(s))`);
  process.exit(1);
}
console.log(`validate-projects: OK (${projects.length} projects, featured=${featured[0].id})`);
