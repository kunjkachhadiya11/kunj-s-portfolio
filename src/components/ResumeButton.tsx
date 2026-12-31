import { Download } from 'lucide-react'
import { resumeDownloadName, resumePath } from '../data/profile'
import { useResumeAvailable } from '../hooks/useResumeAvailable'

/**
 * Downloads the PDF configured in src/data/profile.ts.
 * If the file has not been added yet, the button says so instead of leading to a broken link.
 */
export default function ResumeButton({ variant = 'secondary' }: { variant?: 'primary' | 'secondary' }) {
  const available = useResumeAvailable()
  const cls = variant === 'primary' ? 'btn-primary' : 'btn-secondary'

  if (available === false) {
    return (
      <span
        role="note"
        className={`${cls} cursor-not-allowed opacity-60`}
        title="Add your PDF to public/resume/ to enable this button"
      >
        <Download size={16} aria-hidden /> Resume coming soon
      </span>
    )
  }

  return (
    <a href={resumePath} download={resumeDownloadName} className={cls}>
      <Download size={16} aria-hidden /> Download Resume
    </a>
  )
}
