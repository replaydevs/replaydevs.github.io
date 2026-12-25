import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const INCLUDE_DIRS = ['src', 'public', 'dist', '.github'];
const INCLUDE_FILES = ['astro.config.mjs', 'package.json', 'README.md', 'tsconfig.json', '.nvmrc'];

const EXCLUDE_DIRS = new Set(['node_modules', '.git', '.astro']);
const EXCLUDE_FILES = new Set(['package-lock.json']); // large; not a privacy risk

const PATTERNS = [
  { name: 'local-path', re: /\/home\/[a-zA-Z0-9_.-]+\//g },
  { name: 'private-repo-name', re: /mao2009-private/g },
  { name: 'github-token-ghp', re: /\bghp_[A-Za-z0-9]{20,}\b/g },
  { name: 'github-token-pat', re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g },
  { name: 'aws-key', re: /\bAKIA[0-9A-Z]{16}\b/g },
  { name: 'private-key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  { name: 'slack-token', re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g },
  { name: 'private-ipv4', re: /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}|169\.254\.\d{1,3}\.\d{1,3})\b/g },
];

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function shouldScan(file) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (EXCLUDE_FILES.has(path.basename(file))) return false;
  // Exclude scripts dir to avoid self-matching pattern definitions
  if (rel.startsWith('scripts/')) return false;
  return true;
}

const files = [];
for (const d of INCLUDE_DIRS) files.push(...walk(path.join(ROOT, d)));
for (const f of INCLUDE_FILES) {
  const full = path.join(ROOT, f);
  if (fs.existsSync(full)) files.push(full);
}

const targets = files.filter(shouldScan);
const errors = [];

for (const file of targets) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    continue; // binary or unreadable
  }
  // skip likely binary
  if (text.includes('\u0000')) continue;
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  for (const { name, re } of PATTERNS) {
    re.lastIndex = 0;
    const m = text.match(re);
    if (m) {
      // redact match in report
      const sample = String(m[0]).slice(0, 60);
      errors.push(`${rel}: ${name} matched (${JSON.stringify(sample)})`);
    }
  }
}

if (errors.length) {
  console.error('ERROR: privacy/safety check found potential issues:');
  for (const e of errors) console.error(`  - ${e}`);
  console.error(`\nprivacy-check: FAILED (${errors.length} issue(s))`);
  process.exit(1);
}
console.log(`privacy-check: OK (${targets.length} files scanned)`);
