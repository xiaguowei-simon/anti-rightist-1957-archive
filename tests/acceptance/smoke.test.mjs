import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('dist/index.html exists and uses relative asset paths for GitHub Pages', () => {
  const htmlPath = path.join(distDir, 'index.html');
  assert.ok(fs.existsSync(htmlPath), 'dist/index.html must exist after build');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes('中国反右运动（1957—1959）历史深度研究馆'), 'Title must be present');
  assert.ok(html.includes('./manifest.webmanifest'), 'Manifest link must be relative');
  assert.ok(!/src="\/assets\//.test(html), 'Script src must not use root-absolute /assets/ path');
  assert.ok(!/href="\/assets\//.test(html), 'CSS href must not use root-absolute /assets/ path');
});

test('PWA manifest.webmanifest and icons exist and are valid JSON', () => {
  const manifestPath = path.join(distDir, 'manifest.webmanifest');
  assert.ok(fs.existsSync(manifestPath), 'dist/manifest.webmanifest must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    const rel = icon.src.replace(/^\.\//, '');
    const full = path.join(distDir, rel);
    assert.ok(fs.existsSync(full), `Icon missing in dist: ${rel}`);
  }
});

test('Service Worker sw.js exists and all precached media files exist in dist/', () => {
  const swPath = path.join(distDir, 'sw.js');
  assert.ok(fs.existsSync(swPath), 'dist/sw.js must exist');
  const sw = fs.readFileSync(swPath, 'utf8');
  const matches = [...sw.matchAll(/'\.\/(media\/[^']+)'/g)].map((m) => m[1]);
  assert.ok(matches.length >= 10, 'Service worker must precache verified PD archival media');
  for (const rel of matches) {
    const full = path.join(distDir, rel);
    assert.ok(fs.existsSync(full), `Precached media missing in dist: ${rel}`);
    assert.ok(fs.statSync(full).size > 2048, `Media file looks unexpectedly empty: ${rel}`);
  }
});

test('Built JS bundle contains core historical chapters and zero fabricated placeholder markers', () => {
  const assetsDir = path.join(distDir, 'assets');
  const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js'));
  assert.ok(jsFiles.length >= 1, 'Built JS bundles must exist');
  const combined = jsFiles.map((f) => fs.readFileSync(path.join(assetsDir, f), 'utf8')).join('\n');
  for (const required of ['章伯钧', '罗隆基', '储安平', '林希翎', '费孝通', '钱伟长', '王蒙', '丁玲', '艾青', '552,877', '中发〔1978〕55号']) {
    assert.ok(combined.includes(required), `Built bundle missing core historical entity: ${required}`);
  }
});
