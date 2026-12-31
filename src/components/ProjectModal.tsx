import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, ImageOff, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../types'
import { GithubIcon } from './Icons'
import StatusBadge from './StatusBadge'

interface Props {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!project) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.18 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-b-none p-6 shadow-xl sm:rounded-b-xl sm:p-8"
            initial={reduce ? false : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 24, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label">{project.category}</p>
                <h3 id="project-modal-title" className="mt-1 text-2xl font-semibold">
                  {project.title}
                </h3>
                <div className="mt-2">
                  <StatusBadge status={project.status} />
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-lg border border-line p-2 text-muted hover:text-ink"
              >
                <X size={18} aria-hidden />
              </button>
            </div>

            <div className="mt-6 space-y-3 leading-relaxed">
              {project.details.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {project.technologies.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-semibold">Technology stack</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.notes && project.notes.length > 0 && (
              <div className="mt-6 rounded-lg border border-line bg-bg p-4">
                <h4 className="text-sm font-semibold">Transparency notes</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {project.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6">
              <h4 className="text-sm font-semibold">Screenshots</h4>
              {project.screenshots && project.screenshots.length > 0 ? (
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {project.screenshots.map((s) => (
                    <img
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      loading="lazy"
                      className="w-full rounded-lg border border-line"
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-2 flex items-center gap-2 rounded-lg border border-dashed border-line p-4 text-sm text-muted">
                  <ImageOff size={16} aria-hidden /> No screenshots added yet.
                </p>
              )}
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a className="btn-secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <GithubIcon width={16} height={16} /> Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a className="btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} aria-hidden /> Live demo
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
