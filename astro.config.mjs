import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://shiftrouter.greenerai.top',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    icon(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', zh: 'zh-CN' },
      },
      // /og/ is the source page for public/og-image.png, not a destination.
      filter: (page) => !page.includes('/og/') && !page.includes('/404'),
      serialize(item) {
        if (item.links && !item.links.some((link) => link.lang === 'x-default')) {
          const enLink = item.links.find((link) => link.lang === 'en');
          if (enLink) {
            item.links.push({ lang: 'x-default', url: enLink.url });
          }
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: false, // EN: /, ZH: /zh/
    },
  },
  server: {
    port: 3000,
  },
  build: {
    assets: 'assets',
  },
});