/* Runtime plugin: registers the standard Hitsteps loader as one head script.
 * Runs on server and client (universal). The stable key keeps unhead from
 * duplicating the tag during hydration; client-side route changes never
 * re-run this plugin, so the loader stays exactly once per document.
 * The loader itself counts route changes (including Back) automatically.
 * 'data-cfasync': 'false' opts the tag out of Cloudflare Rocket Loader;
 * unhead renders entry props in object order, so it must lead, before src. */
import { defineNuxtPlugin, useHead, useRuntimeConfig } from '#imports';

export default defineNuxtPlugin({
  setup() {
    const config = useRuntimeConfig().public.hitsteps;
    const url = config && config.loaderUrl;
    if (!url) return;
    useHead({
      script: [
        {
          'data-cfasync': 'false',
          key: 'hitsteps-loader',
          src: url,
          async: true,
          tagPosition: 'head',
        },
      ],
    });
  },
});