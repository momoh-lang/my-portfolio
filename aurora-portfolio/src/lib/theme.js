import { useEffect, useState } from 'react'

const KEY = 'mh-theme'

export function applyTheme(theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#141020' : '#efece3')
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* storage can be blocked; the theme still applies for this visit */
  }
}

/**
 * Reads the theme from the root element, which the inline head script sets
 * before the first paint. Keeps every control in sync without a provider.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
      ? 'dark'
      : 'light'
  )

  useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver(() => {
      setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light')
    })
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => applyTheme(next)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce && typeof document.startViewTransition === 'function') {
      document.startViewTransition(apply)
      return
    }
    apply()
  }

  return { theme, toggle }
}
