import type { Project } from '../types'

/**
 * HOW TO ADD A PROJECT
 * 1. Copy one object below and give it a unique `id`.
 * 2. Fill in only what is true. Leave `githubUrl` / `liveUrl` out until real.
 * 3. Screenshots: put images in public/projects/<id>/ and list them in `screenshots`.
 */
export const projects: Project[] = [
  {
    id: 'mobile-logo-detection',
    title: 'Mobile Logo Detection',
    category: 'Computer Vision',
    status: 'Practice / Tutorial',
    summary:
      'A personal Computer Vision learning project exploring mobile logo detection and object detection workflows.',
    details: [
      'A personal Computer Vision learning project exploring mobile logo detection and object detection workflows.',
      'Built to understand how object detection pipelines fit together using Python, OpenCV and YOLO.',
    ],
    technologies: ['Python', 'OpenCV', 'YOLO'],
    // githubUrl: 'https://github.com/<username>/<repository>',
    notes: [
      'Practice / tutorial project — not a production system.',
      'Does not claim custom model training or an independently created dataset.',
      'Not deployed.',
    ],
  },
  {
    id: 'stock-price-prediction',
    title: 'Stock Price Prediction',
    category: 'Artificial Intelligence / Machine Learning',
    status: 'Details to be completed',
    summary: 'Project details are being finalised and will be added here.',
    details: [
      'Details for this project are still to be completed. Dataset, approach and results will only be published once confirmed.',
    ],
    technologies: [],
    notes: ['Edit this entry in src/data/projects.ts when the details are ready.'],
  },
  {
    id: 'music-recognition-humming',
    title: 'Music Recognition from Humming',
    category: 'AI / ML / Audio Processing',
    status: 'Details to be completed',
    summary: 'Implementation details are being verified before this project is published in full.',
    details: [
      'Implementation details need to be verified before publication. Features and results will be added only once confirmed.',
    ],
    technologies: [],
    notes: ['Edit this entry in src/data/projects.ts when the details are verified.'],
  },
  {
    id: 'data-engineering-pipeline',
    title: 'End-to-End Data Engineering Pipeline',
    category: 'Data Engineering',
    status: 'Upcoming',
    summary: 'A planned future project — not started or completed yet.',
    details: [
      'A future project to build hands-on experience in Data Engineering, in line with my long-term career direction.',
      'This is a plan, not a finished piece of work. Scope and technologies will be added when the project begins.',
    ],
    technologies: [],
    notes: ['Upcoming — nothing here has been built yet.'],
  },
]
