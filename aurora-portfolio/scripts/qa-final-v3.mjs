import { chromium } from 'playwright'
import os from 'node:os'
import path from 'node:path'
import fs from 'node:fs'
const URL = 'http://localhost:4175/my-portfolio/'
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'mh-final3-'))
console.log('OUT', out)
const browser = await chromium.launch({ channel: 'chromium' })
const errors = []
const report = {}
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('pageerror', (e) => errors.push(String(e)))
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
await page.goto(URL, { waitUntil: 'domcontentloaded' })
await page.waitForTimeout(6000)
await page.screenshot({ path: path.join(out, 'hero.jpg'), type: 'jpeg', quality: 84 })

for (const [sel, name, wait] of [['#about', 'about', 1200], ['#services', 'services', 1200], ['#tech', 'tech', 1200], ['#work', 'work', 1400]]) {
  await page.evaluate((s) => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector(s).scrollIntoView() }, sel)
  await page.waitForTimeout(wait)
  await page.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 84 })
}

await page.evaluate(() => document.querySelector('.band').scrollIntoView())
await page.waitForTimeout(2600)
report.bandCanvas = await page.evaluate(() => !!document.querySelector('.band canvas'))
await page.screenshot({ path: path.join(out, 'band.jpg'), type: 'jpeg', quality: 84 })

await page.evaluate(() => { window.scrollTo(0, 0); document.documentElement.style.scrollBehavior = 'auto' })
await page.waitForTimeout(600)
await page.click('.theme-toggle')
await page.waitForTimeout(1200)
report.theme = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, saved: localStorage.getItem('mh-theme'), heroBg: getComputedStyle(document.querySelector('.hero-frame')).backgroundColor }))
await page.screenshot({ path: path.join(out, 'dark-hero.jpg'), type: 'jpeg', quality: 84 })
await page.evaluate(() => document.querySelector('#work').scrollIntoView())
await page.waitForTimeout(1300)
await page.screenshot({ path: path.join(out, 'dark-work.jpg'), type: 'jpeg', quality: 84 })
await page.evaluate(() => document.querySelector('#about').scrollIntoView())
await page.waitForTimeout(1300)
await page.screenshot({ path: path.join(out, 'dark-about.jpg'), type: 'jpeg', quality: 84 })

report.links = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 2 && !document.querySelector(h)))
report.overflow = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth }))
await page.close()

// tablet
{
  const p = await browser.newPage({ viewport: { width: 768, height: 1024 } })
  p.on('pageerror', (e) => errors.push(String(e)))
  await p.goto(URL, { waitUntil: 'domcontentloaded' })
  await p.waitForTimeout(6000)
  await p.screenshot({ path: path.join(out, 'tablet.jpg'), type: 'jpeg', quality: 84 })
  report.tablet = await p.evaluate(() => ({ font: getComputedStyle(document.querySelector('.hero-display')).fontSize, scrollWidth: document.documentElement.scrollWidth, innerWidth }))
  await p.close()
}

// mobile menu + work
{
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } })
  p.on('pageerror', (e) => errors.push(String(e)))
  await p.goto(URL, { waitUntil: 'domcontentloaded' })
  await p.waitForTimeout(6000)
  await p.click('.bar-toggle')
  await p.waitForTimeout(400)
  report.menu = await p.evaluate(() => ({ open: !document.querySelector('.bar-panel').hidden, links: document.querySelectorAll('.bar-panel a').length }))
  await p.screenshot({ path: path.join(out, 'menu.jpg'), type: 'jpeg', quality: 84 })
  await p.keyboard.press('Escape')
  await p.evaluate(() => document.querySelector('#work').scrollIntoView())
  await p.waitForTimeout(1300)
  await p.screenshot({ path: path.join(out, 'work-mobile.jpg'), type: 'jpeg', quality: 84 })
  await p.evaluate(() => document.querySelectorAll('.pcard')[2].scrollIntoView())
  await p.waitForTimeout(1300)
  await p.screenshot({ path: path.join(out, 'project-mobile.jpg'), type: 'jpeg', quality: 84 })
  await p.close()
}

// reduced motion
{
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  await p.goto(URL, { waitUntil: 'domcontentloaded' })
  await p.waitForTimeout(1600)
  report.reduced = await p.evaluate(() => ({
    intro: !!document.querySelector('.intro'),
    heroOpacity: Number(getComputedStyle(document.querySelector('.hero-intro')).opacity),
    canvas: !!document.querySelector('.sculpt-canvas'),
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth
  }))
  await p.screenshot({ path: path.join(out, 'reduced.jpg'), type: 'jpeg', quality: 84 })
  await p.close()
}

report.errors = errors
console.log(JSON.stringify(report, null, 2))
await browser.close()
