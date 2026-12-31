import { useCallback, useEffect, useState } from 'react'
import { featuredRepoNames, githubUsername, maxReposShown } from '../data/profile'

export interface Repo {
  id: number
  name: string
  description: string | null
  language: string | null
  url: string
}

export type RepoState =
  | { status: 'unconfigured' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'empty' }
  | { status: 'ready'; repos: Repo[] }

interface ApiRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  html_url: string
  fork: boolean
  archived: boolean
}

/** Loads public repositories from the official GitHub REST API. No data is invented. */
export function useGithubRepos() {
  const [state, setState] = useState<RepoState>(
    githubUsername ? { status: 'loading' } : { status: 'unconfigured' },
  )
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!githubUsername) return
    const controller = new AbortController()
    setState({ status: 'loading' })

    fetch(
      `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?per_page=100&sort=updated`,
      { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } },
    )
      .then(async (res) => {
        if (res.status === 404) throw new Error(`GitHub user "${githubUsername}" was not found.`)
        if (res.status === 403 || res.status === 429)
          throw new Error('GitHub rate limit reached. Please try again in a little while.')
        if (!res.ok) throw new Error(`GitHub returned an unexpected response (${res.status}).`)
        return (await res.json()) as ApiRepo[]
      })
      .then((data) => {
        const wanted = featuredRepoNames.map((n) => n.toLowerCase())
        const usable = data.filter((r) => !r.fork && !r.archived)
        const pinned = wanted
          .map((n) => usable.find((r) => r.name.toLowerCase() === n))
          .filter((r): r is ApiRepo => Boolean(r))
        const rest = usable.filter((r) => !pinned.includes(r))
        const repos: Repo[] = [...pinned, ...rest].slice(0, maxReposShown).map((r) => ({
          id: r.id,
          name: r.name,
          description: r.description,
          language: r.language,
          url: r.html_url,
        }))
        setState(repos.length ? { status: 'ready', repos } : { status: 'empty' })
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Could not load repositories.',
        })
      })

    return () => controller.abort()
  }, [attempt])

  const retry = useCallback(() => setAttempt((a) => a + 1), [])
  return { state, retry }
}
