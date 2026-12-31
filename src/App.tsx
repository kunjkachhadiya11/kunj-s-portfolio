import { useEffect } from 'react'
import Navbar from './components/Navbar'
import { useTheme } from './hooks/useTheme'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Footer from './sections/Footer'
import GithubShowcase from './sections/GithubShowcase'
import Hero from './sections/Hero'
import Interests from './sections/Interests'
import Journey from './sections/Journey'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

export default function App() {
  const { mode, setMode, palette, setPalette } = useTheme()
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])
  return <>
    <a href="#projects" className="skip-link">Skip to content</a>
    <Navbar mode={mode} palette={palette} onModeChange={setMode} onPaletteChange={setPalette} />
    <main>
      <Hero palette={palette} /><Projects /><About /><Experience /><Skills /><GithubShowcase /><Journey /><Interests /><Contact />
    </main>
    <Footer />
  </>
}
