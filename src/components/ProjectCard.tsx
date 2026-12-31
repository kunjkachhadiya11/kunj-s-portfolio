import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { PointerEvent } from 'react'
import type { Project } from '../types'
import { GithubIcon } from './Icons'
import ProjectArtwork from './ProjectArtwork'
import StatusBadge from './StatusBadge'

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x, { stiffness: 180, damping: 24 })
  const rotateY = useSpring(y, { stiffness: 180, damping: 24 })
  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((.5 - (event.clientY - rect.top) / rect.height) * 4)
    y.set(((event.clientX - rect.left) / rect.width - .5) * 4)
  }
  return (
    <motion.article className="project-card" onPointerMove={tilt}
      onPointerLeave={() => { x.set(0); y.set(0) }} style={{ rotateX, rotateY, transformPerspective: 1200 }}>
      <ProjectArtwork id={project.id} index={index} />
      <div className="project-body">
        <div className="project-meta"><span>{project.category}</span><StatusBadge status={project.status} /></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.technologies.length > 0 && <ul className="project-tags">
          {project.technologies.map((tech) => <li key={tech} className="chip">{tech}</li>)}
        </ul>}
        <div className="project-actions">
          <button type="button" onClick={onOpen} aria-haspopup="dialog" className="text-action">View project <ArrowUpRight size={17} /></button>
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="Repository"><GithubIcon width={17} height={17} /></a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live demo"><ExternalLink size={17} /></a>}
        </div>
      </div>
    </motion.article>
  )
}
