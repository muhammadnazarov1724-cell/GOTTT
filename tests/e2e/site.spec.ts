import { test, expect } from '@playwright/test'
import { characters, actors } from '../../src/data/people'
import { houses } from '../../src/data/catalog'
test('all routes render and invalid entries produce a useful 404', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  for (const path of [
    '/',
    '/seasons',
    ...Array.from({ length: 8 }, (_, i) => `/seasons/${i + 1}`),
    '/watch/1/1',
    '/watch/8/6',
    '/characters',
    ...characters.map((c) => '/characters/' + c.slug),
    ...actors.map((a) => '/actors/' + a.slug),
    '/houses',
    ...houses.map((h) => '/houses/' + h.slug),
    '/about',
    '/favorites',
  ]) {
    await page.goto(path)
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('main')).not.toContainText('За краем карты')
  }
  for (const path of [
    '/seasons/9',
    '/seasons/01',
    '/watch/7/8',
    '/watch/8/7',
    '/watch/0/1',
    '/characters/unknown',
    '/actors/unknown',
    '/houses/unknown',
    '/lost',
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: 'За краем карты' })).toBeVisible()
  }
  expect(errors).toEqual([])
})
test('responsive layouts have no horizontal overflow at requested widths', async ({ page }) => {
  for (const width of [360, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 1000 })
    for (const path of [
      '/',
      '/seasons',
      '/seasons/1',
      '/watch/1/1',
      '/characters',
      '/characters/jon-snow',
      '/actors/peter-dinklage',
      '/houses',
      '/houses/targaryen',
      '/about',
      '/favorites',
    ]) {
      await page.goto(path)
      await expect(page.locator('main h1')).toBeVisible()
      const sizes = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        width: innerWidth,
      }))
      expect(sizes.scroll, `${path} at ${width}px`).toBeLessThanOrEqual(sizes.width)
    }
  }
})
test('language, spoiler setting, bookmarks and watched status survive reload', async ({ page }) => {
  await page.goto('/characters/jon-snow')
  await expect(page.getByText('Джон вступает в Ночной Дозор', { exact: false })).toHaveCount(0)
  await page.getByRole('button', { name: 'Показать', exact: true }).click()
  await expect(page.getByText('Джон вступает в Ночной Дозор', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: 'В избранное', exact: true }).click()
  await page.goto('/favorites')
  await expect(page.locator('main').getByRole('heading', { name: 'Джон Сноу' })).toBeVisible()
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await expect(page.locator('main h1')).toHaveText('Favorites.')
  await page.reload()
  await expect(page.locator('main h1')).toHaveText('Favorites.')
  await page.getByRole('switch', { name: 'Hide spoilers' }).click()
  await page.goto('/characters/jon-snow')
  await expect(page.getByText('Jon joins the Night’s Watch', { exact: false })).toBeVisible()
  await page.goto('/watch/1/1')
  await page.getByRole('button', { name: 'Mark as watched', exact: true }).first().click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Watched', exact: true }).first()).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByRole('heading', { name: 'Video is not connected yet' })).toBeVisible()
  await expect(page.locator('video')).toHaveCount(0)
})
test('global search works in both languages, filters results and closes on Escape', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Поиск', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.getByRole('textbox').fill('Harington')
  await dialog.getByRole('link', { name: 'Кит Харингтон' }).click()
  await expect(page).toHaveURL(/actors\/kit-harington/)
  await page.getByRole('button', { name: 'Поиск', exact: true }).click()
  await page.getByRole('textbox').fill('Зима близко')
  await dialog.getByRole('button', { name: 'Серии', exact: true }).click()
  await dialog.getByRole('link', { name: 'Зима близко' }).click()
  await expect(page).toHaveURL(/watch\/1\/1/)
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
test('corrupted storage recovers and persisted progress creates a resume card', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem('westeros.v1.favorites', '{broken')
    localStorage.setItem('westeros.v1.watched', 'null')
    localStorage.setItem('westeros.v1.language', '"bad"')
    localStorage.setItem(
      'westeros.v1.progress',
      JSON.stringify({ s1e1: { position: 300, duration: 3600, updatedAt: Date.now() } }),
    )
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Продолжить историю.' })).toBeVisible()
  await page.locator('.resume-card').click()
  await expect(page).toHaveURL(/watch\/1\/1/)
  await expect(page.getByRole('heading', { name: 'Видео пока не подключено' })).toBeVisible()
})
test('mobile menu supports navigation and keyboard focus stays visible', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Меню', exact: true }).click()
  await expect(page.getByRole('navigation', { name: 'Мобильная навигация' })).toBeVisible()
  await page.locator('#mobile-menu').getByRole('link', { name: 'Персонажи', exact: true }).click()
  await expect(page).toHaveURL(/characters$/)
  await expect(page.locator('#mobile-menu')).toHaveCount(0)
  await expect(page.locator('main h1')).toBeVisible()
  await page.keyboard.press('Tab')
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle)
  expect(outline).not.toBe('none')
})
