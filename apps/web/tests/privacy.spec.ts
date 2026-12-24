import { expect, test } from '@playwright/test'

const demos = [
  {
    button: 'Preview privately',
    claim: 'The text you type is never stored or sent.',
    field: 'Say it.',
    path: '/',
    policy: '/privacy/'
  },
  {
    button: 'Previsualizar en privado',
    claim: 'El texto que escribes nunca se guarda ni se envía.',
    field: 'Dilo.',
    path: '/es/',
    policy: '/es/privacy/'
  }
]

for (const { button, claim, field, path, policy } of demos) {
  test(`${path} never stores or sends what a visitor writes`, async ({ context, page, baseURL }) => {
    const requests: { body: string; method: string; url: string }[] = []

    // Covers every page and method in the context, including beacons sent while a page closes.
    context.on('request', request => {
      requests.push({ body: request.postData() ?? '', method: request.method(), url: request.url() })
    })

    await page.goto(path)

    await page.evaluate(() => document.fonts.ready)

    const loaded = requests.length
    const input = page.getByRole('textbox', { name: field })

    await input.pressSequentially('confidential words')

    await page.getByRole('button', { name: button }).click()

    await expect(page.locator('#truth-preview-content')).toHaveText('confidential words')

    // Other alphabets use a font from the visitor's device, because fetching one would reveal what they type.
    await input.fill('Правда αλήθεια 真実 ąęł 🙂')

    await page.getByRole('button', { name: button }).click()

    await page.evaluate(() => document.fonts.ready)

    await input.pressSequentially('confidential draft')

    // Typing and previewing make no request of any kind.
    expect(requests.slice(loaded)).toEqual([])

    await page.goto(policy)

    await expect(page.getByText(claim)).toBeVisible()

    await page.goBack()

    await expect(input).toHaveValue('')

    await expect(page.locator('#truth-preview')).toBeHidden()

    await expect(page.locator('#truth-preview-content')).toBeEmpty()

    const stored = await page.evaluate(async () => ({
      cookies: document.cookie,
      databases: await indexedDB.databases(),
      local: localStorage.length,
      session: sessionStorage.length
    }))

    expect(stored).toEqual({ cookies: '', databases: [], local: 0, session: 0 })

    expect(await context.cookies()).toEqual([])

    await page.close()

    for (const request of requests) {
      expect(request.method).toBe('GET')

      expect(new URL(request.url).origin).toBe(baseURL)

      expect(`${decodeURIComponent(request.url)}${request.body}`).not.toContain('confidential')
    }
  })
}

test('the page forgets the text when it is kept for the back button', async ({ page }) => {
  await page.goto('/')

  const input = page.getByRole('textbox', { name: 'Say it.' })

  await input.fill('A truth that should not come back.')

  await page.getByRole('button', { name: 'Preview privately' }).click()

  await input.fill('A second draft.')

  // Browsers fire this event on the way out, before they freeze a page for the back button.
  await page.evaluate(() => {
    window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))
  })

  await expect(input).toHaveValue('')

  await expect(page.locator('#char-count')).toContainText('280')

  await expect(page.locator('#truth-preview')).toBeHidden()

  await expect(page.locator('#form-status')).toBeEmpty()
})

test('the browser refuses any connection the page could try to open', async ({ page }) => {
  await page.goto('/')

  const blocked = await page.evaluate(async () => {
    const violations: string[] = []

    document.addEventListener('securitypolicyviolation', event => {
      violations.push(event.effectiveDirective)
    })

    await fetch('/robots.txt').catch(() => undefined)

    navigator.sendBeacon('/robots.txt', 'text')

    await new Promise(resolve => setTimeout(resolve, 100))

    return violations
  })

  expect(blocked).toEqual(['connect-src', 'connect-src'])
})
