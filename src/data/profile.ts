/**
 * Central place for personal details and site configuration.
 * Edit this file (or use environment variables) to update the whole site.
 */

// ---- GitHub -----------------------------------------------------------
// Option 1: type your username here.  Option 2: set VITE_GITHUB_USERNAME in .env / Vercel.
// Leave empty until you have it — the site then shows a friendly "not configured" state.
const GITHUB_USERNAME_FALLBACK = 'kunjkachhadiya11'

export const githubUsername: string = (
  import.meta.env.VITE_GITHUB_USERNAME || GITHUB_USERNAME_FALLBACK
).trim()

export const githubProfileUrl: string = githubUsername
  ? `https://github.com/${githubUsername}`
  : ''

/**
 * Optional: repository names (exact, case-insensitive) to pin to the top of the
 * GitHub Showcase. Leave empty to list repositories by most recently updated.
 */
export const featuredRepoNames: string[] = []

/** How many repositories to show in the showcase. */
export const maxReposShown = 6

// ---- Resume -----------------------------------------------------------
// Put your PDF at public/resume/Kunj-Kachhadiya-Resume.pdf (or change the path below).
export const resumePath = '/resume/Kunj-Kachhadiya-Resume.pdf'
export const resumeDownloadName = 'Kunj-Kachhadiya-Resume.pdf'

// ---- Contact form -----------------------------------------------------
// Optional Formspree (or compatible) endpoint. When empty the form opens the
// visitor's email app instead and never claims a message was "sent".
export const contactFormEndpoint: string = (
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT || ''
).trim()

// ---- Profile ----------------------------------------------------------
export const profile = {
  name: 'Kunj Kachhadiya',
  title: 'Software Developer',
  tagline: 'Backend Development | AI/ML | Data Engineering',
  headline: 'A curious builder with a practical engineering mindset.',
  location: 'Gujarat, India',
  education: 'Graduate, 2025',
  currentRole: 'Jr. Software Developer',
  experienceSince: 'January 2026',
  email: 'kunjkachhadiya11@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/kunj-kachhadiya-0ba5632b4',
  instagramUrl: 'https://www.instagram.com/kunj._.kachhadiya11',
  intro: [
    "I'm a .NET backend developer who enjoys understanding how systems work and solving problems step by step.",
    'In my current role, I work with C#, ASP.NET Core, SQL Server and backend application architecture.',
    'An AI/ML internship introduced me to that field, and I continue exploring computer vision through personal projects.',
    'Outside work, I make time for piano and sketching. I am also building toward data engineering by strengthening my foundations in SQL, Python and data systems.',
  ],
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]
