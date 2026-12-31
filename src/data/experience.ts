import type { ExperienceItem } from '../types'

export const experience: ExperienceItem[] = [
  {
    id: 'jr-dev',
    role: 'Jr. Software Developer — .NET Backend',
    period: 'January 2026 – Present',
    type: 'Full-time',
    current: true,
    points: [
      'Developing backend APIs using ASP.NET Core 8 and Entity Framework Core.',
      'Working with SQL Server and optimizing database queries.',
      'Implementing Clean Architecture and CQRS patterns.',
      'Working with AWS SQS, Azure Service Bus and Hangfire.',
      'Implementing background processing workflows.',
      'Supporting PDF ticket generation and digital wallet ticket workflows.',
      'Working with SQLite-based offline check-in and synchronization.',
      'Supporting payment workflows using REST APIs and SQL Server.',
      'Troubleshooting production issues and improving application performance.',
    ],
  },
  {
    id: 'ai-ml-intern',
    role: 'AI/ML Intern',
    period: '20 January 2025 – 20 April 2025',
    type: 'Internship',
    points: [],
    note: 'Internship in Artificial Intelligence and Machine Learning.',
  },
]
