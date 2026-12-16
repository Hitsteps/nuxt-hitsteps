/* Pure option logic for nuxt-hitsteps.
 * No Nuxt imports here on purpose: this file is unit-testable with plain node:test.
 * The standard Hitsteps loader is a single async script tag on hitsteps.dev;
 * route tracking (including Back) is automatic in the standard loader,
 * so this module never adds manual pageview code or a spa override. */

export const LOADER_BASE = 'https://hitsteps.dev/code';
export const SITE_CODE_RE = /^[0-9a-f]{32}$/;

export function normalizeSiteCode(siteCode) {
  if (typeof siteCode !== 'string') return '';
  return siteCode.trim().toLowerCase();
}

export function buildLoaderOptions(options) {
  if (!options || options.enabled === false) {
    return { ok: false, reason: 'disabled' };
  }
  const code = normalizeSiteCode(options.siteCode);
  if (!code) {
    return { ok: false, reason: 'missing-site-code' };
  }
  if (!SITE_CODE_RE.test(code)) {
    return { ok: false, reason: 'invalid-site-code' };
  }
  return { ok: true, url: `${LOADER_BASE}?code=${code}` };
}