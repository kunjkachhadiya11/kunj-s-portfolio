import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

function readTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

/** The portfolio opens in dark mode and remembers an explicit theme choice. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('portfolio-theme-v2', theme) } catch { /* Storage unavailable. */ }
  }, [theme])
  const toggle = useCallback(() => setTheme((value) => value === 'dark' ? 'light' : 'dark'), [])
  return { theme, toggle }
}