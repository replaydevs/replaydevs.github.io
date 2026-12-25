/**
 * Static a11y check using axe-core + jsdom.
 *
 * NOTE: The `color-contrast` rule is disabled because jsdom does not perform
 * layout/painting, which makes contrast computation unreliable (false
 * positives/negatives). Color contrast is enforced via design tokens and
 * should be verified manually in a real browser.
 */
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import axe from 'axe-core';

const dist = path.resolve('dist');
if (!fs.existsSync(dist)) {
  console.error('ERROR: dist/ not found. Run build first.');
  process.exit(1);
}

const pagesToCheck = [
  'index.html',
  'projects/index.html',
  'projects/oss-3do-bios/index.html',
  'downloads/index.html',
  'compatibility/index.html',
  'news/index.html',
  'about/index.html',
  'ja/index.html',
  'ja/projects/oss-3do-bios/index.html',
  '404.html',
];

const results = [];
let totalViolations = 0;

for (const rel of pagesToCheck) {
  const file = path.join(dist, rel);
  if (!fs.existsSync(file)) {
    console.error(`ERROR: expected page not found: ${rel}`);
    totalViolations++;
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const dom = new JSDOM(html, {
    url: `https://replaydevs.github.io/${rel.replace(/index\\.html$/, '').replace(/\\.html$/, '.html')}`,
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
  });

  const { window } = dom;
  // Minimal globals sometimes needed by axe
  window.Node = window.Node;
  window.Element = window.Element;

  // Inject axe source
  const scriptEl = window.document.createElement('script');
  scriptEl.textContent = axe.source;
  window.document.head.appendChild(scriptEl);

  try {
    const axeResults = await window.axe.run(window.document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      rules: {
        'color-contrast': { enabled: false }, // jsdom has no layout; see file header
      },
    });

    const violations = axeResults.violations || [];
    if (violations.length > 0) {
      console.error(`\n[FAIL] ${rel}`);
      for (const v of violations) {
        console.error(`  - ${v.id} (${v.impact}): ${v.help}`);
        for (const node of v.nodes.slice(0, 3)) {
          console.error(`    target: ${node.target.join(' ')}`);
          if (node.failureSummary) {
            console.error(`    ${node.failureSummary.split('\n')[0]}`);
          }
        }
        if (v.nodes.length > 3) console.error(`    ... and ${v.nodes.length - 3} more node(s)`);
      }
    } else {
      console.log(`[OK] ${rel} (${axeResults.passes.length} passes, ${axeResults.incomplete.length} incomplete)`);
    }
    totalViolations += violations.length;
    results.push({ page: rel, violations: violations.length });
  } catch (err) {
    console.error(`[ERROR] ${rel}: axe run failed: ${err.message}`);
    totalViolations++;
    results.push({ page: rel, violations: -1, error: err.message });
  } finally {
    dom.window.close();
  }
}

console.log('\n--- a11y summary ---');
for (const r of results) {
  console.log(`  ${r.violations === 0 ? 'OK' : 'FAIL'}  ${r.page} (${r.violations} violations)`);
}

if (totalViolations > 0) {
  console.error(`\naxe-check: FAILED (${totalViolations} total violation(s))`);
  process.exit(1);
}
console.log(`\naxe-check: OK (${pagesToCheck.length} pages checked, color-contrast disabled for jsdom)`);
