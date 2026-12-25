import { chromium } from 'playwright'
import os from 'node:os'
import path from 'node:path'
import fs from 'node:fs'

const URL = process.env.QA_URL || 'http://localhost:4175/my-portfolio/'
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mh-final-'))
console.log('OUT', outDir)

const browser = await chromium.launch({ channel: 'chromium' })
const report = { errors: [], pages: [] }

for (const [w, h, label] of [[1440, 900, 'desktop'], [390, 844, 'mobile']]) {
  const context = await browser.newContext({ viewport: { width: w, height: h } })
  const page = await context.newPage()
  page.on('pageerror', (error) => report.errors.push(String(error)))
  page.on('console', (message) => {
    if (message.type() === 'error') report.errors.push(message.text())
  })
  await page.goto(URL, { waitUntil: 'load' })
  await page.waitForTimeout(4800)
  const state = await page.evaluate(() => {
    const panel = document.querySelector('.hero-panel')
    const photo = document.querySelector('.hero-photo')
    const name = document.querySelector('.hero-name')
    const signature = document.querySelector('.hero-signature')
    const bar = document.querySelector('.bar')
    return {
      loader: Boolean(document.querySelector('.loader')),
      panelOpacity: Number(getComputedStyle(panel).opacity),
      photoLoaded: photo?.naturalWidth || 0,
      photoOpacity: Number(getComputedStyle(photo).opacity),
      nameBox: name ? name.getBoundingClientRect().toJSON() : null,
      signatureOpacity: Number(getComputedStyle(signature).opacity),
      signatureClip: getComputedStyle(signature).clipPath,
      barZ: getComputedStyle(bar).zIndex,
      loaderZ: (() => {
        const clone = document.querySelector('.bar')
        return clone ? null : null
      })()
    }
  })
  await page.screenshot({ path: path.join(outDir, `hero-${label}.jpg`), type: 'jpeg', quality: 82 })
  await page.evaluate(() => document.querySelector('#work').scrollIntoView())
  await page.waitForTimeout(1600)
  await page.screenshot({ path: path.join(outDir, `work-${label}.jpg`), type: 'jpeg', quality: 82 })
  await page.evaluate(() => document.querySelector('#work .case:nth-child(2)').scrollIntoView())
  await page.waitForTimeout(1200)
  await page.screenshot({ path: path.join(outDir, `work2-${label}.jpg`), type: 'jpeg', quality: 82 })
  report.pages.push({ label, ...state })
  await context.close()
}

await browser.close()
console.log(JSON.stringify(report, null, 2))
