import { Briefcase, GraduationCap, MapPin } from 'lucide-react'
import Section from '../components/Section'
import { profile } from '../data/profile'

export default function About() {
  const facts = [
    { icon: Briefcase, label: 'Current role', value: profile.currentRole },
    { icon: GraduationCap, label: 'Education', value: profile.education },
    { icon: MapPin, label: 'Based in', value: profile.location },
  ]
  return (
    <Section id="about" eyebrow="About me" title="The person behind the code">
      <div className="about-layout">
        <div className="about-copy">
          <p className="about-lead">{profile.intro[0]}</p>
          {profile.intro.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <dl className="fact-panel">
          <div className="panel-caption"><span className="signal-dot" /> Profile details</div>
          {facts.map(({ icon: Icon, label, value }) => <div className="fact-row" key={label}>
            <span className="fact-icon"><Icon size={20} aria-hidden /></span>
            <div><dt>{label}</dt><dd>{value}</dd></div>
          </div>)}
        </dl>
      </div>
    </Section>
  )
}
