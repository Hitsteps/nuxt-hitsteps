import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOADER_BASE,
  SITE_CODE_RE,
  normalizeSiteCode,
  buildLoaderOptions,
} from '../dist/options.mjs';

const VALID = '0123456789abcdef0123456789abcdef';

test('standard loader base is the hitsteps.dev code endpoint', () => {
  assert.equal(LOADER_BASE, 'https://hitsteps.dev/code');
});

test('site code pattern is 32 lowercase hex characters', () => {
  assert.ok(SITE_CODE_RE.test(VALID));
  assert.ok(!SITE_CODE_RE.test(VALID.toUpperCase()));
});

test('valid site code builds the standard loader URL', () => {
  const r = buildLoaderOptions({ siteCode: VALID });
  assert.equal(r.ok, true);
  assert.equal(r.url, `https://hitsteps.dev/code?code=${VALID}`);
});

test('uppercase site code is normalized to lowercase', () => {
  const r = buildLoaderOptions({ siteCode: VALID.toUpperCase() });
  assert.equal(r.ok, true);
  assert.equal(r.url, `https://hitsteps.dev/code?code=${VALID}`);
});

test('surrounding whitespace is trimmed', () => {
  const r = buildLoaderOptions({ siteCode: `  ${VALID}\n` });
  assert.equal(r.ok, true);
  assert.equal(r.url, `https://hitsteps.dev/code?code=${VALID}`);
});

test('31-character code is invalid', () => {
  const r = buildLoaderOptions({ siteCode: VALID.slice(0, 31) });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'invalid-site-code');
});

test('33-character code is invalid', () => {
  const r = buildLoaderOptions({ siteCode: VALID + 'a' });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'invalid-site-code');
});

test('non-hex 32-character code is invalid', () => {
  const r = buildLoaderOptions({ siteCode: 'g123456789abcdef0123456789abcdef' });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'invalid-site-code');
});

test('empty site code reports missing', () => {
  const r = buildLoaderOptions({ siteCode: '' });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'missing-site-code');
});

test('undefined site code reports missing', () => {
  const r = buildLoaderOptions({});
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'missing-site-code');
});

test('non-string site code reports missing', () => {
  const r = buildLoaderOptions({ siteCode: 12345 });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'missing-site-code');
});

test('enabled false skips injection even with a valid code', () => {
  const r = buildLoaderOptions({ siteCode: VALID, enabled: false });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'disabled');
});

test('enabled true with a valid code injects', () => {
  const r = buildLoaderOptions({ siteCode: VALID, enabled: true });
  assert.equal(r.ok, true);
});

test('missing options object is treated as disabled', () => {
  assert.equal(buildLoaderOptions(null).reason, 'disabled');
  assert.equal(buildLoaderOptions(undefined).reason, 'disabled');
});

test('normalizeSiteCode never throws on odd input', () => {
  assert.equal(normalizeSiteCode(null), '');
  assert.equal(normalizeSiteCode({}), '');
  assert.equal(normalizeSiteCode([]), '');
});