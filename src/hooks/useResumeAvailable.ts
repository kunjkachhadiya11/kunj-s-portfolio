import { useEffect, useState } from 'react'
import { resumePath } from '../data/profile'

/**
 * Checks that the resume PDF really exists. Static hosts often return index.html
 * (status 200) for missing files, so the content type is verified too.
 */
export function useResumeAvailable() {
  const [available, setAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch(resumePath, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (!cancelled) setAvailable(res.ok && type.includes('pdf'))
      })
      .catch(() => {
        if (!cancelled) setAvailable(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return available
}
