import type { SkillGroup } from '../types'

/**
 * "professional" groups reflect technology used in my current role.
 * "learning" groups reflect personal learning and projects.
 * No proficiency percentages on purpose.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    kind: 'professional',
    items: ['C#', 'SQL / T-SQL', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Backend Development',
    kind: 'professional',
    items: ['ASP.NET Core 8', 'Web API', 'Entity Framework Core', 'LINQ', 'REST APIs'],
  },
  {
    title: 'Architecture',
    kind: 'professional',
    items: ['Clean Architecture', 'CQRS'],
  },
  {
    title: 'Databases',
    kind: 'professional',
    items: ['Microsoft SQL Server', 'SQLite'],
  },
  {
    title: 'Messaging and Background Processing',
    kind: 'professional',
    items: ['AWS SQS', 'Azure Service Bus', 'Hangfire'],
  },
  {
    title: 'Tools',
    kind: 'professional',
    items: ['Git', 'GitHub', 'GitLab', 'Visual Studio', 'VS Code', 'Postman', 'SSMS'],
  },
  {
    title: 'Computer Vision and AI/ML',
    description: 'Explored through personal learning and projects.',
    kind: 'learning',
    items: ['Python', 'OpenCV', 'YOLO', 'CNN', 'Object Detection', 'Image Classification'],
  },
]
