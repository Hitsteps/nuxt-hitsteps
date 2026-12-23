# Changelog

All notable changes to this project are documented in this file.

## 0.1.1 - 2026-12-23

- Added the Cloudflare Rocket Loader opt-out (`data-cfasync="false"`) to the Hitsteps tracking tag.

## 0.1.0 - 2026-12-15

- Initial release of the Hitsteps web analytics module for Nuxt.
- Injects the standard Hitsteps async loader (automatic SPA route detection) exactly once
  into `<head>` via a universal Nuxt plugin.
- Options: `siteCode` (required while enabled) and `enabled` (default `true`).
- No build-time network calls; zero runtime dependencies; peer dependency `@nuxt/kit`.
- Verified on Nuxt 4.7.1 and Nuxt 3.21.11: enabled, `enabled: false` and uninstall cases,
  including SSR, hydration and client-side route changes.