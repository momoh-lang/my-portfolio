import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang, DICT } from '../i18n.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

const RainDropScene = lazy(() => import('../three/RainDropScene.jsx'))

/* Rough duration for a line when speech is unavailable: ~2.7 words/sec + lead-in */
function estimateDuration(text) {
  const words = text.trim().split(/\s+/).length
  return Math.max(2800, Math.round(words * 370) + 1400)
}

/* Voice ranking: Egyptian Arabic first, then US English, then quality hints */
function scoreVoice(v, lang) {
  const code = (v.lang || '').toLowerCase().replace('_', '-')
  if (!code.startsWith(lang)) return -1
  let score = 0
  if (lang === 'ar') {
    if (code.startsWith('ar-eg')) score += 100
    else if (code.startsWith('ar-sa')) score += 30
  } else {
    if (code.startsWith('en-us')) score += 100
    else if (code.startsWith('en-gb')) score += 40
  }
  const name = (v.name || '').toLowerCase()
  if (name.includes('natural')) score += 25
  if (name.includes('google')) score += 20
  if (name.includes('enhanced') || name.includes('premium')) score += 15
  if (name.includes('microsoft')) score += 10
  if (v.localService) score += 3
  if (v.default) score += 1
  return score
}

function pickVoice(voices, lang) {
  let best = null
  let bestScore = 0
  for (const v of voices) {
    const s = scoreVoice(v, lang)
    if (s > bestScore) {
      bestScore = s
      best = v
    }
  }
  return best
}

/* End index of the word that starts at charIndex, used when charLength is 0 */
function wordEnd(text, charIndex) {
  const next = text.indexOf(' ', charIndex)
  return (next === -1 ? text.length : next) - charIndex
}

function useVoices() {
  const [voices, setVoices] = useState([])
  const refresh = () => {
    if (!('speechSynthesis' in window)) return
    const list = window.speechSynthesis.getVoices() || []
    if (list.length) setVoices(list)
  }
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const synth = window.speechSynthesis
    refresh()
    /* Chrome and Edge can fill the voice list late */
    let tries = 0
    const poll = setInterval(() => {
      tries += 1
      refresh()
      if (tries > 20) clearInterval(poll)
    }, 250)
    const onChange = () => refresh()
    synth.addEventListener?.('voiceschanged', onChange)
    return () => {
      clearInterval(poll)
      synth.removeEventListener?.('voiceschanged', onChange)
    }
  }, [])
  return [voices, refresh]
}

export default function Story({ hasWebGL }) {
  const { t, lang } = useLang()
  const reduced = usePrefersReducedMotion()
  const [voices, refreshVoices] = useVoices()

  const [narrationLang, setNarrationLang] = useState(lang)
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState('idle') // idle | playing | paused | ended
  const [runId, setRunId] = useState(0)
  const [showTranscript, setShowTranscript] = useState(false)
  const [revealed, setRevealed] = useState(0)
  const root = useRef()

  /* Shared with the 3D character: speaking state, mouth energy, line index */
  const talk = useRef({ speaking: false, pulse: 0, line: 0 })

  const synthAvailable = typeof window !== 'undefined' && 'speechSynthesis' in window
  const voice = pickVoice(voices, narrationLang)
  const speechMode = synthAvailable && !!voice
  const lines = (DICT[narrationLang] || DICT.en).story.lines
  const isRTL = narrationLang === 'ar'
  const langName = narrationLang === 'ar' ? t.story.voiceArabic : t.story.voiceEnglish

  /* Caption split into words so the text can appear as the voice reaches it */
  const words = useMemo(() => {
    const text = lines[index] || ''
    let pos = 0
    return text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((tok) => {
        const start = pos
        pos += tok.length
        return { tok, start, end: pos, space: /^\s+$/.test(tok) }
      })
  }, [lines, index])

  /* Keep the character in step with the narration state */
  useEffect(() => {
    talk.current.speaking = status === 'playing'
    talk.current.line = index
    if (status !== 'playing') talk.current.pulse = 0
  }, [status, index])

  /* Mouth energy: a soft, irregular pulse while a line is playing */
  useEffect(() => {
    if (status !== 'playing') return
    const id = setInterval(() => {
      talk.current.pulse = Math.max(talk.current.pulse * 0.7, 0.18 + Math.random() * 0.82)
    }, 110)
    return () => clearInterval(id)
  }, [status])

  /* Stop and reset when the narration language changes */
  useEffect(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setStatus('idle')
    setIndex(0)
  }, [narrationLang])

  /* Clean up any speech when the section unmounts */
  useEffect(
    () => () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    },
    []
  )

  /* One line at a time: speech when a voice exists, otherwise a timed subtitle */
  useEffect(() => {
    if (status !== 'playing') return
    const text = lines[index]
    if (!text) {
      setStatus('ended')
      return
    }
    let cancelled = false
    let timer = null
    let safety = null
    let boundarySeen = false
    const synth = 'speechSynthesis' in window ? window.speechSynthesis : null
    const duration = estimateDuration(text)
    const started = Date.now()
    const charsPerSecond = text.length / (duration / 1000)

    setRevealed(0)

    /* Fallback reveal: timed, used when the browser sends no boundary events */
    const revealTimer = setInterval(() => {
      if (cancelled || boundarySeen) return
      const chars = Math.min(text.length, Math.ceil(((Date.now() - started) / 1000) * charsPerSecond))
      setRevealed((r) => Math.max(r, chars))
    }, 120)

    const advance = () => {
      if (cancelled) return
      if (index + 1 < lines.length) setIndex(index + 1)
      else setStatus('ended')
    }

    if (speechMode && synth) {
      synth.cancel()
      const utt = new SpeechSynthesisUtterance(text)
      utt.lang = voice.lang || (narrationLang === 'ar' ? 'ar-EG' : 'en-US')
      utt.voice = voice
      utt.rate = 0.94
      utt.pitch = 1.04
      utt.onstart = () => {
        talk.current.pulse = 1
      }
      utt.onboundary = (e) => {
        boundarySeen = true
        talk.current.pulse = 1
        const len = e.charLength || wordEnd(text, e.charIndex)
        setRevealed((r) => Math.max(r, e.charIndex + len))
      }
      utt.onend = () => {
        if (cancelled) return
        setRevealed(text.length)
        advance()
      }
      utt.onerror = () => {
        if (cancelled) return
        boundarySeen = false
        timer = setTimeout(advance, duration)
      }
      synth.speak(utt)
      /* Safety net: some browsers never fire onend for cancelled utterances */
      safety = setTimeout(() => {
        try {
          synth.cancel()
        } catch {
          /* no-op */
        }
        advance()
      }, duration * 3 + 8000)
    } else {
      timer = setTimeout(advance, duration)
    }

    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
      if (safety) clearTimeout(safety)
      clearInterval(revealTimer)
      if (speechMode && synth) {
        try {
          synth.cancel()
        } catch {
          /* no-op */
        }
      }
    }
  }, [status, index, runId, narrationLang, speechMode, voice, lines])

  /* Stop the voice when the story leaves the screen or the page is left */
  useEffect(() => {
    const stop = () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
      setStatus((s) => (s === 'playing' ? 'paused' : s))
    }
    const onHide = () => {
      if (document.hidden) stop()
    }
    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              if (!entry.isIntersecting) stop()
            },
            { threshold: 0.05 }
          )
        : null
    if (observer && root.current) observer.observe(root.current)
    window.addEventListener('pagehide', stop)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      observer?.disconnect()
      window.removeEventListener('pagehide', stop)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [])

  /* Entrance reveal */
  useEffect(() => {
    if (!root.current || reduced) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-story-reveal]',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } }
      )
    }, root)
    return () => ctx.revert()
  }, [reduced])

  const start = () => {
    refreshVoices()
    setIndex(0)
    setStatus('playing')
    setRunId((r) => r + 1)
  }
  const toggle = () => {
    if (status === 'idle' || status === 'ended') {
      start()
    } else if (status === 'playing') {
      setStatus('paused')
    } else {
      setStatus('playing')
      setRunId((r) => r + 1)
    }
  }

  return (
    <section className="story section" id="story" ref={root}>
      <div className="story-grid">
        <div className="story-copy">
          <div className="section-label" data-story-reveal>
            <span className="rule" />
            <span className="mono">{t.story.label}</span>
          </div>
          <h2 data-story-reveal>{t.story.title}</h2>
          <p className="story-kicker" data-story-reveal>{t.story.kicker}</p>
          <p className="section-sub" data-story-reveal>{t.story.sub}</p>

          <div className="story-lang" data-story-reveal role="group" aria-label={t.story.narrationLang}>
            <span className="mono">{t.story.narrationLang}</span>
            <div className="seg">
              <button
                className={narrationLang === 'en' ? 'seg-btn active' : 'seg-btn'}
                onClick={() => setNarrationLang('en')}
                aria-pressed={narrationLang === 'en'}
              >
                English
              </button>
              <button
                className={narrationLang === 'ar' ? 'seg-btn active' : 'seg-btn'}
                onClick={() => setNarrationLang('ar')}
                aria-pressed={narrationLang === 'ar'}
                lang="ar"
              >
                العربية
              </button>
            </div>
          </div>
        </div>

        <div className="story-stage">
          <div className="drop-scene" data-story-reveal>
            <div className="drop-frame">
              {hasWebGL ? (
                <Suspense fallback={<DropIllustration />}>
                  <RainDropScene active={status === 'playing'} speaking={status === 'playing'} talk={talk} reduced={reduced} />
                </Suspense>
              ) : (
                <DropIllustration />
              )}
              <div className="drop-halo" aria-hidden="true" />
              {hasWebGL ? null : <p className="drop-fallback-note">{t.story.fallbackNote}</p>}
            </div>

            {/* The spoken line lives in the scene, not in a caption box */}
            <div className="scene-caption" dir={isRTL ? 'rtl' : 'ltr'} lang={narrationLang} aria-live="polite">
              <p className={status === 'idle' ? 'scene-line is-idle' : 'scene-line'}>
                {status === 'idle'
                  ? t.story.sceneHint
                  : words.map((w, i) =>
                      w.space ? (
                        <React.Fragment key={`${index}-${i}`}>{w.tok}</React.Fragment>
                      ) : (
                        <span key={`${index}-${i}`} className={status === 'ended' || w.end <= revealed ? 'w on' : 'w'}>
                          {w.tok}
                        </span>
                      )
                    )}
              </p>
              <div className="scene-progress" aria-hidden="true">
                {lines.map((_, i) => (
                  <span key={i} className={i <= index && status !== 'idle' ? 'is-on' : ''} />
                ))}
              </div>
            </div>

            <div className="scene-controls">
              <button
                className="scene-play"
                onClick={toggle}
                aria-label={status === 'playing' ? t.story.pause : status === 'paused' ? t.story.resume : t.story.start}
              >
                {status === 'playing' ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="7" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
                    <rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor" />
                  </svg>
                )}
              </button>
              <button className="scene-icon" onClick={start} aria-label={t.story.replay} title={t.story.replay}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 10a8 8 0 1 1 2.3 6.4M4 5v5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                className="scene-transcript"
                onClick={() => setShowTranscript((s) => !s)}
                aria-expanded={showTranscript}
                aria-controls="story-transcript"
              >
                {showTranscript ? t.story.transcriptHide : t.story.transcript}
              </button>
            </div>
          </div>

          <p className="narration-note">
            {speechMode ? t.story.muteNote : synthAvailable ? t.story.noVoice.replace('{lang}', langName) : t.story.unsupported}
          </p>

          {showTranscript && (
            <ol className="transcript" id="story-transcript" dir={isRTL ? 'rtl' : 'ltr'} lang={narrationLang}>
              {lines.map((line, i) => (
                <li key={line} className={i === index ? 'current' : ''}>
                  <span className="transcript-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}

/* Static drop used when WebGL is unavailable or while the 3D chunk loads */
export function DropIllustration() {
  return (
    <svg className="drop-illustration" viewBox="0 0 260 300" role="img" aria-label="A glowing drop of water with a small face">
      <defs>
        <radialGradient id="dropBody" cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#e6fffb" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#8ff0e4" stopOpacity="0.75" />
          <stop offset="1" stopColor="#3f73c9" stopOpacity="0.5" />
        </radialGradient>
        <linearGradient id="dropRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8fffa" />
          <stop offset="1" stopColor="#7fa6f0" />
        </linearGradient>
        <radialGradient id="dropHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#79e6da" stopOpacity="0.35" />
          <stop offset="1" stopColor="#79e6da" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="130" cy="170" r="120" fill="url(#dropHalo)" />
      <path
        d="M130 22c0 0 74 96 74 160a74 74 0 0 1-148 0C56 118 130 22 130 22Z"
        fill="url(#dropBody)"
        stroke="url(#dropRim)"
        strokeWidth="1.5"
      />
      <ellipse cx="106" cy="140" rx="14" ry="26" fill="#ffffff" opacity="0.35" transform="rotate(-16 106 140)" />
      <g className="drop-face">
        <ellipse cx="108" cy="166" rx="11" ry="13" fill="#eafffb" />
        <ellipse cx="152" cy="166" rx="11" ry="13" fill="#eafffb" />
        <circle cx="109" cy="168" r="5.2" fill="#073039" />
        <circle cx="153" cy="168" r="5.2" fill="#073039" />
        <circle cx="111" cy="166" r="1.6" fill="#ffffff" />
        <circle cx="155" cy="166" r="1.6" fill="#ffffff" />
        <path d="M118 195q12 9 24 0" fill="none" stroke="#d8fffa" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <circle cx="152" cy="196" r="6" fill="#eafffb" opacity="0.7" />
      <circle cx="182" cy="96" r="3" fill="#b7fff4" opacity="0.8" />
      <circle cx="74" cy="214" r="2.4" fill="#b7fff4" opacity="0.7" />
    </svg>
  )
}
