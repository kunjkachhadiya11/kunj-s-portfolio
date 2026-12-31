# Kunj Kachhadiya — Personal Portfolio

React + TypeScript + Vite + Tailwind CSS. Content lives in `src/data/`, separate from the UI.

## 1. Run locally (Windows 11)

1. Install **Node.js LTS** from https://nodejs.org (includes npm). Install **Git** from https://git-scm.com.
2. Unzip the project, open the folder in VS Code, then open a terminal (`Ctrl+``).
3. Run:
   ```powershell
   npm install
   npm run dev
   ```
4. Open the address shown (usually http://localhost:5173).

Other commands: `npm run build` (type-check + production build into `dist/`), `npm run preview` (serve the build).

## 2. Add your GitHub username

Either edit `src/data/profile.ts`:
```ts
const GITHUB_USERNAME_FALLBACK = 'your-username'
```
or copy `.env.example` to `.env` and set `VITE_GITHUB_USERNAME=your-username`
(on Vercel: Project → Settings → Environment Variables).

Until it is set, the GitHub icons are hidden and the GitHub section shows a "not configured" message.
To pin repositories first, add exact names to `featuredRepoNames` in the same file.
Forks and archived repos are hidden. The unauthenticated GitHub API allows ~60 requests/hour per visitor IP; a friendly error with retry is shown if exceeded.

## 3. Upload your resume

Copy your PDF to `public/resume/Kunj-Kachhadiya-Resume.pdf` (or change `resumePath` in `src/data/profile.ts`).
The button shows "Resume coming soon" until the file exists.

## 4. Add / edit projects

Edit `src/data/projects.ts`. Copy an entry, give it a unique `id`, and only add `githubUrl` / `liveUrl` when they are real.
Screenshots: put images in `public/projects/<id>/` and list them in `screenshots` (`{ src: '/projects/<id>/01.png', alt: '...' }`).
Update the two "Details to be completed" projects once you have verified facts.

Other content: `skills.ts`, `experience.ts`, `journey.ts`, `interests.ts`, and personal details in `profile.ts`.

## 5. Contact form

By default the form validates input and opens the visitor's email app (mailto) — it does **not** claim anything was sent.
To send for real, create a free form at https://formspree.io and set `VITE_CONTACT_FORM_ENDPOINT` to its URL.

## 6. Push to GitHub

Create an empty repository on github.com (no README), then in the project folder:
```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## 7. Deploy on Vercel

1. Sign in at https://vercel.com with GitHub → **Add New… → Project** → import the repository.
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
3. Add environment variables if you use them (see `.env.example`), then **Deploy**.
4. Custom domain: Project → Settings → Domains → add your domain and follow the DNS instructions.

## Social sharing

`index.html` points `og:image` at `/og-image.png`. For best results on LinkedIn/WhatsApp, make those two URLs absolute, using your full site URL (`https://your-domain/og-image.png`) once you have a domain.

## Structure

```
src/
  components/  shared UI (Navbar, ProjectCard, ProjectModal, ...)
  sections/    Hero, About, Skills, Experience, Projects, GithubShowcase, Journey, Interests, Contact, Footer
  data/        profile, skills, experience, projects, journey, interests
  hooks/       useTheme, useGithubRepos, useActiveSection, useResumeAvailable
  styles/ types/ assets/
```
