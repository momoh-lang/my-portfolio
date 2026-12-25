import { chromium } from 'playwright'
const browser = await chromium.launch({ channel: 'chromium' })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
await page.goto('http://localhost:4175/my-portfolio/', { waitUntil: 'domcontentloaded' })
await page.waitForTimeout(6500)
const before = await page.evaluate(() => !!document.querySelector('.band canvas'))
await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('.band').scrollIntoView() })
await page.waitForTimeout(3500)
const after = await page.evaluate(() => ({ canvas: !!document.querySelector('.band canvas'), ready: document.querySelector('.band-media')?.classList.contains('is-ready') }))
console.log(JSON.stringify({ before, after, errors }))
await browser.close()
