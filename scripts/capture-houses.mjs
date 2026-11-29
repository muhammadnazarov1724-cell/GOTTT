import {chromium} from '@playwright/test'
const browser=await chromium.launch({headless:true})
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'})
await page.goto('http://127.0.0.1:5173/houses')
await page.locator('main h1').waitFor({state:'visible'})
const sigils=page.locator('.house-card .house-sigil')
if(await sigils.count()!==9)throw Error('Expected nine house heraldic images')
for(let index=0;index<9;index++){const sigil=sigils.nth(index);await sigil.scrollIntoViewIfNeeded();await page.waitForFunction(src=>{const img=Array.from(document.images).find(i=>i.getAttribute('src')===src);return img?.complete&&img.naturalWidth>0},await sigil.getAttribute('src'))}
await page.evaluate(()=>{window.scrollTo(0,0);return document.fonts.ready})
await page.screenshot({path:'artifacts/houses-with-real-sigils.png',fullPage:true})
console.log('Verified: all nine authentic house sigil files render successfully.')
await browser.close()
