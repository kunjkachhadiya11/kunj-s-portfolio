import Section from '../components/Section'
import { journey } from '../data/journey'

export default function Journey() {
  return (
    <Section id="journey" eyebrow="Learning journey" title="Where I’m headed"
      intro="A professional foundation, personal exploration, and a long-term direction.">
      <ol className="journey-grid">
        {journey.map((stage, i) => <li className="journey-card" key={stage.id}>
          <div className="journey-number"><span>0{i + 1}</span><i /></div>
          <p className="mono-label">{stage.stage}</p>
          <h3>{stage.title}</h3>
          <p className="journey-tag">{stage.tag}</p>
          <p>{stage.description}</p>
          <ul className="project-tags">{stage.topics.map((topic) => <li className="chip" key={topic}>{topic}</li>)}</ul>
        </li>)}
      </ol>
    </Section>
  )
}
