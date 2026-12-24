export const SITE = {
  name: 'Unsaid',
  url: 'https://unsaid.santi020k.com',
  repositoryUrl: 'https://github.com/santi020k/unsaid',
  authorUrl: 'https://santi020k.com',
  defaultLocale: 'en' as const,
  locales: ['en', 'es'] as const
}

export type SupportedLocale = (typeof SITE.locales)[number]
