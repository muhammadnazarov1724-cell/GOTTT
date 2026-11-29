import { test, expect, type Page } from '@playwright/test'
let clip: Buffer
// An original colored test pattern, generated in an isolated page. It is never
// configured in the shipped catalog or presented as an episode to site users.
test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage()
  await page.goto('/')
  const data = await page.evaluate(async () => {
    const canvas = document.createElement('canvas')
    canvas.width = 160
    canvas.height = 90
    const context = canvas.getContext('2d')!
    let tick = 0
    const timer = setInterval(() => {
      context.fillStyle = tick++ % 2 ? '#bca372' : '#172331'
      context.fillRect(0, 0, 160, 90)
    }, 100)
    const stream = canvas.captureStream(10)
    const recorder = new MediaRecorder(stream, { mimeType: 'video/mp4;codecs=avc1.42001E' })
    const chunks: BlobPart[] = []
    const finished = new Promise<string>((resolve) => {
      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result).split(',')[1])
        reader.readAsDataURL(new Blob(chunks, { type: 'video/mp4' }))
      }
    })
    recorder.start()
    await new Promise((resolve) => setTimeout(resolve, 3200))
    recorder.stop()
    clearInterval(timer)
    stream.getTracks().forEach((t) => t.stop())
    return finished
  })
  clip = Buffer.from(data, 'base64')
  await page.close()
})
async function configure(page: Page, kind: 'valid' | 'hls-error' | 'invalid' = 'valid') {
  if (kind === 'hls-error')
    await page.addInitScript(() => {
      const native = HTMLMediaElement.prototype.canPlayType
      HTMLMediaElement.prototype.canPlayType = function (type) {
        return /mpegurl/i.test(type) ? '' : native.call(this, type)
      }
    })
  const sources =
    kind === 'valid'
      ? [
          { id: 'ru', url: '/__test__/clip.mp4?ru', type: 'mp4', language: 'ru', label: 'Русский' },
          { id: 'en', url: '/__test__/clip.mp4?en', type: 'mp4', language: 'en', label: 'English' },
        ]
      : [
          {
            id: 'test',
            url: kind === 'hls-error' ? '/__test__/absent.m3u8' : '/__test__/invalid.mp4',
            type: kind === 'hls-error' ? 'hls' : 'mp4',
            label: 'Test',
          },
        ]
  const subtitles =
    kind === 'valid'
      ? [
          { url: '/__test__/ru.vtt', language: 'ru', label: 'Русские' },
          { url: '/__test__/en.vtt', language: 'en', label: 'English' },
        ]
      : []
  await page.route('**/src/data/media.ts*', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: `export const episodeMedia = { s1e1: ${JSON.stringify({ sources, subtitles })} }; export const mediaFor = id => episodeMedia[id] ?? { sources: [], subtitles: [] };`,
    }),
  )
  await page.route('**/__test__/**', (route) => {
    const url = route.request().url()
    if (url.includes('absent')) return route.fulfill({ status: 404, body: 'Missing test source' })
    if (url.includes('invalid'))
      return route.fulfill({ contentType: 'video/mp4', body: 'Invalid test data' })
    if (url.includes('.vtt'))
      return route.fulfill({
        contentType: 'text/vtt',
        body: 'WEBVTT\n\n00:00.000 --> 00:03.000\nOriginal test subtitle\n',
      })
    return route.fulfill({
      contentType: 'video/mp4',
      body: clip,
      headers: { 'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes' },
    })
  })
}
test('connected MP4 plays, saves actual position and restores it after reload', async ({
  page,
}) => {
  await configure(page)
  await page.goto('/watch/1/1')
  const video = page.locator('video')
  await expect(video).toBeVisible()
  await expect
    .poll(() =>
      video.evaluate((v: HTMLVideoElement) => Number.isFinite(v.duration) && v.duration > 0),
    )
    .toBe(true)
  await video.evaluate(async (v: HTMLVideoElement) => {
    v.muted = true
    await v.play()
  })
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.5)
  await video.evaluate((v: HTMLVideoElement) => v.pause())
  const saved = await page.evaluate(
    () => JSON.parse(localStorage.getItem('westeros.v1.progress') ?? '{}').s1e1.position as number,
  )
  expect(saved).toBeGreaterThan(0.5)
  await page.reload()
  await expect
    .poll(() => page.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.4)
  await expect(page.getByRole('combobox', { name: 'Качество', exact: true })).toHaveCount(0)
})
test('audio choice is independent of UI language and WebVTT can be selected', async ({ page }) => {
  await configure(page)
  await page.goto('/watch/1/1')
  await page.getByRole('combobox', { name: 'Источник / аудио' }).selectOption('en')
  await expect.poll(() => page.locator('video').getAttribute('src')).toContain('?en')
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await expect(page.getByRole('combobox', { name: 'Source / audio' })).toHaveValue('en')
  await page.getByRole('combobox', { name: 'Subtitles', exact: true }).selectOption('ru')
  await expect
    .poll(() =>
      page
        .locator('video')
        .evaluate(
          (v: HTMLVideoElement) => Array.from(v.textTracks).find((t) => t.language === 'ru')?.mode,
        ),
    )
    .toBe('showing')
  await page.getByRole('button', { name: 'RU', exact: true }).click()
  await expect(page.getByRole('combobox', { name: 'Источник / аудио' })).toHaveValue('en')
  await page.reload()
  await expect(page.getByRole('combobox', { name: 'Источник / аудио' })).toHaveValue('en')
})
test('HLS network failure provides an error and a retry action', async ({ page }) => {
  await configure(page, 'hls-error')
  await page.goto('/watch/1/1')
  await expect(page.getByRole('heading', { name: 'Источник недоступен' })).toBeVisible({
    timeout: 15000,
  })
  await expect(page.getByRole('button', { name: 'Повторить' })).toBeVisible()
})
test('invalid MP4 reports unsupported format rather than offering fake playback', async ({
  page,
}) => {
  await configure(page, 'invalid')
  await page.goto('/watch/1/1')
  await expect(
    page.getByRole('heading', { name: /Формат не поддерживается|Не удалось декодировать видео/ }),
  ).toBeVisible()
})
