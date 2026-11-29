import { test, expect } from '@playwright/test'
import { houses } from '../../src/data/catalog'

test('all nine houses contain separately grouped representatives with working character links', async ({
  page,
}) => {
  for (const house of houses) {
    await page.goto(`/houses/${house.slug}`)
    await expect(page.getByRole('heading', { name: 'Персонажи дома', exact: true })).toBeVisible()
    const family = page.locator('[data-connection-group="family"]')
    await expect(family).toHaveCount(1)
    expect(await family.locator('.character-card').count()).toBeGreaterThan(0)
    await expect(page.locator('[data-portrait="actor"]')).toHaveCount(0)
    const card = family.locator('.character-card').first()
    const name = await card.locator('h3').textContent()
    await card.getByRole('link', { name: 'О персонаже', exact: true }).click()
    await expect(page.locator('main h1')).toHaveText(name!)
    await expect(page.getByRole('heading', { name: 'Кто играет персонажа' })).toBeVisible()
  }
})
test('family, marriage and service are distinct; later memberships are hidden', async ({
  page,
}) => {
  for (const [house, id, group] of [
    ['stark', 'catelyn-stark', 'marriage'],
    ['tully', 'catelyn-stark', 'family'],
    ['stark', 'theon-greyjoy', 'service'],
    ['tyrell', 'olenna-tyrell', 'marriage'],
    ['martell', 'ellaria-sand', 'service'],
  ] as const) {
    await page.goto(`/houses/${house}`)
    await expect(
      page.locator(`[data-connection-group="${group}"] [data-character-id="${id}"]`),
    ).toHaveCount(1)
  }
  await page.goto('/houses/targaryen')
  await expect(page.locator('[data-character-id="jon-snow"]')).toHaveCount(0)
  await expect(page.locator('[data-character-id="maester-aemon"]')).toHaveCount(0)
  await page
    .locator('.later-connections')
    .getByRole('button', { name: 'Показать', exact: true })
    .click()
  await expect(
    page.locator('[data-connection-group="family"] [data-character-id="jon-snow"]'),
  ).toBeVisible()
  await page.goto('/characters/jon-snow')
  await expect(page.locator('.character-original-name')).toHaveText('Jon Snow')
  await expect(page.locator('main').getByRole('link', { name: /Рейгар Таргариен/ })).toHaveCount(0)
  await page
    .locator('.character-story')
    .getByRole('button', { name: 'Показать', exact: true })
    .click()
  await expect(
    page.locator('.character-story').getByRole('link', { name: /Рейгар Таргариен/ }),
  ).toBeVisible()
})
test('house filter, translations and search share the expanded catalog', async ({ page }) => {
  await page.goto('/characters')
  await page.getByRole('combobox').selectOption('targaryen')
  await expect(page.locator('[data-character-id="jon-snow"]')).toHaveCount(0)
  await page.getByRole('switch', { name: 'Скрывать спойлеры' }).click()
  await expect(page.locator('[data-character-id="jon-snow"]')).toHaveCount(1)
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await expect(page.locator('main')).toContainText('70 characters')
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await page.getByRole('dialog').getByRole('textbox').fill('Pedro Pascal')
  await page
    .getByRole('dialog')
    .getByRole('link', { name: /Pedro Pascal/ })
    .click()
  await expect(page).toHaveURL(/characters\/oberyn-martell#cast$/)
  await expect(page.getByRole('heading', { name: 'Who plays the character' })).toBeVisible()
  await expect(page.locator('.cast-credit')).toContainText('Pedro Pascal')
  await page.getByRole('button', { name: 'RU', exact: true }).click()
  await expect(page.locator('main h1')).toHaveText('Оберин Мартелл')
  await expect(page.locator('.cast-credit')).toContainText('Педро Паскаль')
})
test('character portraits use series frames while actor pages retain real headshots', async ({
  page,
}) => {
  await page.goto('/characters/jon-snow')
  const characterImage = page.locator('.profile-layout aside [data-portrait="character"] img')
  await expect(characterImage).toBeVisible()
  await expect(characterImage).toHaveAttribute('src', '/images/characters/jon-snow.jpg')
  await expect
    .poll(() => characterImage.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0)
  await page.getByRole('link', { name: 'Страница актёра', exact: true }).click()
  await expect(page).toHaveURL(/actors\/kit-harington$/)
  const image = page.locator('[data-portrait="actor"] img')
  await expect(image).toBeVisible()
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0)
})
test('an unavailable authorized character image falls back to a thematic placeholder', async ({
  page,
}) => {
  await page.route('**/src/data/character-images.ts*', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: `export const characterImages={"jon-snow":{src:"/__test-character-missing.jpg",characterId:"jon-snow",kind:"official-promo",rightsVerified:true,spoiler:false,author:"Test fixture",license:"Test only",licenseUrl:"https://example.com/test",source:"https://example.com/test",objectPosition:"50% 20%",alt:{ru:"Джон Сноу — тест недоступного кадра",en:"Jon Snow — missing test still"}}};export const approvedCharacterImage=id=>characterImages[id];`,
    }),
  )
  await page.route('**/__test-character-missing.jpg', (route) =>
    route.fulfill({ status: 404, body: 'Unavailable test image' }),
  )
  await page.goto('/characters/jon-snow')
  await expect(page.locator('.profile-layout aside [data-portrait="placeholder"]')).toBeVisible()
  await expect(page.locator('.profile-layout aside img')).toHaveCount(0)
})
for (const width of [360, 768, 1280, 1920])
  test(`all house groups and new profiles fit ${width}px in RU and EN`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const path of [
      ...houses.map((h) => `/houses/${h.slug}`),
      '/characters/margaery-tyrell',
      '/characters/ellaria-sand',
      '/characters/elia-martell',
    ]) {
      await page.goto(path)
      await expect(page.locator('main h1')).toBeVisible()
      for (const language of ['EN', 'RU']) {
        await page.getByRole('button', { name: language, exact: true }).click()
        await expect(page.locator('main h1')).toBeVisible()
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          width,
        )
        await expect(page.locator('main')).not.toContainText('connection_')
        await expect(page.locator('main')).not.toContainText('characterCatalogIntro')
      }
    }
    await page.goto('/houses/tyrell')
    await expect(page.locator('main h1')).toHaveText('Тиреллы')
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `artifacts/house-tyrell-${width}.png`, fullPage: true })
  })
