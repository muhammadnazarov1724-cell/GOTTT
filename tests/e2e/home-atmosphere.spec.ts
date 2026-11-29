import { test, expect } from '@playwright/test'

test('the home scene moves, can be disabled and remembers the choice', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Живой Вестерос', exact: true })
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.home-dragon-flight')).toHaveCount(3)
  await expect(page.locator('.home-warrior')).toHaveCount(2)
  const flight = page.locator('.home-dragon-flight-near')
  const firstPosition = await flight.evaluate((el) => getComputedStyle(el).transform)
  await expect
    .poll(() => flight.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe(firstPosition)
  await page.locator('.characters-section').scrollIntoViewIfNeeded()
  await expect(page.locator('.home-atmosphere')).toHaveAttribute('data-paused', 'true')
  await expect(flight).toHaveCSS('animation-play-state', 'paused')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(page.locator('.home-atmosphere')).toHaveAttribute('data-paused', 'false')
  await toggle.click()
  await expect(page.locator('.home-atmosphere-art')).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('button', { name: 'Оживить Вестерос' })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await page.getByRole('button', { name: 'Bring Westeros to life', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Westeros comes alive' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.locator('.hero-actions a').first().click()
  await expect(page).toHaveURL(/\/seasons$/)
  await expect(page.locator('.home-atmosphere')).toHaveCount(0)
  await page.goto('/houses/lannister')
  await expect(page.locator('.home-atmosphere')).toHaveCount(0)
  await expect(page.locator('.realm-hero')).toBeVisible()
  expect(errors).toEqual([])
})

test('device reduced-motion settings suppress all new animation', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Без анимации', exact: true })).toBeDisabled()
  await expect(page.locator('.home-atmosphere-art')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('.home-atmosphere-art')).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.home-atmosphere-art')).toHaveCount(0)
})

test('the opening scene fits mobile and desktop and leaves navigation usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const width of [360, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('/')
    await expect(page.locator('.home-atmosphere-art')).toBeVisible()
    await expect(page.locator('.hero h1')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    )
    const seasons = page.locator('.hero-actions a').first()
    const rect = await seasons.boundingBox()
    expect(
      await page.evaluate(
        ({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'),
        {
          x: rect!.x + rect!.width / 2,
          y: rect!.y + rect!.height / 2,
        },
      ),
    ).toBe('/seasons')
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        document
          .querySelector('.hero-copy')!
          .getAnimations()
          .map((animation) => animation.finished),
      )
      await Promise.all(
        Array.from(document.querySelectorAll('.hero-picture img')).map((img) =>
          (img as HTMLImageElement).decode(),
        ),
      )
      document
        .querySelector('.home-atmosphere-art')!
        .getAnimations({ subtree: true })
        .forEach((animation) => {
          animation.currentTime = 2200
          animation.pause()
        })
    })
    await page.screenshot({ path: `artifacts/home-alive-${width}.png` })
  }
})
