import { expect, type Page, test } from '@playwright/test'

const SITE_URL = 'https://unsaid.santi020k.com'

const readGraph = async (page: Page) => {
  const raw = await page.locator('script[type="application/ld+json"]').textContent()

  return JSON.parse(raw ?? '{}') as { '@context': string; '@graph': Record<string, unknown>[] }
}

// ── Canonical & hreflang ─────────────────────────────────────────────────────

test('English homepage has correct canonical URL', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE_URL}/`)
})

test('Spanish homepage has correct canonical URL', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE_URL}/es/`)
})

test('English homepage has hreflang alternate links for both locales', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', `${SITE_URL}/`)

  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', `${SITE_URL}/es/`)

  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', `${SITE_URL}/`)
})

test('Spanish homepage has correct hreflang alternate links', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', `${SITE_URL}/`)

  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', `${SITE_URL}/es/`)
})

// ── Meta description ─────────────────────────────────────────────────────────

test('English homepage has meta description', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /^Unsaid was an anonymous writing app in English and Spanish/
  )
})

test('Spanish homepage has meta description', async ({ page }) => {
  await page.goto('/es/')

  const meta = page.locator('meta[name="description"]')

  await expect(meta).toHaveAttribute('content')

  const text = await meta.getAttribute('content')

  expect(text?.length ?? 0).toBeGreaterThan(10)
})

// ── Open Graph ───────────────────────────────────────────────────────────────

test('English homepage has correct Open Graph tags', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website')

  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Anonymous truths — Unsaid')

  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE_URL}/`)

  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /^https:\/\/unsaid\.santi020k\.com\/og\/home-en\.png\?v=[0-9a-f]+$/
  )

  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US')
})

test('Spanish homepage has correct Open Graph locale', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_CO')

  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE_URL}/es/`)
})

// ── Twitter card ─────────────────────────────────────────────────────────────

test('pages have Twitter summary_large_image card', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image')

  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    /^https:\/\/unsaid\.santi020k\.com\/og\/home-en\.png\?v=[0-9a-f]+$/
  )
})

// ── JSON-LD structured data ──────────────────────────────────────────────────

test('English homepage has valid WebSite JSON-LD schema', async ({ page }) => {
  await page.goto('/')

  const schema = await readGraph(page)

  expect(schema['@context']).toBe('https://schema.org')

  expect(schema['@graph']).toContainEqual(
    expect.objectContaining({ '@type': 'WebSite', name: 'Unsaid', url: `${SITE_URL}/` })
  )

  expect(schema['@graph']).toContainEqual(expect.objectContaining({ '@type': 'WebPage', inLanguage: 'en-US' }))

  expect(schema['@graph']).toContainEqual(expect.objectContaining({ '@type': 'Person', name: 'Santiago Molina' }))
})

test('Spanish pages declare their language in the JSON-LD schema', async ({ page }) => {
  await page.goto('/es/')

  const schema = await readGraph(page)

  expect(schema['@graph']).toContainEqual(expect.objectContaining({ '@type': 'WebPage', inLanguage: 'es-CO' }))
})

// ── robots meta ──────────────────────────────────────────────────────────────

test('pages are indexable', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^index, follow/)
})
