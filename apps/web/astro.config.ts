import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://unsaid.santi020k.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: page => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } }
    })
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  build: {
    // Keeps `/es/404.html` as a file, which Cloudflare serves for missing Spanish pages.
    format: 'preserve',
    // The Content Security Policy allows no inline code, so styles and scripts are always files.
    inlineStylesheets: 'never'
  },
  vite: {
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()]
  }
})
