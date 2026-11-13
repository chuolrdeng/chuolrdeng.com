import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const WipeContext = createContext(null)

export function useBankeromWipe() {
  const ctx = useContext(WipeContext)
  if (!ctx) throw new Error('useBankeromWipe must be used within BankeromWipeProvider')
  return ctx
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function BankeromWipeProvider({ children }) {
  const navigate = useNavigate()
  const wipeRef = useRef(null)
  const [busy, setBusy] = useState(false)

  const runWipe = useCallback(
    (to, { x, y, replace = false } = {}) => {
      if (busy) return
      const finish = () => {
        if (replace) navigate(to, { replace: true })
        else navigate(to)
        setBusy(false)
      }

      if (prefersReducedMotion() || !wipeRef.current?.animate) {
        finish()
        return
      }

      setBusy(true)
      const el = wipeRef.current
      const ox = x ?? window.innerWidth / 2
      const oy = y ?? window.innerHeight / 2
      const R = `${Math.hypot(window.innerWidth, window.innerHeight)}px`
      const at = (p) => `circle(${p} at ${ox}px ${oy}px)`

      el.style.clipPath = at(R)
      const expand = el.animate([{ clipPath: at('0px') }, { clipPath: at(R) }], {
        duration: 520,
        easing: 'ease-in',
        fill: 'forwards',
      })

      expand.onfinish = () => {
        finish()
        const fade = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' })
        fade.onfinish = () => {
          el.style.clipPath = 'circle(0 at 50% 50%)'
          el.style.opacity = '1'
        }
      }
    },
    [busy, navigate],
  )

  return (
    <WipeContext.Provider value={{ runWipe, wipeBusy: busy }}>
      {children}
      <div id="bk-wipe" ref={wipeRef} aria-hidden />
    </WipeContext.Provider>
  )
}
