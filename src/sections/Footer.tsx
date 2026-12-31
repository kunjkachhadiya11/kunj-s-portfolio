import { ArrowUp, Instagram } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { githubProfileUrl, profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div className="footer-brand"><span className="brand-mark" aria-hidden="true">K<span>·</span></span>
          <div><strong>{profile.name}</strong><p>© {new Date().getFullYear()} · Portfolio</p></div>
        </div>
        <div className="footer-links">
          {githubProfileUrl && <a href={githubProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>}
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
          <a href="#home" className="back-top">Back to top <ArrowUp size={15} /></a>
        </div>
      </div>
    </footer>
  )
}
