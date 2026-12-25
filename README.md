# nuxt-hitsteps

See who is on your site right now, where they came from and which pages they open. Click heatmaps show you what gets their attention.

Hitsteps web analytics as a [Nuxt module](https://nuxt.com/docs/guide/modules): a one-time
installation that replaces the manual tracking snippet. The standard Hitsteps loader counts
client-side route changes automatically (NuxtLink navigation, browser Back/Forward), so this
module adds no pageview code of its own and no SPA override.

![Hitsteps live visitors and visitor journey, example data](https://raw.githubusercontent.com/Hitsteps/nuxt-hitsteps/main/docs/images/live-visitors.png)

![Hitsteps click heatmap on a page, example data](https://raw.githubusercontent.com/Hitsteps/nuxt-hitsteps/main/docs/images/click-heatmap.png)

See each step for Nuxt, including how to check your first visit, in the [Nuxt install guide](https://www.hitsteps.com/plugin/?type=nuxt).

New to Hitsteps? [Create your Hitsteps account](https://www.hitsteps.com/register.php?utm_source=nuxt&utm_medium=plugin&utm_campaign=nuxt_integration).
Choose your plan and confirm your card to start a 7-day trial. Billing starts after the trial
unless you cancel before it ends. You can add your website and install the tracker during Setup
before trial confirmation.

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

During Setup, open the tracking-code step for your website. If you already have dashboard
access, open **Settings → Tracking Code** for your site. Copy the 32-character hexadecimal
site code after `code=` in the tracking snippet into `hitsteps.siteCode` in `nuxt.config.ts`.
This public tracking identifier is visible in the page loader. Keep your separate API key private.

## Build and check your first visit

1. Rebuild and deploy your Nuxt site after saving the configuration.
2. Open a published page in a private browser window with tracking allowed for the test visit.
   View the page source and look for `hitsteps.dev` to check that the loader is present.
   Loading the script alone does not confirm a recorded visit.
3. Check that Hitsteps received the visit:
   - Signed up directly and still awaiting trial confirmation? Within seven days of signup,
     return to the tracking-code page in Setup and look for **First visit recorded**.
   - If those seven days have elapsed and your account is still pending, choose your plan and
     confirm your card to activate the trial, then check a fresh visit in the live dashboard.
   - Already have dashboard access? Open the live dashboard and look for your test visit.

The first-visit check confirms accepted data from the published page. To check client-side
navigation once you have report access, open another page through a NuxtLink and then use
browser Back. Look for each page change in your visit history. Automatic route counting was
verified on Nuxt 4.7.1 and Nuxt 3.21.11. Query-only updates are treated as described below.

## Options

| Option     | Default | Meaning                                                                    |
| ---------- | ------- | -------------------------------------------------------------------------- |
| `siteCode` | `''`    | 32-character hex site code from Setup or site Settings → Tracking Code. Required. |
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