import { expect, test } from '@playwright/test'

// ── Skip links ──────────────────────────────────────────────────────────────

test('English page exposes skip link to main content', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content')
})

test('Spanish page exposes skip link to main content', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.getByRole('link', { name: 'Saltar al contenido principal' })).toHaveAttribute(
    'href',
    '#main-content'
  )
})

test('the skip link is the first stop for the keyboard and moves focus to the content', async ({ page }) => {
  await page.goto('/')

  await page.keyboard.press('Tab')

  const skipLink = page.getByRole('link', { name: 'Skip to main content' })

  await expect(skipLink).toBeFocused()

  await expect(skipLink).toBeInViewport()

  await page.keyboard.press('Enter')

  await expect(page.locator('#main-content')).toBeFocused()
})

// ── Language switcher ────────────────────────────────────────────────────────

test('language switcher navigates from English to Spanish', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name: 'Español' }).click()

  await expect(page).toHaveURL('/es/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Las cosas que todos saben')
})

test('language switcher navigates from Spanish to English', async ({ page }) => {
  await page.goto('/es/')

  await page.getByRole('navigation', { name: 'Sitio' }).getByRole('link', { name: 'English' }).click()

  await expect(page).toHaveURL('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('The things everyone knows')
})

test('language switcher on privacy page preserves the legal section', async ({ page }) => {
  await page.goto('/privacy/')

  await page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name: 'Español' }).click()

  await expect(page).toHaveURL('/es/privacy/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Política de privacidad')
})

// ── Logo / brand link ────────────────────────────────────────────────────────

test('logo link returns to English home from a legal page', async ({ page }) => {
  await page.goto('/privacy/')

  await page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name: 'Unsaid', exact: true }).click()

  await expect(page).toHaveURL('/')
})

test('logo link stays at Spanish home when on Spanish page', async ({ page }) => {
  await page.goto('/es/')

  await page.getByRole('navigation', { name: 'Sitio' }).getByRole('link', { name: 'Unsaid', exact: true }).click()

  await expect(page).toHaveURL('/es/')
})

// ── Footer legal nav ─────────────────────────────────────────────────────────

test('English footer privacy link navigates to privacy page', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('navigation', { name: 'Legal' }).getByRole('link', { name: 'Privacy' }).click()

  await expect(page).toHaveURL('/privacy/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Privacy policy')
})

test('English footer terms link navigates to terms page', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('navigation', { name: 'Legal' }).getByRole('link', { name: 'Terms of use' }).click()

  await expect(page).toHaveURL('/terms/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Terms of use')
})

test('Spanish footer privacy link navigates to Spanish privacy page', async ({ page }) => {
  await page.goto('/es/')

  await page.getByRole('navigation', { name: 'Información legal' }).getByRole('link', { name: 'Privacidad' }).click()

  await expect(page).toHaveURL('/es/privacy/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Política de privacidad')
})

test('Spanish footer terms link navigates to Spanish terms page', async ({ page }) => {
  await page.goto('/es/')

  await page
    .getByRole('navigation', { name: 'Información legal' })
    .getByRole('link', { name: 'Términos de uso' })
    .click()

  await expect(page).toHaveURL('/es/terms/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Términos de uso')
})

// ── About section ────────────────────────────────────────────────────────────

test('the header leads to the archive section from any page', async ({ page }) => {
  await page.goto('/es/terms/')

  await page.getByRole('navigation', { name: 'Sitio' }).getByRole('link', { name: 'Acerca de' }).click()

  await expect(page).toHaveURL('/es/#about')

  await expect(page.getByRole('heading', { name: 'Sobre este archivo' })).toBeInViewport()
})

// ── Missing pages ────────────────────────────────────────────────────────────

for (const { alternate, headline, home, path } of [
  { alternate: '/es/', headline: 'Nothing was said here.', home: '/', path: '/nope/' },
  { alternate: '/', headline: 'Aquí nadie dijo nada.', home: '/es/', path: '/es/nope/' }
]) {
  test(`${path} answers 404 with a way back`, async ({ page }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(404)

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(headline)

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)

    await expect(page.locator('#main-content').getByRole('link')).toHaveAttribute('href', home)

    await expect(page.getByRole('navigation').first().locator('a[hreflang]')).toHaveAttribute('href', alternate)
  })
}
