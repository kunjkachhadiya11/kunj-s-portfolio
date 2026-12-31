import type { ReactNode } from 'react'
import Reveal from './Reveal'

const numbers: Record<string, string> = {
  projects: '01', about: '02', experience: '03', skills: '04', github: '05',
  journey: '06', interests: '07', contact: '08',
}
interface Props {
  id: string; eyebrow: string; title: string; intro?: string; children: ReactNode; tinted?: boolean
}
export default function Section({ id, eyebrow, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={id + '-title'} className={'portfolio-section section-' + id}>
      <div className="site-container">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="section-kicker"><span>{numbers[id] || '00'}</span><i />{eyebrow}</p>
              <h2 id={id + '-title'}>{title}</h2>
            </div>
            {intro && <p className="section-intro">{intro}</p>}
          </div>
        </Reveal>
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}
