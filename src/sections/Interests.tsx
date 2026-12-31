import { ChessIcon, LanguageIcon, PencilIcon, PianoIcon } from '../components/Icons'
import Section from '../components/Section'
import { interests } from '../data/interests'

const icons = { chess: ChessIcon, pencil: PencilIcon, piano: PianoIcon, language: LanguageIcon }
export default function Interests() {
  return (
    <Section id="interests" eyebrow="Beyond work" title="Away from the keyboard"
      intro="A few things that keep me curious outside software development.">
      <ul className="interest-grid">
        {interests.map((item, i) => {
          const Icon = icons[item.icon]
          return <li className="interest-card" key={item.id}>
            <div className="interest-visual"><Icon /><span className="interest-number">0{i + 1}</span></div>
            <h3>{item.title}</h3><p>{item.description}</p>
          </li>
        })}
      </ul>
    </Section>
  )
}
