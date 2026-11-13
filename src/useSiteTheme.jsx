import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/** Shared theme for chuolrdeng.com and Bankerom (localStorage + `html[data-theme]`). */
export const SITE_THEME_STORAGE_KEY = 'bk-theme'

export function readStoredTheme() {
  try {
    const v = localStorage.getItem(SITE_THEME_STORAGE_KEY)
    return v === 'dark' || v === 'light' ? v : null
  } catch {
    return null
  }
}

export function applySiteThemeToDocument(theme) {
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  } else {
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.style.colorScheme = ''
  }
}

const SiteThemeContext = createContext(null)

export function SiteThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => readStoredTheme() || 'light')

  useEffect(() => {
    applySiteThemeToDocument(theme)
  }, [theme])

  useEffect(() => {
    const syncFromStorage = () => {
      const stored = readStoredTheme()
      if (stored) setTheme(stored)
    }

    const onStorage = (e) => {
      if (e.key !== SITE_THEME_STORAGE_KEY) return
      if (e.newValue === 'dark' || e.newValue === 'light') setTheme(e.newValue)
    }

    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', syncFromStorage)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', syncFromStorage)
    }
  }, [])

  const setThemePersisted = useCallback((next) => {
    if (next !== 'dark' && next !== 'light') return
    try {
      localStorage.setItem(SITE_THEME_STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    setTheme(next)
    applySiteThemeToDocument(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(SITE_THEME_STORAGE_KEY, next)
      } catch {
        /* ignore */
      }
      applySiteThemeToDocument(next)
      return next
    })
  }, [])

  const themeAria = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  const value = useMemo(
    () => ({
      theme,
      setTheme: setThemePersisted,
      toggleTheme,
      themeAria,
      themeLabel: theme === 'dark' ? 'Light mode' : 'Dark mode',
    }),
    [theme, setThemePersisted, toggleTheme, themeAria],
  )

  return <SiteThemeContext.Provider value={value}>{children}</SiteThemeContext.Provider>
}

export function useSiteTheme() {
  const ctx = useContext(SiteThemeContext)
  if (!ctx) {
    throw new Error('useSiteTheme must be used within SiteThemeProvider')
  }
  return ctx
}
