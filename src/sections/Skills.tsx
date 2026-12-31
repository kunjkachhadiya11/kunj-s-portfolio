import { BrainCircuit, Code2, Database, Layers3, Network, Radio, Wrench } from 'lucide-react'
import Section from '../components/Section'
import { skillGroups } from '../data/skills'

const icons = [Code2, Layers3, Network, Database, Radio, Wrench, BrainCircuit]
export default function Skills() {
  return (
    <Section id="skills" eyebrow="Technical toolkit" title="Skills & technologies"
      intro="The tools I use professionally, alongside the technologies I’m exploring through personal projects.">
      <div className="skill-grid">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length]
          return <article className={'skill-card' + (group.kind === 'learning' ? ' learning-card' : '')} key={group.title}>
            <div className="skill-top"><span className="skill-icon"><Icon size={22} aria-hidden /></span>
              <span className="mono-label">{group.kind === 'learning' ? 'Learning' : 'Professional'}</span></div>
            <h3>{group.title}</h3>
            {group.description && <p>{group.description}</p>}
            <ul className="project-tags">{group.items.map((item) => <li key={item} className="chip">{item}</li>)}</ul>
          </article>
        })}
      </div>
    </Section>
  )
}
