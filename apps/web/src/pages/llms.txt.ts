import type { PageMetadata } from '@santi020k/og/metadata'
import type { APIRoute } from 'astro'

import { ui } from '@/i18n/ui'
import { pages, webSite } from '@/lib/seo'
import { SITE } from '@/site.config'

const link = (page: PageMetadata): string =>
  `- [${page.title}](${webSite.resolve(page).canonical}): ${page.description}`

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${ui.en['meta.home_desc']} ${ui.en['about.ended_body']}`,
    '',
    '## English',
    '',
    ...[pages.en.home, pages.en.privacy, pages.en.terms].map(link),
    '',
    '## Español',
    '',
    ...[pages.es.home, pages.es.privacy, pages.es.terms].map(link),
    '',
    '## Project',
    '',
    `- [Project notes](${SITE.authorUrl}/portfolio/unsaid/): Why Unsaid was built and archived`,
    `- [Source code](${SITE.repositoryUrl}): The demo and the original app`,
    ''
  ]

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
