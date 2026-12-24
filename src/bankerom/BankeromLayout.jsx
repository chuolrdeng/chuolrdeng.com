import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { FaSun, FaMoon } from 'react-icons/fa'
import { useBankeromWipe } from './BankeromWipe'
import { useSiteTheme } from '../useSiteTheme'
import './bankerom.css'
import { BankeromPanelProvider, BankeromPanelHost } from './BankeromPanels'
import { BankeromLogo } from './BankeromLogo'
import { scrollToBankeromSection } from './scrollTo'
import { trackSiteTransition } from '../analytics'

function useBankeromPageTitle(title) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} | Bankerom` : 'Bankerom | Forward-deployed technology'
    return () => {
      document.title = prev
    }
  }, [title])
}

function NavSectionLink({ id, label, isHome, onNavigate }) {
  if (isHome) {
    return (
      <button
        type="button"
        className="bbar__link"
        onClick={() => {
          onNavigate()
          scrollToBankeromSection(id)
        }}
      >
        {label}
      </button>
    )
  }
  return (
    <Link to={`/bankerom#${id}`} className="bbar__link" onClick={onNavigate}>
      {label}
    </Link>
  )
}

function BankeromLayoutChrome({
  pageTitle = 'Bankerom',
  metaDescription,
  children,
  banner,
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { runWipe } = useBankeromWipe()
  const { theme, toggleTheme, themeAria: sharedThemeAria } = useSiteTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  useBankeromPageTitle(pageTitle)

  useEffect(() => {
    const existing = document.querySelector('link[data-bankerom-lora]')
    if (existing) return undefined
    const preload = document.createElement('link')
    preload.rel = 'preload'
    preload.as = 'font'
    preload.type = 'font/woff2'
    preload.href = '/bankerom/fonts/Lora-SemiBold.woff2'
    preload.crossOrigin = 'anonymous'
    preload.setAttribute('data-bankerom-lora', 'true')
    document.head.appendChild(preload)
    return () => {
      preload.remove()
    }
  }, [])

  useEffect(() => {
    const link = document.querySelector('link[rel="icon"]')
    if (!link) return undefined
    const previousHref = link.getAttribute('href')
    const previousType = link.getAttribute('type')
    link.setAttribute('href', '/bankerom/favicon.svg')
    link.setAttribute('type', 'image/svg+xml')
    const apple = document.querySelector('link[rel="apple-touch-icon"]')
    const createdApple = !apple
    const appleLink = apple || document.createElement('link')
    if (createdApple) {
      appleLink.setAttribute('rel', 'apple-touch-icon')
      document.head.appendChild(appleLink)
    }
    const previousApple = appleLink.getAttribute('href')
    appleLink.setAttribute('href', '/bankerom/favicon-180.png')
    return () => {
      if (previousHref) link.setAttribute('href', previousHref)
      if (previousType) link.setAttribute('type', previousType)
      else link.removeAttribute('type')
      if (createdApple) appleLink.remove()
      else if (previousApple) appleLink.setAttribute('href', previousApple)
    }
  }, [])

  useEffect(() => {
    if (!metaDescription) return undefined
    let el = document.querySelector('meta[name="description"]')
    const prev = el?.getAttribute('content')
    if (el) el.setAttribute('content', metaDescription)
    return () => {
      if (el && prev) el.setAttribute('content', prev)
    }
  }, [metaDescription])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (location.pathname !== '/bankerom') return
    const hash = location.hash.replace('#', '')
    if (hash === 'bankerom-services' || hash === 'services') {
      navigate('/bankerom/services', { replace: true })
    } else if (hash === 'bankerom-learn') {
      navigate('/bankerom/learn', { replace: true })
    }
  }, [location.pathname, location.hash, navigate])

  useEffect(() => {
    if (!menuOpen) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  const isHome = location.pathname === '/bankerom'

  const closeMenu = () => setMenuOpen(false)

  const exitSite = (e) => {
    closeMenu()
    trackSiteTransition('bankerom_to_portfolio')
    runWipe('/', { x: e.clientX, y: e.clientY })
  }

  const themeAria = sharedThemeAria

  const primaryLinks = (
    <>
      <NavSectionLink id="packages" label="What we build" isHome={isHome} onNavigate={closeMenu} />
      <NavSectionLink id="work" label="Work" isHome={isHome} onNavigate={closeMenu} />
      <NavSectionLink id="how" label="How we work" isHome={isHome} onNavigate={closeMenu} />
      <NavLink
        to="/bankerom/services"
        className={({ isActive }) => `bbar__link${isActive ? ' is-active' : ''}`}
        onClick={closeMenu}
      >
        Services
      </NavLink>
      <NavLink
        to="/bankerom/learn"
        className={({ isActive }) => `bbar__link${isActive ? ' is-active' : ''}`}
        onClick={closeMenu}
      >
        Learn
      </NavLink>
    </>
  )

  return (
    <div className="bankerom-root" data-theme={theme}>
      <header className="bbar">
        <div className="wrap bbar__inner">
          <Link className="logo" to="/bankerom" onClick={closeMenu} aria-label="Bankerom home">
            <BankeromLogo />
          </Link>

          <nav
            id="bk-nav"
            className={`bbar__nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Bankerom"
          >
            <div className="bbar__nav-primary">{primaryLinks}</div>
            <div className="bbar__nav-mobile-only">
              <Link to="/bankerom/contact" className="btn bbar__nav-cta" onClick={closeMenu}>
                Get started
              </Link>
              <div className="bbar__nav-utils">
                <button type="button" className="bbar__util bbar__util--theme" onClick={toggleTheme} aria-label={themeAria} title={themeAria}>
                  {theme === 'dark' ? <FaSun aria-hidden /> : <FaMoon aria-hidden />}
                </button>
                <button type="button" className="bbar__util" onClick={exitSite}>
                  Exit to chuolrdeng.com
                </button>
              </div>
            </div>
          </nav>

          <div className="bbar__end">
            <Link to="/bankerom/contact" className="btn bbar__cta" onClick={closeMenu}>
              Get started
            </Link>
            <div className="bbar__tools" aria-label="Site options">
              <button type="button" className="bbar__util bbar__util--theme" onClick={toggleTheme} aria-label={themeAria} title={themeAria}>
                {theme === 'dark' ? <FaSun aria-hidden /> : <FaMoon aria-hidden />}
              </button>
              <button type="button" className="bbar__util bbar__util--exit" onClick={exitSite}>
                Exit<span className="lg"> site</span>
              </button>
            </div>
            <button
              type="button"
              className={`bbar__menu${menuOpen ? ' is-open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="bk-nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="bbar__menu-lines" aria-hidden />
            </button>
          </div>
        </div>
        {menuOpen ? (
          <button
            type="button"
            className="bbar__backdrop"
            aria-label="Close menu"
            onClick={closeMenu}
          />
        ) : null}
      </header>

      {banner}

      <main className={location.pathname === '/bankerom' ? 'bk-main' : 'bk-main bk-main--legacy'}>
        {children}
      </main>

      <footer className="bk-footer">
        <div className="wrap">
          <span className="bk-footer__brand">
            <span className="logo">
              <BankeromLogo />
            </span>
            <span>Software and AI, shipped to production.</span>
          </span>
          <span className="bk-footer__links">
            <Link to="/bankerom/contact">Contact</Link>
            <button type="button" className="exit" onClick={exitSite}>
              Exit to chuolrdeng.com
            </button>
          </span>
        </div>
      </footer>

      <BankeromPanelHost />
    </div>
  )
}

export function BankeromLayout(props) {
  return (
    <BankeromPanelProvider>
      <BankeromLayoutChrome {...props} />
    </BankeromPanelProvider>
  )
}
