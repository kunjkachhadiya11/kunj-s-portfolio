import type { Palette } from '../theme'
import { ArrowDown, ArrowUpRight, Instagram, Mail } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import MotionSculpture from '../components/MotionSculpture'
import ResumeButton from '../components/ResumeButton'
import { githubProfileUrl, profile } from '../data/profile'

export default function Hero({ palette }: { palette: Palette }) {
  const reduce = useReducedMotion()
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: 'easeOut' as const },
  })
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.p {...enter(0)} className="hero-kicker"><span className="signal-dot" /> Software developer portfolio</motion.p>
          <motion.h1 {...enter(0.08)} className="hero-title">
            <span>Kunj</span><span>Kachhadiya<span className="title-dot">.</span></span>
          </motion.h1>
          <motion.p {...enter(0.16)} className="hero-role">.NET backend developer</motion.p>
          <motion.p {...enter(0.22)} className="hero-description">
            I build practical software, explore AI and computer vision, and am growing toward data engineering.
          </motion.p>
          <motion.div {...enter(0.3)} className="hero-actions">
            <a href="#projects" className="action-primary">Explore my work <ArrowUpRight size={18} aria-hidden /></a>
            <ResumeButton />
            <a href="#contact" className="action-icon" aria-label="Contact Kunj"><Mail size={18} aria-hidden /></a>
          </motion.div>
          <motion.div {...enter(0.36)} className="hero-socials" aria-label="Social profiles">
            {githubProfileUrl && <a href={githubProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>}
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={19} aria-hidden /></a>
          </motion.div>
        </div>
        <MotionSculpture palette={palette} />
      </div>
      <div className="hero-footer">
        <a href="#projects" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={15} aria-hidden /></span> Scroll to explore</a>
        <div className="hero-disciplines"><span>Backend</span><i /> <span>AI / ML</span><i /> <span>Data</span></div>
        <span className="hero-location">{profile.location}</span>
      </div>
    </section>
  )
}
