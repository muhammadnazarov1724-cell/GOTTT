import { chromium } from '@playwright/test'
import fs from 'node:fs'
const files = fs.readdirSync('artifacts').filter(name=>/^character-review-\d+\.html$/.test(name))
const browser=await chromium.launch({headless:true})
const page=await browser.newPage({viewport:{width:1400,height:1400}})
for(const file of files){await page.goto(`http://127.0.0.1:5173/artifacts/${file}`);await page.evaluate(()=>Promise.all(Array.from(document.images).map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve}))));await page.screenshot({path:`artifacts/${file.replace('.html','.png')}`,fullPage:true})}
await browser.close()
