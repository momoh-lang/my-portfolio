import { useEffect, useState } from 'react'

/**
 * Opening curtain, built from the reference video: a cream panel with a hard
 * diagonal seam covers the viewport, then splits away to reveal the dark room.
 * It never blocks the page: pointer events stay off and it removes itself.
 */
export default function Loader() {
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGone(true)
      return undefined
    }
    const split = window.setTimeout(() => setOpen(true), 220)
    const remove = window.setTimeout(() => setGone(true), 1750)
    return () => {
      window.clearTimeout(split)
      window.clearTimeout(remove)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`loader ${open ? 'is-open' : ''}`} aria-hidden="true">
      <span className="loader-shard shard-a" />
      <span className="loader-shard shard-b" />
      <span className="loader-seam" />
    </div>
  )
}
