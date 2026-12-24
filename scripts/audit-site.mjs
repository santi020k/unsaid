// Checks the built site for broken links and anchors, repeated ids, sitemap gaps and invalid Cloudflare header rules.
import { auditBuiltSite } from '@santi020k/site/verify'

const { checkedRoutes, findings, ok } = await auditBuiltSite({
  distDir: 'apps/web/dist',
  requireLlmsTxt: true,
  requiredRoutes: ['/', '/privacy/', '/terms/', '/404.html', '/es/', '/es/privacy/', '/es/terms/', '/es/404.html'],
  siteUrl: 'https://unsaid.santi020k.com'
})

for (const { code, message, route } of findings) {
  console.error(`[${code}] ${route}: ${message}`)
}

if (ok) {
  console.log(`${String(checkedRoutes)} pages checked, no problems found.`)
} else {
  process.exitCode = 1
}
