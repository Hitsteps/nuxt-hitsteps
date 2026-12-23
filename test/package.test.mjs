import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const moduleSrc = readFileSync(join(root, 'dist/module.mjs'), 'utf8');
const loaderSrc = readFileSync(join(root, 'dist/runtime/loader.mjs'), 'utf8');
const readme = readFileSync(join(root, 'README.md'), 'utf8');

test('package identity: nuxt-hitsteps 0.1.1, ESM', () => {
  assert.equal(pkg.name, 'nuxt-hitsteps');
  assert.equal(pkg.version, '0.1.1');
  assert.equal(pkg.type, 'module');
});

test('package entry points resolve to dist/module.mjs', () => {
  assert.equal(pkg.main, './dist/module.mjs');
  assert.equal(pkg.exports['.'].default, './dist/module.mjs');
  assert.equal(pkg.exports['./module'].default, './dist/module.mjs');
});

test('discoverability keywords include nuxt and analytics', () => {
  assert.ok(pkg.keywords.includes('nuxt'));
  assert.ok(pkg.keywords.includes('analytics'));
});

test('kit is a peer dependency, not a bundled one', () => {
  assert.ok(pkg.peerDependencies['@nuxt/kit']);
  assert.equal(pkg.dependencies, undefined);
});

test('packaged files carry dist, README and LICENSE only', () => {
  assert.deepEqual(pkg.files, ['dist', 'README.md', 'LICENSE']);
  for (const f of ['dist/module.mjs', 'dist/options.mjs', 'dist/runtime/loader.mjs', 'README.md', 'LICENSE']) {
    assert.ok(existsSync(join(root, f)), `missing ${f}`);
  }
});

test('module meta uses configKey hitsteps and Nuxt >=3 compatibility', () => {
  assert.match(moduleSrc, /configKey: 'hitsteps'/);
  assert.match(moduleSrc, /nuxt: '>=3\.0\.0'/);
  assert.match(moduleSrc, /name: 'nuxt-hitsteps'/);
});

test('module registers one universal runtime plugin via addPlugin', () => {
  assert.match(moduleSrc, /addPlugin\(\{/);
  assert.match(moduleSrc, /resolver\.resolve\('runtime\/loader'\)/);
  // No .client/.server suffix: the plugin must run on server and client.
  assert.ok(!/runtime\/loader\.client/.test(moduleSrc));
});

test('runtime plugin uses #imports and a stable head script key', () => {
  assert.match(loaderSrc, /from '#imports'/);
  assert.match(loaderSrc, /defineNuxtPlugin/);
  assert.match(loaderSrc, /useHead/);
  assert.match(loaderSrc, /key: 'hitsteps-loader'/);
  assert.match(loaderSrc, /async: true/);
  assert.match(loaderSrc, /tagPosition: 'head'/);
});

test('runtime plugin opts out of Cloudflare Rocket Loader, attribute leading', () => {
  // unhead renders entry props in object order: 'data-cfasync' must be the
  // first property so the built tag carries it before src.
  assert.match(loaderSrc, /'data-cfasync': 'false',\s*key: 'hitsteps-loader',\s*src: url/);
});

test('no manual pageview or spa override anywhere in the package', () => {
  for (const src of [moduleSrc, loaderSrc]) {
    assert.ok(!/logHashChange|pageview|spa=1|pushState/.test(src));
  }
});

test('README documents config, compatibility, removal and the trial link', () => {
  for (const needle of ['siteCode', 'enabled', 'Compatibility', 'Removal', 'utm_source=nuxt', 'Settings → Tracking Code']) {
    assert.ok(readme.includes(needle), `README missing: ${needle}`);
  }
});