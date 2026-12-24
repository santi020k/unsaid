import { AxeBuilder } from '@axe-core/playwright'
import { expect, type Page } from '@playwright/test'

/**
 * Runs axe-core on the whole page after its entrance animations settle, so colors are not measured mid-fade,
 * and fails on any violation.
 */
export const expectNoUnexpectedAccessibilityViolations = async (page: Page) => {
  await page.evaluate(async () => {
    document.querySelectorAll('[data-animate]').forEach(element => {
      element.classList.add('is-visible')
    })

    await new Promise<void>(resolve =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          resolve()
        })
      )
    )

    const finiteAnimations = document
      .getAnimations()
      .filter(animation => animation.effect?.getTiming().iterations !== Number.POSITIVE_INFINITY)

    await Promise.all(finiteAnimations.map(animation => animation.finished.catch(() => undefined)))
  })

  const { violations } = await new AxeBuilder({ page }).analyze()

  expect(violations).toEqual([])
}
