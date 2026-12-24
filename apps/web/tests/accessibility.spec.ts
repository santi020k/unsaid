import { expect, test } from '@playwright/test'
import { expectNoUnexpectedAccessibilityViolations } from './helpers/accessibility'

// ── Homepages ────────────────────────────────────────────────────────────────

test('English homepage has no accessibility violations', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('#main-content')).toBeVisible()

  await expectNoUnexpectedAccessibilityViolations(page)
})

test('Spanish homepage has no accessibility violations', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.locator('#main-content')).toBeVisible()

  await expectNoUnexpectedAccessibilityViolations(page)
})

// ── Legal pages ──────────────────────────────────────────────────────────────

test('English privacy page has no accessibility violations', async ({ page }) => {
  await page.goto('/privacy/')

  await expect(page.locator('#main-content')).toBeVisible()

  await expectNoUnexpectedAccessibilityViolations(page)
})

test('Spanish privacy page has no accessibility violations', async ({ page }) => {
  await page.goto('/es/privacy/')

  await expect(page.locator('#main-content')).toBeVisible()

  await expectNoUnexpectedAccessibilityViolations(page)
})

test('English terms page has no accessibility violations', async ({ page }) => {
  await page.goto('/terms/')

  await expect(page.locator('#main-content')).toBeVisible()

  await expectNoUnexpectedAccessibilityViolations(page)
})

test('Spanish terms page has no accessibility violations', async ({ page }) => {
  await page.goto('/es/terms/')

  await expect(page.locator('#main-content')).toBeVisible()

  await expectNoUnexpectedAccessibilityViolations(page)
})

// ── Other states ─────────────────────────────────────────────────────────────

for (const path of ['/nope/', '/es/nope/']) {
  test(`${path} has no accessibility violations`, async ({ page }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(404)

    await expectNoUnexpectedAccessibilityViolations(page)
  })
}

test('the form has no accessibility violations after an error and with a preview', async ({ page }) => {
  await page.goto('/')

  const input = page.getByRole('textbox', { name: 'Say it.' })
  const submit = page.getByRole('button', { name: 'Preview privately' })

  await input.fill('short')

  await submit.click()

  await expect(input).toHaveAttribute('aria-invalid', 'true')

  await expectNoUnexpectedAccessibilityViolations(page)

  await input.fill('This is long enough to preview.')

  await submit.click()

  await expect(page.locator('#truth-preview')).toBeVisible()

  await expectNoUnexpectedAccessibilityViolations(page)
})
