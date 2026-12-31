import type { ProjectStatus } from '../types'

const styles: Record<ProjectStatus, string> = {
  'Practice / Tutorial': 'border-brand/40 text-brand',
  'Details to be completed': 'border-accent/50 text-accent',
  Upcoming: 'border-dashed border-muted/60 text-muted',
  'In progress': 'border-brand/40 text-brand',
  Completed: 'border-brand bg-brand text-brand-ink',
}

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  )
}
