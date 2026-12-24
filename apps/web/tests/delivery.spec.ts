import { expect, test } from '@playwright/test'

import { eyeMarkPaths } from '../src/brand/eye-mark'

const pages = ['/', '/privacy/', '/terms/', '/es/', '/es/privacy/', '/es/terms/']
const missingPages = ['/nope/', '/es/nope/']

for (const path of [...pages, ...missingPages]) {
  test(`${path} loads without errors`, async ({ page }) => {
    const problems: string[] = []

    page.on('console', message => {
      if (message.type() === 'error' || message.type() === 'warning') problems.push(message.text())
    })

    page.on('pageerror', error => problems.push(error.message))

    page.on('requestfailed', request => problems.push(`failed ${request.url()}`))

    await page.goto(path)

    await page.evaluate(() => document.fonts.ready)

    // The browser reports the status of a missing page as a console error.
    expect(problems.filter(problem => !(missingPages.includes(path) && problem.includes('404')))).toEqual([])
  })

  for (const width of [320, 360, 768, 1440]) {
    test(`${path} fits a screen ${String(width)} pixels wide`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })

      await page.goto(path)

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )

      expect(overflow).toBeLessThanOrEqual(0)
    })
  }

  test(`${path} carries the security headers and refuses outside code`, async ({ request }) => {
    const headers = (await request.get(path)).headers()

    expect(headers['content-security-policy']).toContain("default-src 'none'")

    expect(headers['content-security-policy']).toContain("connect-src 'none'")

    expect(headers['content-security-policy']).not.toContain('unsafe-inline')

    expect(headers['strict-transport-security']).toBe('max-age=31536000; includeSubDomains')

    expect(headers['x-content-type-options']).toBe('nosniff')
  })
}

for (const path of pages) {
  test(`${path} stays fresh while its hashed files are cached for a year`, async ({ request }) => {
    const response = await request.get(path)

    expect(response.headers()['cache-control']).toBe('public, max-age=0, must-revalidate, no-transform')

    const [asset] = /\/_astro\/[^"]+\.css/.exec(await response.text()) ?? []
    const cached = await request.get(asset ?? '')

    expect(cached.headers()['cache-control']).toBe('public, max-age=31536000, immutable')
  })
}

for (const path of ['/privacy', '/terms', '/es', '/es/privacy', '/es/terms']) {
  test(`${path} redirects to the address with a trailing slash`, async ({ request }) => {
    const response = await request.get(path, { maxRedirects: 0 })

    expect(response.status()).toBe(307)

    expect(response.headers().location).toBe(`${path}/`)
  })
}

for (const path of ['/banner.png', '/logo.webp', '/favicon-32x32.png', '/android-chrome-192x192.png']) {
  test(`${path} from an earlier version leads to a current image`, async ({ request }) => {
    const response = await request.get(path, { maxRedirects: 0 })

    expect(response.status()).toBe(301)

    const target = await request.get(response.headers().location ?? '')

    expect(target.status()).toBe(200)

    expect(target.headers()['content-type']).toMatch(/^image\//)
  })
}

test('robots.txt and llms.txt describe the public pages', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text()

  expect(robots).toContain('Sitemap: https://unsaid.santi020k.com/sitemap-index.xml')

  const llms = await (await request.get('/llms.txt')).text()

  for (const path of pages) expect(llms).toContain(`(https://unsaid.santi020k.com${path})`)
})

test('the icon draws the same mark as the pages', async ({ request }) => {
  const icon = await (await request.get('/favicon.svg')).text()

  for (const path of eyeMarkPaths) expect(icon).toContain(path)
})
