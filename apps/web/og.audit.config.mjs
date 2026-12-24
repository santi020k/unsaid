import { defineAuditConfig } from '@santi020k/og/audit/config'
import { standardAuditRules } from '@santi020k/og/audit/rules'
import { createLocaleAlternates } from '@santi020k/og/locales'

const siteUrl = 'https://unsaid.santi020k.com'
const requiredRoutes = ['/', '/privacy/', '/terms/', '/es/', '/es/privacy/', '/es/terms/']

const localeOptions = {
  defaultLanguage: 'en',
  locales: [
    { language: 'en', prefix: '' },
    { language: 'es', prefix: 'es' }
  ],
  siteUrl
}

export default defineAuditConfig({
  directory: 'dist',
  failOnWarnings: true,
  launch: { requiredRoutes },
  manifest: 'dist/og/manifest.json',
  requireUniqueImages: true,
  siteUrl,
  ...standardAuditRules({
    alternates: {
      expectedAlternates: page =>
        requiredRoutes.includes(page.route) ? createLocaleAlternates(page.route, localeOptions) : [],
      requireLocalTargets: true,
      severity: 'error'
    },
    browser: { requireInstallable: true, severity: 'error' },
    robots: {
      expectedSitemaps: [`${siteUrl}/sitemap-index.xml`],
      requiredDirectives: [{ name: 'Allow', value: '/' }]
    },
    sitemap: { reportOrphans: true }
  })
})
