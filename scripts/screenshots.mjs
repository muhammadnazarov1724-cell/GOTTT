import { chromium } from '@playwright/test'
const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ reducedMotion: 'reduce' })
for (const width of [360, 768, 1280, 1920]) {
  await page.setViewportSize({ width, height: width < 700 ? 820 : 1000 })
  await page.goto('http://127.0.0.1:5173/')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `artifacts/home-${width}.png`, fullPage: true })
}
await browser.close()
