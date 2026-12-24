import { createLocaleAlternates } from '@santi020k/og/locales'
import type { PageMetadata } from '@santi020k/og/metadata'
import { defineSite } from '@santi020k/og/site'

import { type UIKey, ui } from '../i18n/ui.ts'
import { SITE, type SupportedLocale } from '../site.config.ts'

export type PageName = 'home' | 'notFound' | 'privacy' | 'terms'

const openGraphLocales: Record<SupportedLocale, string> = { en: 'en_US', es: 'es_CO' }
const prefixes: Record<SupportedLocale, string> = { en: '', es: '/es' }

export const webSite = defineSite({
  colorScheme: 'dark',
  icons: true,
  jsonLd: {
    publisher: { name: 'Santiago Molina', type: 'Person', url: SITE.authorUrl }
  },
  manifest: true,
  publicImagePath: '/og',
  siteName: SITE.name,
  siteUrl: SITE.url,
  themeColor: '#0b0b0b',
  titleTemplate: `%s — ${SITE.name}`,
  defaults: {
    authors: ['Santiago Molina'],
    robots: { follow: true, index: true, maxImagePreview: 'large', maxSnippet: -1, maxVideoPreview: -1 },
    twitter: { card: 'summary_large_image' },
    type: 'website'
  }
})

const localeOptions = {
  defaultLanguage: SITE.defaultLocale,
  locales: SITE.locales.map(language => ({ language, prefix: prefixes[language].slice(1) })),
  siteUrl: SITE.url
}

const text = (locale: SupportedLocale, key: UIKey): string => ui[locale][key]

const indexablePage = (
  locale: SupportedLocale,
  name: Exclude<PageName, 'notFound'>,
  path: string,
  title: UIKey,
  description: UIKey
): PageMetadata => {
  const pathname = `${prefixes[locale]}${path}`

  return webSite.page({
    alternateLocales: SITE.locales.filter(other => other !== locale).map(other => openGraphLocales[other]),
    alternates: createLocaleAlternates(pathname, localeOptions),
    description: text(locale, description),
    image: { alt: text(locale, `og.${name}_alt`), height: 630, output: `${name}-${locale}.png`, width: 1200 },
    locale: openGraphLocales[locale],
    pathname,
    title: text(locale, title)
  })
}

const notFoundPage = (locale: SupportedLocale): PageMetadata =>
  webSite.page({
    description: text(locale, 'not_found.body'),
    jsonLd: false,
    locale: openGraphLocales[locale],
    pathname: `${prefixes[locale]}/404.html`,
    robots: { follow: false, index: false },
    title: text(locale, 'not_found.title')
  })

const createPages = (locale: SupportedLocale): Record<PageName, PageMetadata> => ({
  home: indexablePage(locale, 'home', '/', 'meta.home_title', 'meta.home_desc'),
  notFound: notFoundPage(locale),
  privacy: indexablePage(locale, 'privacy', '/privacy/', 'legal.privacy_title', 'legal.privacy_desc'),
  terms: indexablePage(locale, 'terms', '/terms/', 'legal.terms_title', 'legal.terms_desc')
})

/** Every page's metadata, by language. The layout, the social cards and the SEO audit all read it. */
export const pages: Record<SupportedLocale, Record<PageName, PageMetadata>> = {
  en: createPages('en'),
  es: createPages('es')
}
