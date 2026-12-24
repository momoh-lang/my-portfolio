import { useEffect, useRef } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/** Small violet dot that follows the pointer on fine-pointer devices. */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return undefined

    let px = window.innerWidth / 2
    let py = window.innerHeight / 2
    let rx = px
    let ry = py
    let frame = 0

    const onMove = (event) => {
      px = event.clientX
      py = event.clientY
      dot.style.opacity = '1'
      ring.style.opacity = '1'
    }
    const onOver = (event) => {
      const hot = event.target.closest('a, button, [data-hover]')
      ring.classList.toggle('is-hot', Boolean(hot))
    }

    const loop = () => {
      rx += (px - rx) * 0.14
      ry += (py - ry) * 0.14
      dot.style.transform = `translate3d(${px}px, ${py}px, 0)`
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      frame = requestAnimationFrame(loop)
    }

    frame = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <>
      <span className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <span className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  )
}
