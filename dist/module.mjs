import { defineNuxtModule, createResolver, addPlugin } from '@nuxt/kit';
import { buildLoaderOptions, normalizeSiteCode } from './options.mjs';

export default defineNuxtModule({
  meta: {
    name: 'nuxt-hitsteps',
    version: '0.1.0',
    configKey: 'hitsteps',
    compatibility: {
      nuxt: '>=3.0.0',
    },
  },
  defaults: {
    enabled: true,
    siteCode: '',
  },
  setup(options, nuxt) {
    const result = buildLoaderOptions(options);
    if (!result.ok) {
      if (result.reason === 'missing-site-code' || result.reason === 'invalid-site-code') {
        console.warn(
          '[nuxt-hitsteps] ' + result.reason + ': no Hitsteps loader injected. ' +
          'Copy the 32-character site code from the code= value of your snippet ' +
          '(Settings -> Tracking Code) into hitsteps.siteCode in nuxt.config.',
        );
      }
      return;
    }
    nuxt.options.runtimeConfig.public.hitsteps = {
      siteCode: normalizeSiteCode(options.siteCode),
      loaderUrl: result.url,
    };
    const resolver = createResolver(import.meta.url);
    nuxt.options.build.transpile.push(resolver.resolve('runtime'));
    addPlugin({
      src: resolver.resolve('runtime/loader'),
    });
  },
});