import { useEffect, useRef, useState } from 'react'

/**
 * Opening curtain, built from the reference video: a cream panel with a soft
 * diagonal seam covers the viewport, then splits slowly away to reveal the dark
 * room. The halves fade as they leave so there is no hard cut.
 *
 * The move is a CSS animation, not a timer-driven class, so a slow first frame
 * cannot apply the open state and the removal in the same paint. The panel is
 * removed when the animation reports that it finished, with a safe fallback.
 * It never blocks the page: pointer events stay off.
 */
export default function Loader() {
  const [gone, setGone] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGone(true)
      return undefined
    }
    const node = ref.current
    if (!node) return undefined

    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      setGone(true)
    }
    const onEnd = (event) => {
      if (event.animationName === 'curtain-up') finish()
    }

    node.addEventListener('animationend', onEnd)
    // Fallback only: if the animation never reports back, the curtain still
    // leaves. If it is still running, wait for it instead of cutting it short.
    const fallback = window.setTimeout(() => {
      const animation = node.querySelector('.shard-a')?.getAnimations?.()[0]
      if (!animation || animation.playState !== 'running') {
        finish()
        return
      }
      animation.finished.then(finish).catch(finish)
    }, 8000)

    return () => {
      node.removeEventListener('animationend', onEnd)
      window.clearTimeout(fallback)
    }
  }, [])

  if (gone) return null

  return (
    <div className="loader" aria-hidden="true" ref={ref}>
      <span className="loader-shard shard-a">
        <span className="loader-edge" />
      </span>
      <span className="loader-shard shard-b">
        <span className="loader-edge" />
      </span>
      <span className="loader-seam" />
    </div>
  )
}
