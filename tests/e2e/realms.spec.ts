import { test, expect } from '@playwright/test'
import { houses } from '../../src/data/catalog'
import { houseAtmospheres } from '../../src/data/house-atmospheres'
test('each house has its own loaded landscape, animal motif and bilingual atmosphere', async ({
  page,
  request,
}) => {
  const paths = new Set<string>()
  for (const house of houses) {
    const theme = houseAtmospheres[house.slug]
    paths.add(theme.image)
    const image = await request.get(theme.image)
    expect(image.status()).toBe(200)
    expect(image.headers()['content-type']).toContain('image/jpeg')
    await page.goto(`/houses/${house.slug}`)
    await expect(page.locator('main h1')).toHaveText(house.name.ru)
    await expect(page.locator(`[data-realm="${house.slug}"]`)).toBeVisible()
    await expect(page.locator('.realm-scene')).toHaveCSS(
      'background-image',
      new RegExp(house.slug + '\\.jpg'),
    )
    await expect(page.locator('.realm-scene-caption')).toContainText(theme.creature.ru)
    await page.getByRole('button', { name: 'EN', exact: true }).click()
    await expect(page.locator('main h1')).toHaveText(house.name.en)
    await expect(page.locator('.realm-intro')).toHaveText(theme.title.en)
    await expect(page.locator('.realm-scene-caption')).toContainText(theme.creature.en)
    await page.getByRole('button', { name: 'RU', exact: true }).click()
  }
  expect(paths.size).toBe(9)
})
test('weather can be disabled, persists across houses and respects reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/houses/stark')
  let button = page.getByRole('button', { name: 'Атмосфера включена' })
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('[data-realm-effect="snow"]')).toBeVisible()
  await expect(page.locator('.realm-scene')).toHaveCSS('transform', 'none')
  await button.click()
  await expect(page.locator('.realm-effects')).toHaveCount(0)
  await page.goto('/houses/targaryen')
  await expect(page.getByRole('button', { name: 'Эффекты выключены' })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
  await page.getByRole('button', { name: 'Эффекты выключены' }).click()
  await expect(page.locator('[data-realm-effect="embers"]')).toBeVisible()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Атмосфера включена' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  button = page.getByRole('button', { name: 'Без анимации' })
  await expect(button).toBeDisabled()
  await expect(page.locator('.realm-effects')).toHaveCount(0)
  await expect(page.locator('.realm-scene')).toHaveCSS('animation-name', 'none')
})
for (const width of [360, 768, 1280, 1920])
  test(`all nine realms fit ${width}px with readable titles and working navigation`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 })
    for (const house of houses) {
      await page.goto(`/houses/${house.slug}`)
      await expect(page.locator('main h1')).toHaveText(house.name.ru)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      )
      const title = await page.locator('main h1').boundingBox()
      const hero = await page.locator('.realm-hero').boundingBox()
      const scene = await page.locator('.realm-scene').boundingBox()
      const fill = await page.locator('.realm-scene-fill').boundingBox()
      // The fitted artwork must meet the right border; its backdrop must fill the hero.
      expect(Math.abs(scene!.x + scene!.width - (hero!.x + hero!.width - 1))).toBeLessThan(2)
      expect(fill!.width).toBeGreaterThanOrEqual(hero!.width - 2)
      expect(title!.x).toBeGreaterThanOrEqual(hero!.x)
      expect(title!.x + title!.width).toBeLessThanOrEqual(hero!.x + hero!.width)
      await expect(page.locator('#house-characters')).toContainText('Персонажи дома')
      await expect(page.locator('.realm-navigation>a')).toHaveCount(3)
    }
    await page.goto('/houses/stark')
    await expect(page.locator('main h1')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `artifacts/realm-stark-${width}.png` })
    if (width === 1280 || width === 360) {
      for (const slug of [
        'targaryen',
        'greyjoy',
        'tyrell',
        'martell',
        'arryn',
        'lannister',
        'baratheon',
        'tully',
      ]) {
        await page.goto(`/houses/${slug}`)
        await expect(page.locator('main h1')).toBeVisible()
        await page.evaluate(() => document.fonts.ready)
        await page.screenshot({ path: `artifacts/realm-${slug}-${width}.png` })
      }
    }
  })
