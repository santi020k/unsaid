import { expect, test } from '@playwright/test'

const MAX_LEN = 280
const MIN_LEN = 10
const belowMin = 'a'.repeat(MIN_LEN - 1)

// ── Form structure ───────────────────────────────────────────────────────────

test('English form has an accessible textarea linked to its heading', async ({ page }) => {
  await page.goto('/')

  const textarea = page.getByRole('textbox', { name: 'Say it.' })

  await expect(textarea).toBeVisible()

  await expect(textarea).toHaveAttribute('aria-labelledby', 'form-heading')
})

test('Spanish form has an accessible textarea linked to its heading', async ({ page }) => {
  await page.goto('/es/')

  const textarea = page.getByRole('textbox', { name: 'Dilo.' })

  await expect(textarea).toBeVisible()

  await expect(textarea).toHaveAttribute('aria-labelledby', 'form-heading')
})

test('form textarea has required and maxlength attributes', async ({ page }) => {
  await page.goto('/')

  const textarea = page.getByRole('textbox', { name: 'Say it.' })

  await expect(textarea).toHaveAttribute('required', '')

  await expect(textarea).toHaveAttribute('maxlength', String(MAX_LEN))
})

test('the empty form shows its hint in both languages', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByPlaceholder('Type your truth here…')).toHaveValue('')

  await page.goto('/es/')

  await expect(page.getByPlaceholder('Escribe tu verdad aquí…')).toHaveValue('')
})

// ── Character count ──────────────────────────────────────────────────────────

test('English character count shows remaining characters on load', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('#char-count')).toContainText(String(MAX_LEN))
})

test('Spanish character count shows remaining characters on load', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.locator('#char-count')).toContainText(String(MAX_LEN))
})

test('character count decrements as the user types', async ({ page }) => {
  await page.goto('/')

  const input = 'Hello, world!'

  await page.getByRole('textbox', { name: 'Say it.' }).fill(input)

  await expect(page.locator('#char-count')).toContainText(String(MAX_LEN - input.length))
})

// ── Validation ───────────────────────────────────────────────────────────────

test('submitting content shorter than minimum shows English error', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('textbox', { name: 'Say it.' }).fill(belowMin)

  await page.getByRole('button', { name: 'Preview privately' }).click()

  await expect(page.locator('#form-status')).toContainText('Too short')
})

test('submitting content shorter than minimum shows Spanish error', async ({ page }) => {
  await page.goto('/es/')

  await page.getByRole('textbox', { name: 'Dilo.' }).fill(belowMin)

  await page.getByRole('button', { name: 'Previsualizar en privado' }).click()

  await expect(page.locator('#form-status')).toContainText('Muy corto')
})

test('submitting content exceeding maximum shows English error', async ({ page }) => {
  await page.goto('/')

  const overLimit = 'a'.repeat(MAX_LEN + 1)
  const textarea = page.getByRole('textbox', { name: 'Say it.' })

  await textarea.fill(overLimit)

  // Browsers enforce maxlength on input events but fill() bypasses it —
  // remove the attribute so the JS validation path is exercised.
  await textarea.evaluate((el: HTMLTextAreaElement, len) => {
    el.removeAttribute('maxlength')

    el.value = 'a'.repeat(len + 1)
  }, MAX_LEN)

  await page.getByRole('button', { name: 'Preview privately' }).click()

  await expect(page.locator('#form-status')).toContainText('Too long')
})

test('form status is not visible before interaction', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('#form-status')).toBeHidden()
})

test('the preview scrolls into view on a small screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })

  await page.goto('/')

  await page.getByRole('textbox', { name: 'Say it.' }).fill('Small screens hide what you just wrote.')

  await page.getByRole('button', { name: 'Preview privately' }).click()

  await expect(page.locator('#truth-preview')).toBeInViewport({ ratio: 1 })
})

test('private preview displays text without storing or publishing it', async ({ page }) => {
  await page.goto('/')

  const input = page.getByRole('textbox', { name: 'Say it.' })
  const content = '<strong>This is just a private preview.</strong>'
  const writes: string[] = []

  page.on('request', request => {
    if (request.method() === 'POST') {
      writes.push(request.url())
    }
  })

  await input.fill(content)

  await page.getByRole('button', { name: 'Preview privately' }).click()

  await expect(page.locator('#truth-preview-content')).toHaveText(content)

  await expect(page.locator('#truth-preview-content strong')).toHaveCount(0)

  await expect(input).toHaveValue('')

  await page.reload()

  await expect(page.locator('#truth-preview')).toBeHidden()

  expect(writes).toEqual([])
})
