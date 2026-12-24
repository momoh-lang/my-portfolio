import { useEffect, useState } from 'react'
import { profile } from '../data/content.js'

/** Short entry transition. Never gates the content. */
export default function Loader() {
  const [gone, setGone] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const finish = window.setTimeout(() => setDone(true), 850)
    const remove = window.setTimeout(() => setGone(true), 1500)
    return () => {
      window.clearTimeout(finish)
      window.clearTimeout(remove)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`loader ${done ? 'is-done' : ''}`} aria-hidden="true">
      <div className="loader-inner">
        <span className="loader-mark">MH</span>
        <span className="loader-name">{profile.name}</span>
        <span className="loader-line"><i /></span>
        <span className="loader-tag">Establishing signal</span>
      </div>
    </div>
  )
}
