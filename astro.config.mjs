// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { astroExpressiveCode } from 'astro-expressive-code';
import { defineConfig, fontProviders } from 'astro/config';
import { Locale, LocaleTag } from '@/constants/i18n';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.sanchezpizarro.com',
  integrations: [
    astroExpressiveCode({
      themes: ['nord'],
      emitExternalStylesheet: false,
      styleOverrides: {
        borderRadius: '0.5rem',
        codeFontSize: '0.75rem',
        frames: {
          shadowColor: 'transparent',
        },
      },
    }),
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: Locale.En,
        locales: LocaleTag,
      },
    }),
  ],
  i18n: {
    locales: Object.values(Locale),
    defaultLocale: Locale.En,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Geist Mono',
      cssVariable: '--font-geist',
      weights: [200, 300, 400, 500, 600, 700],
      styles: ['normal'],
      fallbacks: ['monospace'],
    },
    {
      provider: fontProviders.google(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      weights: [300, 400],
      styles: ['normal', 'italic'],
      fallbacks: ['serif'],
    },
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          silenceDeprecations: [
            'import',
            'slash-div',
            'global-builtin',
            'color-functions',
          ],
        },
      },
    },
  },
});
