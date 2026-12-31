import Section from '../components/Section'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Professional experience" title="Work history"
      intro="My professional path from AI and machine learning to building backend systems.">
      <ol className="experience-list">
        {experience.map((item, i) => <li className="experience-row" key={item.id}>
          <div className="experience-period">
            <span className="timeline-node" />
            <span className="mono-label">{item.period}</span>
            <span className="experience-type">{item.type}</span>
          </div>
          <div className="experience-content">
            <div className="experience-title"><h3>{item.role}</h3>
              {item.current && <span className="current-pill"><span className="signal-dot" /> Current</span>}
            </div>
            {item.note && <p>{item.note}</p>}
            {item.points.length > 0 && <ul className="experience-points">
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>}
            <span className="experience-index" aria-hidden="true">0{i + 1}</span>
          </div>
        </li>)}
      </ol>
    </Section>
  )
}
