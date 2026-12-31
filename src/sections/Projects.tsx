import { useCallback, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import { projects } from '../data/projects'
import type { Project } from '../types'

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects & experiments"
      intro="A collection of things I’ve explored, built, and plan to build. Open any project to see its details and current status.">
      <div className="project-grid">
        {projects.map((project, i) => <Reveal key={project.id} className={'project-item' + (i === 0 ? ' project-featured' : '')}>
          <ProjectCard project={project} index={i} onOpen={() => setSelected(project)} />
        </Reveal>)}
      </div>
      <ProjectModal project={selected} onClose={close} />
    </Section>
  )
}
