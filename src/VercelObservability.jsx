import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

/**
 * React Router SPA: pass `route` + `path` so Vercel counts client navigations
 * (not only the first HTML load).
 */
export function VercelObservability() {
  const location = useLocation()
  const route = location.pathname
  const path = useMemo(
    () => `${location.pathname}${location.search}${location.hash}`,
    [location.pathname, location.search, location.hash],
  )
  const isDev = import.meta.env.DEV

  return (
    <>
      <Analytics
        route={route}
        path={path}
        mode={isDev ? 'development' : 'auto'}
        debug={isDev}
      />
      <SpeedInsights route={route} debug={isDev} />
    </>
  )
}
