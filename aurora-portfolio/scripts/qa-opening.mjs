import { chromium } from 'playwright'
import os from 'node:os'
import path from 'node:path'
import fs from 'node:fs'

const URL = process.env.QA_URL || 'http://localhost:4175/my-portfolio/'
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mh-open-'))
const videoDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mh-video-'))
console.log('OUT', outDir)

const browser = await chromium.launch({ channel: 'chromium' })

// 1. Record the first load at normal speed.
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: videoDir, size: { width: 1280, height: 720 } }
})
const page = await context.newPage()
const errors = []
page.on('pageerror', (error) => errors.push(String(error)))
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
await page.goto(URL, { waitUntil: 'load' })
await page.waitForTimeout(4200)
const video = page.video()
await context.close()
const videoPath = await video.path()
console.log('VIDEO', videoPath, fs.statSync(videoPath).size)

// 2. Pull frames out of the video with the browser's own decoder.
const reader = await browser.newPage()
const dataUrl = `data:video/webm;base64,${fs.readFileSync(videoPath).toString('base64')}`
await reader.goto('about:blank')
const meta = await reader.evaluate(async (src) => {
  const video = document.createElement('video')
  video.muted = true
  video.src = src
  video.crossOrigin = 'anonymous'
  document.body.append(video)
  await new Promise((resolve, reject) => {
    video.onloadeddata = resolve
    video.onerror = () => reject(new Error('video load failed'))
  })
  window.__video = video
  return { duration: video.duration, width: video.videoWidth, height: video.videoHeight }
}, dataUrl)
console.log('META', JSON.stringify(meta))

const times = []
for (let t = 0; t <= Math.min(meta.duration, 5.2); t += 0.2) times.push(Number(t.toFixed(1)))
const frames = []
for (const time of times) {
  const frame = await reader.evaluate(async (t) => {
    const video = window.__video
    await new Promise((resolve) => {
      video.onseeked = resolve
      video.currentTime = t
    })
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d').drawImage(video, 0, 0)
    return canvas.toDataURL('image/jpeg', 0.72)
  }, time)
  const file = path.join(outDir, `frame-${time.toFixed(1)}.jpg`)
  fs.writeFileSync(file, Buffer.from(frame.split(',')[1], 'base64'))
  frames.push({ time, file })
}

console.log(JSON.stringify({ frames, errors }, null, 2))
await browser.close()
