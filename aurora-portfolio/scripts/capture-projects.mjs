import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const out = 'public/projects'
await mkdir(out, { recursive: true })

const sites = [
  { slug: 'nova', url: 'https://momoh-lang.github.io/Nova-official-website-/', wait: 3200, mobileHeight: 640 },
  { slug: 'kebda', url: 'https://sayyed-kebda-demo.m56038918.workers.dev/', wait: 2500, mobileHeight: 844 },
  { slug: 'gymbro', url: 'https://momoh-lang.github.io/GYM-BRO-/', wait: 2200, mobileHeight: 844 }
]

const browser = await chromium.launch({ channel: 'chromium' })

for (const site of sites) {
  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1
  })
  const page = await desktop.newPage()
  await page.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
  await page.waitForTimeout(site.wait)
  await page.screenshot({ path: `${out}/${site.slug}-desktop.jpg`, type: 'jpeg', quality: 80, clip: { x: 0, y: 0, width: 1440, height: 900 } })

  const height = await page.evaluate(() => Math.min(document.body.scrollHeight, 2000))
  await page.screenshot({
    path: `${out}/${site.slug}-tall.jpg`,
    type: 'jpeg',
    quality: 74,
    clip: { x: 0, y: 0, width: 1440, height }
  })
  console.log(site.slug, 'tall', height)

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2
  })
  const mpage = await mobile.newPage()
  await mpage.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
  await mpage.waitForTimeout(site.wait)
  await mpage.screenshot({
    path: `${out}/${site.slug}-mobile.jpg`,
    type: 'jpeg',
    quality: 80,
    clip: { x: 0, y: 0, width: 390, height: site.mobileHeight }
  })
  console.log(site.slug, 'mobile ok')

  await desktop.close()
  await mobile.close()
}

await browser.close()
