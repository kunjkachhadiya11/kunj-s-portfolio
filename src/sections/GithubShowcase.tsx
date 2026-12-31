import { Loader2, RefreshCw } from 'lucide-react'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import { GithubIcon } from '../components/Icons'
import { githubProfileUrl, githubUsername } from '../data/profile'
import { useGithubRepos } from '../hooks/useGithubRepos'

export default function GithubShowcase() {
  const { state, retry } = useGithubRepos()

  return (
    <Section
      id="github"
      eyebrow="GitHub showcase"
      title="Public repositories"
      intro="Pulled live from the official GitHub API: names, descriptions and languages only."
    >
      {state.status === 'unconfigured' && (
        <div className="card border-dashed p-6">
          <p className="font-medium">GitHub repositories will appear here soon.</p>
          <p className="mt-1 text-sm text-muted">
            The GitHub profile link has not been configured yet. Add the username in
            <code className="mx-1 rounded bg-bg px-1.5 py-0.5 text-xs">src/data/profile.ts</code>
            or set <code className="mx-1 rounded bg-bg px-1.5 py-0.5 text-xs">VITE_GITHUB_USERNAME</code>.
          </p>
        </div>
      )}

      {state.status === 'loading' && (
        <p className="flex items-center gap-2 text-muted" role="status">
          <Loader2 size={18} className="animate-spin" aria-hidden /> Loading repositories…
        </p>
      )}

      {state.status === 'error' && (
        <div className="card p-6" role="alert">
          <p className="font-medium">Couldn't load repositories.</p>
          <p className="mt-1 text-sm text-muted">{state.message}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={retry} className="btn-secondary">
              <RefreshCw size={16} aria-hidden /> Try again
            </button>
            {githubProfileUrl && (
              <a href={githubProfileUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View profile on GitHub
              </a>
            )}
          </div>
        </div>
      )}

      {state.status === 'empty' && (
        <div className="card border-dashed p-6">
          <p className="font-medium">No public repositories to show yet.</p>
          <p className="mt-1 text-sm text-muted">New public repositories will appear here automatically.</p>
        </div>
      )}

      {state.status === 'ready' && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {state.repos.map((r, i) => (
            <li key={r.id}>
              <Reveal delay={(i % 3) * 0.05} className="h-full">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-md"
                >
                  <span className="flex items-center gap-2 font-semibold text-brand">
                    <GithubIcon width={16} height={16} /> {r.name}
                  </span>
                  <span className="mt-2 flex-1 text-sm text-muted">{r.description || 'No description provided.'}</span>
                  {r.language && <span className="chip mt-4 w-fit text-xs">{r.language}</span>}
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      {githubProfileUrl && (
        <div className="mt-8">
          <a href={githubProfileUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <GithubIcon width={16} height={16} /> @{githubUsername} on GitHub
          </a>
        </div>
      )}
    </Section>
  )
}
