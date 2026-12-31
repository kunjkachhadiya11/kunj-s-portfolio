import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/profile'
import ThemePicker from './ThemePicker'
import type { Mode, Palette } from '../theme'
import { useActiveSection } from '../hooks/useActiveSection'

interface Props { mode: Mode; palette: Palette; onModeChange: (mode: Mode) => void; onPaletteChange: (palette: Palette) => void }
const sectionIds = navLinks.map((link) => link.id)

export default function Navbar({ mode, palette, onModeChange, onPaletteChange }: Props) {
  const [open, setOpen] = useState(false)
  const progress = useRef<HTMLDivElement>(null)
  const active = useActiveSection(sectionIds)
  const links = [
    { id: 'projects', label: 'Work' }, { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' }, { id: 'skills', label: 'Skills' },
    { id: 'github', label: 'GitHub' }, { id: 'journey', label: 'Journey' },
  ]
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) progress.current.style.transform = 'scaleX(' + (height > 0 ? window.scrollY / height : 0) + ')'
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    if (!open) return
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])
  return (
    <header className="site-header">
      <div ref={progress} className="scroll-progress" aria-hidden="true" />
      <nav aria-label="Primary" className="nav-inner">
        <a href="#home" className="brand-lockup" onClick={() => setOpen(false)} aria-label="Kunj Kachhadiya, home">
          <span className="brand-mark" aria-hidden="true">K<span>·</span></span>
          <span className="brand-name">Kunj Kachhadiya<small>Portfolio</small></span>
        </a>
        <ul className="desktop-links">
          {links.map((link) => <li key={link.id}><a href={'#' + link.id}
            aria-current={active === link.id ? 'location' : undefined}>{link.label}</a></li>)}
        </ul>
        <div className="nav-actions">
          <ThemePicker mode={mode} palette={palette} onModeChange={onModeChange} onPaletteChange={onPaletteChange} />
          <a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={16} aria-hidden /></a>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      {open && <ul id="mobile-menu" className="mobile-links">
        {[...links, { id: 'contact', label: 'Contact' }].map((link) => <li key={link.id}>
          <a href={'#' + link.id} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={16} /></a>
        </li>)}
      </ul>}
    </header>
  )
}
