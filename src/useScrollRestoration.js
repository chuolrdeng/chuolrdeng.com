import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function scrollToHash(hash, delayMs = 80) {
  const id = hash.replace(/^#/, '')
  if (!id) return undefined

  const run = () => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ block: 'start', behavior: 'auto' })
    }
  }

  const timer = window.setTimeout(run, delayMs)
  return () => window.clearTimeout(timer)
}

/**
 * SPA scroll: top on route change; hash targets after paint.
 */
export function useScrollRestoration() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return scrollToHash(hash)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])
}

export function initManualScrollRestoration() {
  if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual'
  }
}
