import type { JourneyStage } from '../types'

export const journey: JourneyStage[] = [
  {
    id: 'backend',
    stage: 'Now',
    title: 'Backend Development',
    tag: 'Current professional foundation',
    description:
      'My day-to-day work: building and maintaining backend APIs and the data and background processing around them.',
    topics: ['C#', 'ASP.NET Core 8', 'Entity Framework Core', 'SQL Server', 'Clean Architecture', 'CQRS'],
  },
  {
    id: 'ai-cv',
    stage: 'Alongside',
    title: 'Artificial Intelligence and Computer Vision',
    tag: 'Personal learning and projects',
    description:
      'Self-driven exploration through personal projects. This is learning, not my professional specialisation.',
    topics: ['Python', 'OpenCV', 'YOLO', 'CNN', 'Object Detection'],
  },
  {
    id: 'data-eng',
    stage: 'Long term',
    title: 'Data Engineering',
    tag: 'Long-term career development',
    description:
      'The direction I am growing towards: building reliable data pipelines on top of my backend and database foundation.',
    topics: ['SQL', 'Data pipelines', 'Databases'],
  },
]
