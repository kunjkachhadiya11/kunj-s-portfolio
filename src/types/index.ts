export type ProjectStatus =
  | 'Practice / Tutorial'
  | 'Details to be completed'
  | 'Upcoming'
  | 'In progress'
  | 'Completed'

export interface Project {
  id: string
  title: string
  category: string
  status: ProjectStatus
  /** Short text shown on the card. */
  summary: string
  /** Longer text shown in the detail view. Each string is one paragraph. */
  details: string[]
  /** Leave empty until the stack is confirmed. */
  technologies: string[]
  /** Only add a real URL. Leave undefined to hide the button. */
  githubUrl?: string
  /** Only add a real URL. Leave undefined to hide the button. */
  liveUrl?: string
  /** Image paths served from /public, e.g. '/projects/logo-detection/01.png'. */
  screenshots?: { src: string; alt: string }[]
  /** Things deliberately not claimed; shown in the detail view for transparency. */
  notes?: string[]
}

export interface SkillGroup {
  title: string
  description?: string
  /** 'professional' = used in my job. 'learning' = personal learning / projects. */
  kind: 'professional' | 'learning'
  items: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  organisation?: string
  period: string
  type: string
  current?: boolean
  points: string[]
  note?: string
}

export interface JourneyStage {
  id: string
  stage: string
  title: string
  tag: string
  description: string
  topics: string[]
}

export interface Interest {
  id: string
  title: string
  description: string
  icon: 'chess' | 'pencil' | 'piano' | 'language'
}
