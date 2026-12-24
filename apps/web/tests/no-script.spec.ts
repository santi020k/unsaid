import { expect, test } from '@playwright/test'

test.use({ javaScriptEnabled: false })

test('the page reads in full without JavaScript and explains the disabled form', async ({ page }) => {
  await page.goto('/')

  // Text locators skip `noscript`, so this one goes through the element.
  await expect(page.locator('noscript p')).toHaveText('Turn on JavaScript to preview your own text.')

  await expect(page.locator('noscript p')).toBeVisible()

  await expect(page.getByRole('button', { name: 'Preview privately' })).toBeDisabled()

  const hidden = await page
    .locator('[data-animate]')
    .evaluateAll(elements => elements.filter(element => getComputedStyle(element).opacity !== '1').length)

  expect(hidden).toBe(0)
})
