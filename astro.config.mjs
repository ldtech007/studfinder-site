import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://studfinder.sq523939755.workers.dev',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ja: 'ja',
          ko: 'ko',
          es: 'es',
          de: 'de',
          fr: 'fr',
          'pt-br': 'pt-BR',
          'zh-tw': 'zh-TW',
          'zh-cn': 'zh-CN',
        },
      },
    }),
  ],
});
