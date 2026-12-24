import { expect, test } from '@playwright/test'

test('English homepage has correct title', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('Anonymous truths — Unsaid')
})

test('Spanish homepage has correct title', async ({ page }) => {
  await page.goto('/es/')

  await expect(page).toHaveTitle('Verdades anónimas — Unsaid')
})

test('English homepage renders hero section', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('The things everyone knows')

  await expect(page.getByText('Anonymous. Always.')).toBeVisible()

  await expect(page.getByText('No names. No filters. Just truth.')).toBeVisible()
})

test('Spanish homepage renders hero section', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Las cosas que todos saben')

  await expect(page.getByText('Anónimo. Siempre.')).toBeVisible()

  await expect(page.getByText('Sin nombres. Sin filtros. Solo verdad.')).toBeVisible()
})

test('English homepage renders post form', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('region', { name: 'Say it.' })).toBeVisible()

  await expect(page.getByRole('textbox', { name: 'Say it.' })).toBeVisible()

  await expect(page.getByRole('button', { name: 'Preview privately' })).toBeVisible()
})

test('Spanish homepage renders post form', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.getByRole('region', { name: 'Dilo.' })).toBeVisible()

  await expect(page.getByRole('textbox', { name: 'Dilo.' })).toBeVisible()

  await expect(page.getByRole('button', { name: 'Previsualizar en privado' })).toBeVisible()
})

test('English homepage renders feed section', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('region', { name: 'Sample truths' })).toBeVisible()
})

test('Spanish homepage renders feed section', async ({ page }) => {
  await page.goto('/es/')

  await expect(page.getByRole('region', { name: 'Verdades de ejemplo' })).toBeVisible()
})

test('English privacy page renders with correct title', async ({ page }) => {
  await page.goto('/privacy/')

  await expect(page).toHaveTitle(/Privacy policy.*Unsaid/)

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Privacy policy')
})

test('Spanish privacy page renders with correct title', async ({ page }) => {
  await page.goto('/es/privacy/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Política de privacidad')
})

test('English terms page renders with correct title', async ({ page }) => {
  await page.goto('/terms/')

  await expect(page).toHaveTitle(/Terms.*Unsaid/)

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Terms of use')
})

test('Spanish terms page renders with correct title', async ({ page }) => {
  await page.goto('/es/terms/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Términos de uso')
})

test('archive banner links to the portfolio in the current language', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('link', { name: 'Visit santi020k.com', exact: true })).toHaveAttribute(
    'href',
    'https://santi020k.com/'
  )

  await page.goto('/es/')

  await expect(page.getByRole('link', { name: 'Visitar santi020k.com', exact: true })).toHaveAttribute(
    'href',
    'https://santi020k.com/es/'
  )
})

test('the archive section says what ended and links to the notes and the code', async ({ page }) => {
  await page.goto('/')

  const about = page.getByRole('region', { name: 'About this archive' })

  await expect(about.getByRole('heading', { level: 3 })).toHaveText(['What it was', 'What still works', 'What ended'])

  await expect(about.getByRole('link', { name: 'Read the project notes' })).toHaveAttribute(
    'href',
    'https://santi020k.com/portfolio/unsaid/'
  )

  await expect(about.getByRole('link', { name: 'Browse the source code' })).toHaveAttribute(
    'href',
    'https://github.com/santi020k/unsaid'
  )

  await page.goto('/es/')

  await expect(
    page.getByRole('region', { name: 'Sobre este archivo' }).getByRole('link', { name: 'Leer sobre el proyecto' })
  ).toHaveAttribute('href', 'https://santi020k.com/es/portfolio/unsaid/')
})
