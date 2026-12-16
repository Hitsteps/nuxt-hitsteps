# nuxt-hitsteps

Hitsteps web analytics as a [Nuxt module](https://nuxt.com/docs/guide/modules): a one-time
installation that replaces the manual tracking snippet. The standard Hitsteps loader counts
client-side route changes automatically (NuxtLink navigation, browser Back/Forward), so this
module adds no pageview code of its own and no SPA override.

New to Hitsteps? [Start your 7-day Pro trial](https://www.hitsteps.com/register.php?utm_source=nuxt&utm_medium=plugin&utm_campaign=nuxt_integration).
The trial starts when you confirm your card; cancel before it ends and you won't be charged.
Then add your website and copy its tracking code from **Settings → Tracking Code**.

## Install

```sh
npm install nuxt-hitsteps
```

Remove any existing manual Hitsteps loader from your app before enabling the module, so the
tracker loads exactly once.

Register the module and your site code in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['nuxt-hitsteps'],
  hitsteps: {
    siteCode: 'YOUR_32_CHAR_SITE_CODE',
  },
})
```

Find your site code in Hitsteps under **Settings → Tracking Code** (it is the `code=` value
of the tracking snippet there).

## Options

| Option     | Default | Meaning                                                                    |
| ---------- | ------- | -------------------------------------------------------------------------- |
| `siteCode` | `''`    | 32-character hex site code from Settings → Tracking Code. Required.        |
| `enabled`  | `true`  | `false` skips injection completely (build stays clean, no warning).        |

- Missing or invalid `siteCode`: the build prints one warning and injects nothing. No broken
  tag ever reaches your pages.
- `hitsteps: false` in `nuxt.config` disables the whole module (standard Nuxt behaviour).

## What gets injected

Exactly one async script tag in `<head>`, once per document:

```html
<script async src="https://hitsteps.dev/code?code=YOUR_32_CHAR_SITE_CODE"></script>
```

This is the standard loader URL form documented in the Hitsteps install guides; it loads the
same tracker as the dashboard snippet. The served tracker detects route changes automatically
(including Back), ignores query-only updates, and never sends the same URL twice in a row.
Server-rendered HTML carries the tag; hydration does not duplicate it; client-side navigation
keeps the single loader.

## Privacy and build behaviour

- No network calls at build time: the module builds the loader URL from your options.
- No extra tracking: only the standard Hitsteps tracker loads in the visitor's browser,
  exactly as with a manual install. The module itself sets no cookies.
- The site code is validated as 32 lowercase hex characters, so it can never break out of
  the injected script URL.

## Compatibility

- Nuxt `>=3.0.0`. Verified on Nuxt 4.7.1 and Nuxt 3.21.11: one loader in server-rendered
  HTML, automatic route pageviews, clean disabled and uninstalled builds.
- Uses only long-stable Kit APIs: `defineNuxtModule`, `addPlugin`, `createResolver`, plus
  app-level `useHead`/`useRuntimeConfig`.
- Zero runtime npm dependencies. Peer dependency: `@nuxt/kit >=3.0.0` (provided by Nuxt).
- Network: allow `hitsteps.dev` in your CSP/script sources. The tracker follows the privacy
  settings of your Hitsteps site.

## Removal

1. Remove `'nuxt-hitsteps'` from `modules` in `nuxt.config.ts` — this removes the registration.
2. `npm uninstall nuxt-hitsteps`

The build then produces pages without the loader. Nothing else was modified: no tracker
changes, no manual SPA code, no leftover configuration requirement.

To keep the module installed but temporarily stop injection, set `hitsteps: { enabled: false }`.
That is a disable option while installed, not a removal.

## License

MIT © Hitsteps. See [LICENSE](LICENSE).