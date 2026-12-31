import { useEffect, useState } from 'react'
import { palettes, type Mode, type Palette } from '../theme'

export function useTheme() {
  const [mode, setMode] = useState<Mode>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  const [palette, setPalette] = useState<Palette>(() =>
    palettes.find((p) => p.id === document.documentElement.dataset.palette)?.id ?? 'purple')
  useEffect(() => {
    document.documentElement.dataset.theme = mode
    document.documentElement.dataset.palette = palette
    try {
      localStorage.setItem('portfolio-theme-v2', mode)
      localStorage.setItem('portfolio-palette', palette)
    } catch { /* Storage unavailable. */ }
  }, [mode, palette])
  return { mode, setMode, palette, setPalette }
}
