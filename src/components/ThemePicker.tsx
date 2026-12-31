import { useEffect, useRef, useState } from 'react'
import { Check, Moon, Palette as PaletteIcon, Sun } from 'lucide-react'
import { palettes, type Mode, type Palette } from '../theme'

interface Props {
  mode: Mode
  palette: Palette
  onModeChange: (mode: Mode) => void
  onPaletteChange: (palette: Palette) => void
}
export default function ThemePicker({ mode, palette, onModeChange, onPaletteChange }: Props) {
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return <div className="theme-picker" ref={container}>
    <button type="button" className="theme-button" ref={trigger} aria-label="Choose theme"
      aria-expanded={open} aria-controls="theme-options" onClick={() => setOpen(!open)}>
      <PaletteIcon size={19} />
    </button>
    {open && <div className="theme-options" id="theme-options">
      <p className="theme-heading">Appearance</p>
      <div className="mode-options" aria-label="Display mode">
        <button type="button" aria-pressed={mode === 'dark'} onClick={() => onModeChange('dark')}><Moon size={15} /> Dark</button>
        <button type="button" aria-pressed={mode === 'light'} onClick={() => onModeChange('light')}><Sun size={15} /> Light</button>
      </div>
      <p className="theme-heading">Color theme</p>
      <div className="palette-options">
        {palettes.map((p) => <button type="button" key={p.id} aria-pressed={palette === p.id}
          onClick={() => onPaletteChange(p.id)}>
          <span className="palette-swatch" aria-hidden="true" style={{ background: 'linear-gradient(135deg, ' + p.swatches[0] + ' 50%, ' + p.swatches[1] + ' 50%)' }} />
          <span>{p.name}</span>{palette === p.id && <Check size={16} />}
        </button>)}
      </div>
    </div>}
  </div>
}
