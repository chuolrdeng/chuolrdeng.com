import { useRef, useState, useEffect } from 'react'
import { Routes, Route, Link, NavLink, useLocation, useSearchParams, Navigate } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { propsForDocumentClick, trackOutboundLink, trackSiteTransition } from './analytics'
import { VercelObservability } from './VercelObservability'
import {
  bioContent,
  cvPdfUrl,
  cvEducationEntries,
  researchPaper,
  footerSocials,
  educationEntries,
  organizationEntries,
  aboutBackground,
  aboutCoverage,
} from './data'
import { ContactForm } from './contact/ContactForm'
import { BankeromContactPage } from './bankerom/BankeromContactPage'
import { FaGithub, FaLinkedinIn, FaInstagram, FaEnvelope, FaSun, FaMoon } from 'react-icons/fa'
import { useSiteTheme } from './useSiteTheme'
import { useScrollRestoration } from './useScrollRestoration'
import { BankeromPage, BankeromLearnPage, BankeromServicesPage } from './Bankerom'
import {
  cvExperienceGroups,
  cvSkillGroups,
  cvRoleCount,
  cvAwards,
  cvLanguages,
  cvLeadership,
  cvSummaryParagraphs,
  cvThesisAbstractLines,
  cvWebBulletLimit,
} from './cvData'
import {
  selectedWork,
  startupsProjects,
  researchProjects,
  thesisHighlight,
} from './workData'
import { WorkCard, WorkCardCompact } from './components/WorkCard'
import './App.css'
import { useBankeromWipe } from './bankerom/BankeromWipe'

const footerIconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  email: FaEnvelope,
}

const navLinks = [
  { label: 'CV', path: '/cv' },
  { label: 'Projects', path: '/projects' },
  { label: 'Bankerom', path: '/bankerom', emphasis: true },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

function usePageTitle(title) {
  useEffect(() => {
    const base = 'Chuol Ruei Deng'
    document.title = title ? `${title} | ${base}` : base
    return () => { document.title = base }
  }, [title])
}

function Header({ theme, onToggleTheme, themeAria }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { runWipe } = useBankeromWipe()

  useEffect(() => {
    if (!menuOpen) return undefined
    const mq = window.matchMedia('(max-width: 899px)')
    if (!mq.matches) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menuOpen])
  const themeToggle = (
    <button
      type="button"
      className="header-theme-btn"
      onClick={() => {
        setMenuOpen(false)
        onToggleTheme()
      }}
      aria-label={themeAria}
      title={themeAria}
    >
      {theme === 'dark' ? <FaSun className="header-theme-icon" aria-hidden /> : <FaMoon className="header-theme-icon" aria-hidden />}
    </button>
  )

  return (
    <header className="header">
      <div className="header-shell">
        <Link to="/" className="header-logo-link" aria-label="Chuol Ruei Deng – Home">
          <img src="/chuol-logo-full.png" alt="Chuol Ruei Deng" className="header-logo" />
        </Link>
        <nav
          id="header-nav"
          className={`header-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
        {navLinks.map((link) => {
          if (link.path === '/bankerom') {
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `header-link header-link-emphasis header-link--bankerom-pill${isActive ? ' active' : ''}`
                }
                onClick={(e) => {
                  setMenuOpen(false)
                  if (window.location.pathname.startsWith('/bankerom')) return
                  e.preventDefault()
                  trackSiteTransition('portfolio_to_bankerom')
                  runWipe(link.path, { x: e.clientX, y: e.clientY })
                }}
              >
                {link.label}
              </NavLink>
            )
          }
          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={!link.emphasis}
              className={({ isActive }) =>
                `header-link${link.emphasis ? ' header-link-emphasis' : ''}${isActive ? ' active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          )
        })}
        </nav>
        <div className="header-utilities">
          <div className="header-utilities-theme">{themeToggle}</div>
          <button
            type="button"
            className="header-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="header-nav"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="header-menu-icon" data-open={menuOpen} />
            <span className="header-menu-icon" data-open={menuOpen} />
            <span className="header-menu-icon" data-open={menuOpen} />
          </button>
        </div>
      </div>
    </header>
  )
}

function useTypewriter(lines, charDelay = 55, lineDelay = 400) {
  const [displayed, setDisplayed] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true)
      return
    }
    if (currentChar > lines[currentLine].length) {
      const timeout = setTimeout(() => {
        setCurrentLine((l) => l + 1)
        setCurrentChar(0)
      }, lineDelay)
      return () => clearTimeout(timeout)
    }
    const timeout = setTimeout(() => {
      setDisplayed((prev) => {
        const next = [...prev]
        next[currentLine] = lines[currentLine].slice(0, currentChar)
        return next
      })
      setCurrentChar((c) => c + 1)
    }, charDelay)
    return () => clearTimeout(timeout)
  }, [currentLine, currentChar, lines, charDelay, lineDelay])

  return { displayed, done, currentLine }
}

const highlightWords = [
  'Thok Nath Research Institute',
  'Master of Development Engineering',
  'human-centered technology',
  'economic self-sufficiency',
  'Economics',
  'Bangtigow in Education',
  'development economics',
  'community engagement',
  'New York University',
  'AI and Data Analytics',
  'Romro Foundation',
  'first-generation',
  'automated systems',
  'strong execution',
  'South Sudan',
  'UC Berkeley',
  'researcher',
  'education',
  'Ethiopia',
  'software',
  'business',
  'finance',
  'builder',
]

function renderWithHighlights(text) {
  const escaped = highlightWords.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const regex = new RegExp(`(${escaped.join('|')})`)
  const parts = text.split(regex)
  return parts.map((part, i) => {
    if (highlightWords.includes(part)) {
      const nextPart = parts[i + 1]
      const needsSpace = nextPart && nextPart.length > 0 && !nextPart.match(/^[\s,.\-;:'"\)]/)
      return <span key={i} className="highlight-word">{part}{needsSpace ? ' ' : ''}</span>
    }
    return part
  })
}

function SectionCard({ image, imageAlt, children, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="info-card"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="info-card-image"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
      >
        <img src={image} alt={imageAlt} />
      </motion.div>
      <motion.div
        className="info-card-content"
        initial={{ opacity: 0, x: 30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function LandingPage() {
  usePageTitle('')
  const location = useLocation()
  const heroRef = useRef(null)
  const heroInView = useInView(heroRef, { once: true, margin: '-80px' })
  const photoContainerRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    const checkTouchDevice = () => {
      setIsTouchDevice(window.matchMedia('(hover: none)').matches)
    }
    checkTouchDevice()
    window.addEventListener('resize', checkTouchDevice)
    return () => window.removeEventListener('resize', checkTouchDevice)
  }, [])

  const handlePhotoMouseMove = (e) => {
    if (isTouchDevice || !photoContainerRef.current) return

    const rect = photoContainerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * 7
    const rotateY = ((centerX - x) / centerX) * 7

    setTilt({ x: rotateX, y: rotateY })
  }

  const handlePhotoMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  useEffect(() => {
    if (location.hash !== '#organizations') return
    const el = document.getElementById('organizations')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [location.hash])

  const typewriterLines = ["Hi, I'm Chuol.", 'Researcher, builder, and first-generation dreamer.']
  const { displayed, done, currentLine } = useTypewriter(typewriterLines, 55, 500)

  const [typingDone, setTypingDone] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    if (!done) return
    const timer = setTimeout(() => setTypingDone(true), 1500)
    return () => clearTimeout(timer)
  }, [done])

  useEffect(() => {
    if (!typingDone) return
    const words = document.querySelectorAll('.highlight-word')
    const totalWords = words.length
    if (progressRef.current && totalWords > 0) {
      progressRef.current.style.width = '100%'
    }
  }, [typingDone])

  const eduRef = useRef(null)
  const eduInView = useInView(eduRef, { once: true, margin: '-80px' })
  const orgRef = useRef(null)
  const orgInView = useInView(orgRef, { once: true, margin: '-80px' })

  return (
    <>
      <motion.section
        ref={heroRef}
        className="landing-page"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="landing-inner">
          <motion.div
            className="landing-photo"
            initial={{ opacity: 0, x: -40 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <div
              ref={photoContainerRef}
              className="photo-perspective-container"
              onMouseMove={handlePhotoMouseMove}
              onMouseLeave={handlePhotoMouseLeave}
              style={{
                perspective: '1200px',
              }}
            >
              <div
                className="photo-tilt-wrapper"
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.15s ease-out' : 'none',
                }}
              >
                <img
                  src="/photo.png"
                  alt="Chuol Ruei Deng"
                  className="landing-image"
                />
              </div>
            </div>
          </motion.div>
          <motion.div
            className="landing-bio"
            initial={{ opacity: 0, x: 40 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            <h1 className="landing-title">
              <span className="typewriter-line-1">
                {displayed[0] || ''}
                {currentLine === 0 && !done && <span className="typewriter-cursor" />}
              </span>
            </h1>
            <p className="landing-subtitle typewriter-subtitle">
              {displayed[1] || ''}
              {currentLine === 1 && !done && <span className="typewriter-cursor" />}
              {done && !typingDone && <span className="typewriter-cursor typewriter-cursor-blink" />}
            </p>
            <motion.div
              className="landing-bio-text"
              initial={{ opacity: 0, y: 24 }}
              animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {bioContent.split('\n\n').map((para, i) => (
                <p key={i}>{renderWithHighlights(para)}</p>
              ))}
              <div className="bio-progress-bar">
                <div className="bio-progress-fill" ref={progressRef} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <SelectedWorkSection />

      <section className="landing-sections" ref={eduRef}>
        <motion.div
          className="landing-section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={eduInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="landing-section-title">Education</h2>
          <div className="landing-section-line" />
        </motion.div>
        <div className="info-cards">
          {educationEntries.map((edu, i) => (
            <SectionCard key={i} image={edu.image} imageAlt={edu.school} index={i}>
              <span className="info-card-tag">{edu.years}</span>
              <h3 className="info-card-title">{edu.degree}</h3>
              <p className="info-card-field">{edu.field}</p>
              <p className="info-card-school">{edu.school}</p>
              <p className="info-card-desc">{edu.desc}</p>
              {edu.programs && (
                <div className="info-card-programs">
                  {edu.programs.map((prog, j) => (
                    <div key={j} className={`program-item ${!prog.image ? 'no-image' : ''}`}>
                      {prog.image && (
                        <div className="program-image">
                          <img src={prog.image} alt={prog.school} />
                        </div>
                      )}
                      <div className="program-content">
                        <span className="program-tag">{prog.years}</span>
                        <p className="program-field">{prog.field}</p>
                        <p className="program-school">{prog.school}</p>
                        <p className="program-desc">{prog.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>
          ))}
        </div>
      </section>

      <section className="landing-sections" ref={orgRef} id="organizations">
        <motion.div
          className="landing-section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={orgInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="landing-section-title">Organizations</h2>
          <div className="landing-section-line" />
        </motion.div>
        <div className="info-cards">
          {organizationEntries.map((org, i) => (
            <SectionCard key={i} image={org.image} imageAlt={org.name} index={i}>
              <span className="info-card-tag">Est. {org.est}</span>
              <h3 className="info-card-title">{org.name}</h3>
              <p className="info-card-field">{org.role}</p>
              <p className="info-card-desc">{org.desc}</p>
            </SectionCard>
          ))}
        </div>
      </section>

      <BackToTop />
    </>
  )
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

function PageLayout({ title, children, showBackToTop }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  usePageTitle(title)

  return (
    <motion.main
      ref={ref}
      className="page-layout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <section className="section">
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h1>
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="section-content"
        >
          {children}
        </motion.div>
      </section>
      {showBackToTop && <BackToTop />}
    </motion.main>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <motion.a
      href="#"
      className="back-to-top"
      aria-label="Back to top"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      ↑
    </motion.a>
  )
}

/* ═══════════════════ CV PAGE ═══════════════════ */

function useCountUp(target, duration = 2000, startCounting = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!startCounting) return
    const startTime = performance.now()
    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, startCounting])
  return count
}

function StatNumber({ target, suffix = '', prefix = '', duration = 2000, inView }) {
  const count = useCountUp(target, duration, inView)
  return <>{prefix}{count.toLocaleString()}{suffix}</>
}

function updateCvTimelineProgress(root) {
  if (!root) return
  const windowH = window.innerHeight
  root.querySelectorAll('.cv-timeline-zigzag').forEach((el) => {
    const rect = el.getBoundingClientRect()
    const start = windowH * 0.85
    const end = windowH * 0.15 - rect.height
    const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1)
    el.style.setProperty('--line-progress', String(progress))
    el.querySelectorAll('.cv-timeline-card:not(.entered)').forEach((card) => {
      const r = card.getBoundingClientRect()
      if (r.top < windowH * 0.85) card.classList.add('entered')
    })
  })
}

function SelectedWorkSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="selected-work" ref={ref} aria-labelledby="selected-work-heading">
      <motion.div
        className="selected-work-header"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 id="selected-work-heading" className="selected-work-title">
          Selected work
        </h2>
        <p className="selected-work-lead">
          Econometric research and shipped products — the same thread from thesis to tools in the field.
        </p>
      </motion.div>
      <motion.div
        className="selected-work-grid"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.1 }}
      >
        {selectedWork.map((item) => (
          <WorkCard key={item.id} variant="featured" trackLocation="home_selected" {...item} />
        ))}
      </motion.div>
      <p className="selected-work-footer">
        <Link to="/projects">See all projects and notebooks →</Link>
      </p>
    </section>
  )
}

function CvSectionHeading({ children }) {
  return (
    <div className="cv-section-heading">
      <h2 className="cv-section-title">{children}</h2>
      <div className="cv-section-gold-bar" aria-hidden="true" />
    </div>
  )
}

function CvEducationList() {
  return (
    <div className="cv-education-list">
      {cvEducationEntries.map((edu) => (
        <motion.article
          key={edu.school}
          className="cv-education-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="cv-education-header">
            <div>
              <h3 className="cv-education-school">{edu.school}</h3>
              <p className="cv-education-degree">{edu.degree}</p>
              {edu.detail && <p className="cv-education-detail">{edu.detail}</p>}
            </div>
            <span className="cv-education-dates">{edu.dates}</span>
          </div>
          <ul className="cv-education-bullets">
            {edu.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
  )
}

function CvExperienceSubnav({ groups, activeId, onSelect }) {
  return (
    <nav className="cv-experience-subnav" aria-label="Experience sections">
      {groups.map((group) => (
        <a
          key={group.id}
          href={`#cv-exp-${group.id}`}
          className={`cv-experience-subnav-link${activeId === group.id ? ' is-active' : ''}`}
          onClick={(e) => {
            e.preventDefault()
            onSelect(group.id)
          }}
        >
          {group.navLabel}
        </a>
      ))}
    </nav>
  )
}

function TimelineCard({ role }) {
  const limit = Number.isFinite(cvWebBulletLimit) ? cvWebBulletLimit : role.bullets.length
  const bullets = role.bullets.slice(0, limit)
  const hiddenCount = role.bullets.length - bullets.length

  return (
    <div className="cv-timeline-card">
      <h3 className="cv-timeline-company">{role.company}</h3>
      <p className="cv-timeline-location">{role.location}</p>
      <span className="cv-timeline-dates">{role.dates}</span>
      <p className="cv-timeline-role-title">{role.title}</p>
      <ul className="cv-timeline-bullets">
        {bullets.map((b, bi) => <li key={bi}>{b}</li>)}
      </ul>
      {hiddenCount > 0 && (
        <p className="cv-timeline-more">+{hiddenCount} more in the downloadable PDF.</p>
      )}
      <div className="cv-timeline-tags">
        {role.tags.map(tag => <span key={tag} className="cv-timeline-tag">{tag}</span>)}
      </div>
    </div>
  )
}

function ExperienceTimeline({ items }) {
  return (
    <div className="cv-timeline-zigzag">
      <div className="cv-timeline-zigzag-line" aria-hidden="true">
        <span className="cv-timeline-line-track" />
        <span className="cv-timeline-line-fill" />
      </div>
      {items.map((role, i) => {
        const isLeft = i % 2 === 0
        return (
          <motion.div
            key={`${role.company}-${role.title}`}
            className={`cv-timeline-zigzag-item ${isLeft ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: i * 0.15, ease: 'easeOut' }}
          >
            {isLeft && <TimelineCard role={role} />}
            <div className="cv-timeline-dot-col">
              <div className="cv-timeline-dot" />
            </div>
            {!isLeft && <TimelineCard role={role} />}
          </motion.div>
        )
      })}
    </div>
  )
}

function LeadershipCard({ card, index }) {
  const cardRef = useRef(null)
  const cardInView = useInView(cardRef, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={cardRef}
      className="cv-leadership-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className="cv-leadership-header">
        <div>
          <h3 className="cv-leadership-org">{card.org}</h3>
          <p className="cv-leadership-role">{card.role}</p>
          <p className="cv-leadership-location">{card.location}</p>
        </div>
        <span className="cv-leadership-dates">{card.dates}</span>
      </div>
      <div className="cv-leadership-stats">
        {card.stats.map((s, si) => (
          <div key={si} className="cv-leadership-stat">
            <span className="cv-leadership-stat-number">
              <StatNumber target={s.target} inView={cardInView} duration={2500} />
              {s.suffix || ''}
            </span>
            <span className="cv-leadership-stat-label">{s.label}</span>
          </div>
        ))}
      </div>
      {card.descExtra && <p className="cv-leadership-extra">{card.descExtra}</p>}
      <p className="cv-leadership-desc">{card.desc}</p>
    </motion.div>
  )
}

function CVPage() {
  usePageTitle('CV')
  const [cvPdfOpen, setCvPdfOpen] = useState(false)
  const [cvPdfMounted, setCvPdfMounted] = useState(false)
  const cvPdfPanelRef = useRef(null)

  const toggleCvPdf = () => {
    setCvPdfOpen((open) => {
      const next = !open
      if (next) {
        setCvPdfMounted(true)
        window.setTimeout(() => {
          cvPdfPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        }, 80)
      }
      return next
    })
  }

  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' })
  const experienceRef = useRef(null)
  const educationRef = useRef(null)
  const pageRef = useRef(null)
  const [activeExpId, setActiveExpId] = useState(cvExperienceGroups[0].id)

  const scrollToExperience = (id) => {
    const el = document.getElementById(`cv-exp-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveExpId(id)
    }
  }

  useEffect(() => {
    const root = pageRef.current
    if (!root) return

    const syncActiveExperience = () => {
      const marker = 140
      let current = cvExperienceGroups[0].id
      for (const group of cvExperienceGroups) {
        const el = document.getElementById(`cv-exp-${group.id}`)
        if (el && el.getBoundingClientRect().top <= marker) {
          current = group.id
        }
      }
      setActiveExpId(current)
    }

    const onScroll = () => {
      updateCvTimelineProgress(root)
      syncActiveExperience()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <motion.main
      ref={pageRef}
      className="page-layout cv-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <section className="section cv-pdf-viewer-section">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="cv-btn-wrap"
        >
          <button
            type="button"
            className="cv-view-btn"
            onClick={toggleCvPdf}
            aria-expanded={cvPdfOpen}
            aria-controls="cv-pdf-panel"
          >
            View My CV
          </button>
        </motion.div>
        <AnimatePresence initial={false}>
          {cvPdfOpen && (
            <motion.div
              id="cv-pdf-panel"
              ref={cvPdfPanelRef}
              className="cv-pdf-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="cv-pdf-frame-wrap">
                {cvPdfMounted ? (
                  <iframe
                    src={`${cvPdfUrl}#view=FitH`}
                    title="Chuol Ruei Deng — CV (PDF)"
                    className="cv-pdf-frame"
                  />
                ) : null}
              </div>
              <p className="cv-pdf-fallback">
                If the preview does not load on your device,{' '}
                <a
                  href={cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-pdf-fallback-link"
                  {...propsForDocumentClick('cv_pdf', 'cv_pdf_fallback')}
                >
                  open the PDF directly
                </a>
                .
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Web CV (structured) */}
      <section id="cv-professional-summary" className="section cv-summary-section">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <CvSectionHeading>Professional Summary</CvSectionHeading>
          <div className="cv-summary-text">
            {cvSummaryParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section cv-stats-section" ref={statsRef}>
        <div className="cv-stats-ring-wrapper">
          <svg className="cv-stats-ring-svg" xmlns="http://www.w3.org/2000/svg">
            <rect
              className="cv-stats-ring-rect"
              x="1"
              y="1"
              width="100%"
              height="100%"
              rx="9"
              ry="9"
              fill="none"
              stroke="url(#ringGradient)"
              strokeWidth="2"
            />
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6b1a1a" />
                <stop offset="50%" stopColor="#c8a96e" />
                <stop offset="100%" stopColor="#ff0000" />
              </linearGradient>
            </defs>
          </svg>
          <motion.div
            className="cv-stats-inner"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="cv-stat">
              <span className="cv-stat-number">
                <StatNumber target={cvRoleCount} inView={statsInView} />
              </span>
              <span className="cv-stat-label">Roles</span>
            </div>
            <div className="cv-stat-divider" />
            <div className="cv-stat">
              <span className="cv-stat-number">
                $<StatNumber target={500} inView={statsInView} />K+
              </span>
              <span className="cv-stat-label">in Scholarships</span>
            </div>
            <div className="cv-stat-divider" />
            <div className="cv-stat">
              <span className="cv-stat-number">
                <StatNumber target={2} inView={statsInView} />+
              </span>
              <span className="cv-stat-label">Organizations Founded</span>
            </div>
            <div className="cv-stat-divider" />
            <div className="cv-stat">
              <span className="cv-stat-number">
                <StatNumber target={2} inView={statsInView} />+
              </span>
              <span className="cv-stat-label">Degrees</span>
            </div>
          </motion.div>
        </div>
        <p className="cv-stats-footnote">
          National Science Foundation Fellow · Scholarships from Mastercard Foundation Scholars Program, NYU, and Ethiopian Education Foundation
        </p>
      </section>

      {/* 4. Education */}
      <section className="section" ref={educationRef}>
        <CvSectionHeading>Education</CvSectionHeading>
        <CvEducationList />
      </section>

      {/* 5. Experience (grouped + sticky sub-nav) */}
      <section className="section cv-experience-chapter" ref={experienceRef}>
        <CvSectionHeading>Experience</CvSectionHeading>
        <CvExperienceSubnav
          groups={cvExperienceGroups}
          activeId={activeExpId}
          onSelect={scrollToExperience}
        />
        {cvExperienceGroups.map((group) => (
          <div
            id={`cv-exp-${group.id}`}
            key={group.id}
            className="cv-experience-block"
          >
            <h3 className="cv-experience-subtitle">{group.title}</h3>
            <ExperienceTimeline items={group.items} />
          </div>
        ))}
      </section>

      {/* 6. Thesis */}
      <section className="section">
        <CvSectionHeading>Thesis</CvSectionHeading>
        <div className="cv-research-card">
          <h3 className="cv-research-title">{researchPaper.title}</h3>
          <div className="cv-research-meta">
            <span>Chuol Ruei Deng</span>
            <span>Senior thesis, New York University</span>
            <span>2024</span>
            <span>Adviser: Professor Samreen Malik</span>
          </div>
          <div className="cv-research-abstract">
            {cvThesisAbstractLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="cv-research-keywords">
            <strong>Keywords:</strong> Financial Inclusion, Digital Technology, ICT, IV-Tobit, System GMM, South Asia, Sub-Saharan Africa
          </p>
          <a
            href={researchPaper.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-button"
            {...propsForDocumentClick('thesis_pdf', 'cv_thesis')}
          >
            View paper
          </a>
        </div>
      </section>

      {/* 7. Leadership */}
      <section className="section">
        <CvSectionHeading>Leadership</CvSectionHeading>
        <div className="cv-leadership-grid">
          {cvLeadership.map((card, i) => (
            <LeadershipCard key={card.org} card={card} index={i} />
          ))}
        </div>
      </section>

      {/* 8. Skills, awards, languages */}
      <section className="section">
        <CvSectionHeading>Skills &amp; recognition</CvSectionHeading>
        <div className="cv-three-cols">
          <div className="cv-col">
            <h3 className="cv-col-title">Technical Skills</h3>
            {cvSkillGroups.map((group) => (
              <div key={group.label} className="cv-skill-group">
                <p className="cv-skill-group-label">{group.label}</p>
                <div className="cv-skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill} className="cv-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="cv-col">
            <h3 className="cv-col-title">Scholarships and Awards</h3>
            <div className="cv-awards-list">
              {cvAwards.map((a) => (
                <div key={a.name} className="cv-award">
                  <p className="cv-award-name">{a.name}</p>
                  <p className={a.rate != null ? 'cv-award-stat' : 'cv-award-tag'}>{a.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cv-col">
            <h3 className="cv-col-title">Languages</h3>
            <div className="cv-lang-list">
              {cvLanguages.map((l) => (
                <div key={l.lang} className="cv-lang-item">
                  <span className="cv-lang-name">{l.lang}</span>
                  <span className="cv-lang-level">{l.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BackToTop />
    </motion.main>
  )
}

/* ═══════════════════ PROJECTS PAGE ═══════════════════ */

const PROJECT_LENS_OPTIONS = [
  { id: 'all', label: 'All work' },
  { id: 'builds', label: 'Industry builds' },
  { id: 'research', label: 'Research & methods' },
]

const bentoFeaturedBuilds = startupsProjects.filter((p) => p.featured).slice(0, 2)

function ProjectsPage() {
  usePageTitle('Projects')
  const [lens, setLens] = useState('all')
  const heroRef = useRef(null)
  const heroInView = useInView(heroRef, { once: true, margin: '-60px' })

  const showBento = lens === 'all'
  const buildList =
    lens === 'research'
      ? []
      : startupsProjects.filter((p) => (lens === 'all' ? !p.featured : true))
  const researchList = lens === 'builds' ? [] : researchProjects

  return (
    <motion.main className="page-layout projects-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <section className="section" ref={heroRef}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <h1 className="projects-section-title">
            <span className="projects-hero-accent">Projects</span> across research and product
          </h1>
          <div className="projects-hybrid-hero">
            <p>
              Econometric work, notebooks, and shipped tools — presented the way hiring teams and research advisors both scan: proof up front, detail when you need it.
            </p>
          </div>
        </motion.div>

        <div className="projects-lens-chips" role="tablist" aria-label="Filter projects">
          {PROJECT_LENS_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={lens === opt.id}
              className={`projects-lens-chip${lens === opt.id ? ' is-active' : ''}`}
              onClick={() => setLens(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {showBento && (
          <motion.div className="work-bento" initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.05 }}>
            <WorkCard
              className="work-card--span-2"
              variant="featured"
              trackLocation="projects_bento"
              {...thesisHighlight}
            />
            {bentoFeaturedBuilds.map((p) => (
              <WorkCardCompact
                key={p.id}
                lens={p.lens}
                type={p.type}
                title={p.title}
                outcome={p.outcome}
                description={p.description}
                tags={p.tags}
                link={p.link}
                external={p.external}
                trackLocation="projects_bento"
              />
            ))}
          </motion.div>
        )}

        {lens === 'research' && (
          <motion.div className="work-bento" style={{ gridTemplateColumns: '1fr' }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <WorkCard variant="featured" trackLocation="projects_research" {...thesisHighlight} />
          </motion.div>
        )}

        {buildList.length > 0 && (
          <>
            <p className="projects-section-kicker">Industry builds</p>
            <div className="work-grid">
              {buildList.map((p) => (
                <WorkCardCompact
                  key={p.id}
                  lens={p.lens}
                  type={p.type}
                  title={p.title}
                  outcome={p.outcome}
                  description={p.description}
                  tags={p.tags}
                  link={p.link}
                  external={p.external}
                  trackLocation="projects_builds"
                />
              ))}
            </div>
          </>
        )}

        {researchList.length > 0 && (
          <section style={{ marginTop: '2.25rem' }}>
            <p className="projects-section-kicker">Research notebooks &amp; methods</p>
            <div className="work-grid work-grid--research">
              {researchList.map((p) => (
                <WorkCard
                  key={p.title}
                  lens="academic"
                  eyebrow="Notebook"
                  title={p.title}
                  outcome={p.outcome}
                  description={p.description}
                  tags={p.tags}
                  href={p.link}
                  external
                  cta={p.buttonLabel?.replace(' →', '') || 'Open'}
                  trackLocation="projects_research"
                />
              ))}
            </div>
          </section>
        )}
      </section>

      <BackToTop />
    </motion.main>
  )
}

function AboutPage() {
  usePageTitle('About')

  return (
    <motion.main
      className="page-layout about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <section className="section">
        <div className="cv-section-heading">
          <h1 className="page-title about-page-title">About</h1>
          <div className="cv-section-gold-bar" aria-hidden="true" />
        </div>
        <div className="about-layout">
          <div className="about-photo-wrap">
            <img src="/photo.png" alt="Chuol Ruei Deng" className="about-photo" />
          </div>
          <div className="about-content">
            {aboutBackground.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            <p className="about-links-inline">
              <Link to="/cv" className="about-inline-link">
                View My CV
              </Link>
              {' · '}
              <Link to="/contact">Get in touch</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cv-section-heading">
          <h2 className="cv-section-title">Online coverage</h2>
          <div className="cv-section-gold-bar" aria-hidden="true" />
        </div>
        <p className="about-coverage-lead">
          Selected profiles and articles. Each card opens the original piece.
        </p>
        <div className="about-coverage-grid">
          {aboutCoverage.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="about-coverage-card"
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="about-coverage-meta">
                <span>{item.outlet}</span>
                <span>{item.date}</span>
              </p>
              <h3 className="about-coverage-title">{item.title}</h3>
              <p className="about-coverage-summary">{item.summary}</p>
              <span className="about-coverage-link">Read the piece →</span>
            </a>
          ))}
        </div>
      </section>

      <BackToTop />
    </motion.main>
  )
}

function NotFoundPage() {
  usePageTitle('Page not found')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.main
      ref={ref}
      className="page-layout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <section className="section not-found">
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Page not found
        </motion.h1>
        <motion.div
          className="not-found-content"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="contact-intro">
            That URL doesn&apos;t match anything on this site. Try one of these instead:
          </p>
          <div className="not-found-actions">
            <Link to="/" className="contact-submit not-found-btn">
              Home
            </Link>
            <Link to="/bankerom" className="header-link header-link--bankerom-pill not-found-btn not-found-btn--bankerom">
              Bankerom
            </Link>
            <Link to="/contact" className="not-found-link">
              Contact
            </Link>
          </div>
        </motion.div>
      </section>
    </motion.main>
  )
}

function ContactPage() {
  usePageTitle('Contact')
  const [searchParams] = useSearchParams()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  if (searchParams.get('from') === 'bankerom') {
    const qs = searchParams.toString()
    return <Navigate to={qs ? `/bankerom/contact?${qs}` : '/bankerom/contact'} replace />
  }

  return (
    <motion.main
      ref={ref}
      className="page-layout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <section className="section">
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Contact
        </motion.h1>
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="contact-lead">Let&apos;s connect.</p>
          <p className="contact-intro">
            Have a project in mind or just want to say hi? Send me a message and I&apos;ll get back to you as soon as I can.
            For Bankerom consulting, use the{' '}
            <Link to="/bankerom/contact">Bankerom contact form</Link>.
          </p>
          <ContactForm formSource="portfolio" />
        </motion.div>
      </section>
    </motion.main>
  )
}

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-social">
          {footerSocials.map((s) => {
            const IconComponent = footerIconMap[s.iconKey]
            return (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                aria-label={s.ariaLabel || s.label}
                onClick={() => trackOutboundLink({ label: s.label, href: s.href, kind: 'social' })}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {IconComponent ? <IconComponent className="footer-icon" aria-hidden /> : null}
                <span className="footer-label">{s.label}</span>
              </motion.a>
            )
          })}
        </div>
        <p className="footer-credit">
          Chuol Ruei Deng © {new Date().getFullYear()}
          <span className="footer-analytics-note"> · Anonymous traffic via Vercel Analytics</span>
        </p>
      </div>
    </footer>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/cv" element={<CVPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/bankerom" element={<BankeromPage />} />
      <Route path="/bankerom/learn" element={<BankeromLearnPage />} />
      <Route path="/bankerom/services" element={<BankeromServicesPage />} />
      <Route path="/bankerom/contact" element={<BankeromContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

function ScrollRestoration() {
  useScrollRestoration()
  return null
}

export default function App() {
  const location = useLocation()
  const isBankerom = location.pathname.startsWith('/bankerom')
  const { theme, toggleTheme, themeAria } = useSiteTheme()

  return (
    <div className={`app${isBankerom ? ' app--bankerom' : ''}`}>
      <ScrollRestoration />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header theme={theme} onToggleTheme={toggleTheme} themeAria={themeAria} />
      <div id="main-content" tabIndex={-1}>
        <AnimatedRoutes />
      </div>
      <Footer />
      <VercelObservability />
    </div>
  )
}
