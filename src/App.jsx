import { useRef, useState, useEffect } from 'react'
import { Routes, Route, Link, NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import {
  bioContent,
  cvPdfUrl,
  cvEducationEntries,
  researchPaper,
  projects,
  footerSocials,
  educationEntries,
  organizationEntries,
  aboutBackground,
  aboutCoverage,
} from './data'
import { bankeromContactInterests } from './bankeromData'
import { FaGithub, FaLinkedinIn, FaInstagram, FaEnvelope } from 'react-icons/fa'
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
import './App.css'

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

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="header">
      <Link to="/" className="header-logo-link" aria-label="Chuol Ruei Deng – Home">
        <img src="/chuol-logo-full.png" alt="Chuol Ruei Deng" className="header-logo" />
      </Link>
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
      <nav
        id="header-nav"
        className={`header-nav ${menuOpen ? 'open' : ''}`}
        aria-label="Main navigation"
      >
        {navLinks.map((link) => (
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
        ))}
      </nav>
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
      return <span key={i} className="highlight-word active">{part}{needsSpace ? ' ' : ''}</span>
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

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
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

function CvSectionHeading({ children }) {
  return (
    <div className="cv-section-heading">
      <h2 className="cv-section-title">{children}</h2>
      <div className="cv-section-gold-bar" aria-hidden="true" />
    </div>
  )
}

function CvEducationList({ inView }) {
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
  const bullets = role.bullets.slice(0, cvWebBulletLimit)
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
        <p className="cv-timeline-more">
          +{hiddenCount} more in{' '}
          <a href={cvPdfUrl} target="_blank" rel="noopener noreferrer">
            PDF CV
          </a>
        </p>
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
        <span className="cv-timeline-line-light" />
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

  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' })
  const experienceRef = useRef(null)
  const educationRef = useRef(null)
  const educationInView = useInView(educationRef, { once: true, margin: '-40px' })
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
      {/* 1. View CV Button Top */}
      <section className="section cv-top-btn-section">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="cv-btn-wrap"
        >
          <a href={cvPdfUrl} target="_blank" rel="noopener noreferrer" className="cv-view-btn">
            View My CV ↓
          </a>
        </motion.div>
      </section>

      {/* 2. Professional Summary */}
      <section className="section">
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

      {/* 3. Credibility stats (single scholarship beat — details in Awards below) */}
      <section className="section cv-stats-section" ref={statsRef}>
        <div className="cv-stats-ring-wrapper">
          <svg className="cv-stats-ring-svg" xmlns="http://www.w3.org/2000/svg">
            <rect
              className="cv-stats-ring-rect"
              x="1" y="1"
              width="100%" height="100%"
              rx="9" ry="9"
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
              <span className="cv-stat-number"><StatNumber target={cvRoleCount} inView={statsInView} /></span>
              <span className="cv-stat-label">Roles</span>
            </div>
            <div className="cv-stat-divider" />
            <div className="cv-stat">
              <span className="cv-stat-number">$<StatNumber target={500} inView={statsInView} />K+</span>
              <span className="cv-stat-label">in Scholarships</span>
            </div>
            <div className="cv-stat-divider" />
            <div className="cv-stat">
              <span className="cv-stat-number"><StatNumber target={2} inView={statsInView} />+</span>
              <span className="cv-stat-label">Organizations Founded</span>
            </div>
            <div className="cv-stat-divider" />
            <div className="cv-stat">
              <span className="cv-stat-number"><StatNumber target={2} inView={statsInView} />+</span>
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
        <CvEducationList inView={educationInView} />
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
          <a href={researchPaper.pdfUrl} target="_blank" rel="noopener noreferrer" className="link-button">
            Read Full Paper →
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

      {/* 10. View CV Button Bottom */}
      <section className="section cv-bottom-btn-section">
        <motion.div
          className="cv-btn-wrap"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a href={cvPdfUrl} target="_blank" rel="noopener noreferrer" className="cv-view-btn">
            View My CV ↓
          </a>
        </motion.div>
      </section>

      <BackToTop />
    </motion.main>
  )
}

/* ═══════════════════ PROJECTS PAGE ═══════════════════ */

const startupsProjects = [
  {
    title: 'CLARO',
    type: 'Startup',
    tags: ['AI', 'Benefits Access', 'Next.js', 'Supabase', 'User Research'],
    description: 'A mobile-first platform matching seniors to government benefits, built with Next.js, Supabase, Prisma, and LLM integration. Informed by interviews with more than 50 seniors. Won first place at UC Berkeley SCET Demo Day and advanced to the Collider Cup.',
  },
  {
    title: 'JOW',
    type: 'Startup',
    tags: ['AI', 'Productivity', 'Calendar Intelligence', 'Behavioral Patterns', 'Next.js'],
    description: 'Jow is a voice-first personal AI calendar assistant that manages scheduling through natural voice or text, automatically coordinating availability across people and calendars. Used by 200+ UC Berkeley students, it generates personalized daily briefings using calendar data, context, and behavioral patterns.',
    link: 'https://jowcalendar.com',
    external: true,
  },
  {
    title: 'NaathCoders',
    type: 'Community Initiative',
    tags: ['Education Technology', 'Mentorship', 'Nuer Community', 'Africa', 'Bootcamp'],
    description: 'A community-driven initiative dedicated to teaching coding and digital skills to underprivileged and underserved students in Ethiopia. It aims to expand access to technology education and empower the next generation of builders by fostering local innovation and technical capacity.',
  },
  {
    title: 'Naath AI',
    type: 'Research Initiative',
    tags: ['Python', 'NLP', 'Machine Learning', 'Corpus Building'],
    description: 'An NLP pipeline and 1.5M+ sentence-pair Nuer–English corpus for a RAG-based Thok Nath language model. One of the first machine learning efforts targeting this critically under-resourced language spoken by millions across South Sudan and Ethiopia.',
  },
  {
    title: 'Jow Nath',
    type: 'Music Platform',
    tags: ['Music', 'East Africa', 'Next.js'],
    description: 'A music platform for listeners in East Africa. Shipped end to end at jownath.com, with 500 signups in the first week and 250 active listeners.',
    link: 'https://jownath.com',
    external: true,
  },
  {
    title: 'Naath Book Store',
    type: 'Platform',
    tags: ['Next.js', 'Flask', 'PostgreSQL', 'Stripe', 'Paystack'],
    description: 'A community-driven online marketplace for Nuer literature and cultural content. Built with a 70/30 revenue split designed to put earning power directly in the hands of Nuer authors and creators.',
  },
  {
    title: 'Thok Nath E-Learning',
    type: 'Education Technology',
    tags: ['React', 'Python', 'Education Technology'],
    description: 'A digital learning platform designed to teach and preserve the Nuer language for diaspora communities, including an AI tutor. Now serving 200 students and drawing 1,000+ visitors.',
    link: 'https://thoknath.org',
    external: true,
  },
]

const researchProjects = [
  { title: 'Unsupervised Learning on NHANES Health Data', description: 'Preprocessed NHANES demographic and clinical features for unsupervised machine learning. Applied clustering algorithms to identify latent population subgroups with similar health indicators and self-reported outcomes.', tags: ['Python', 'Pandas', 'scikit-learn', 'Clustering'], link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Unsupervised%20Learning%20on%20NHANES%20Health%20Data.ipynb', buttonLabel: 'View Notebook →' },
  { title: 'California Housing Price Prediction', description: 'Built a Random Forest regression model for California housing prices with feature engineering, cross-validation, and RMSE evaluation. Visualized predicted vs actual prices and benchmarked against linear regression baselines.', tags: ['Python', 'scikit-learn', 'Random Forest'], link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/California%20HousingPprices%20Dataset.ipynb', buttonLabel: 'View Notebook →' },
  { title: 'Animated Global Data Visualization', description: 'Merged GDP, population, and life expectancy datasets to create a Rosling-style animated bubble chart visualizing global development trends from 2000 to 2020.', tags: ['Python', 'Pandas', 'Plotly'], link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Animated%20Global%20Data%20Visualization.ipynb', buttonLabel: 'View Notebook →' },
  { title: 'Econometrics — Baby-Profit Gap and Government Transfer Analysis', description: 'Conducted causal analysis using t-tests, multivariate regression, and regression discontinuity to estimate treatment effects and quantify policy impacts.', tags: ['Python', 'Pandas', 'Statsmodels', 'Econometrics'], link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Baby-Profit%20Gap%20%26%20Government%20Transfer%20Analysis.ipynb', buttonLabel: 'View Notebook →' },
  { title: 'Remote Sensing — Lake Powell and Las Vegas Urban Expansion', description: 'Mapped water area changes from 2000 to 2023 and urban growth from 2001 to 2019 using Landsat imagery, spectral indices, and NDVI-based vegetation analysis.', tags: ['Google Earth Engine', 'Remote Sensing', 'NDVI', 'Landsat'], link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Remote%20Sensing%3A%20Lake%20Powell%20%26%20Las%20Vegas%20Urban%20Expansion', buttonLabel: 'View Project →' },
  { title: 'Darfur Household Cooking Analysis', description: 'Analyzed temperature time-series to detect cooking events across households and computed household-level energy usage and behavioral patterns.', tags: ['Python', 'Pandas', 'Plotly', 'Time-Series Analysis'], link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Darfur%20Household%20Cooking%20Analysis.ipynb', buttonLabel: 'View Notebook →' },
  { title: 'Backpack Tracking and Walking Detection', description: 'Processed accelerometer data to detect walking events using sliding-window methods and produced statistical summaries of walking duration and frequency.', tags: ['Python', 'Pandas', 'Numpy', 'Sliding Windows'], link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Backpack%20Tracking%20%26%20Walking%20Detection.pdf', buttonLabel: 'View Report →' },
]

const personalContainerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } }
const researchContainerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }
const projectCardVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } }

function ProjectsPage() {
  usePageTitle('Projects')
  const startupsRef = useRef(null)
  const startupsInView = useInView(startupsRef, { once: true, margin: '-60px' })
  const researchRef = useRef(null)
  const researchInView = useInView(researchRef, { once: true, margin: '-60px' })

  return (
    <motion.main className="page-layout projects-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <section className="section" ref={startupsRef}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={startupsInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <h2 className="projects-section-title"><span style={{ color: 'var(--color-maroon)' }}>Startups and</span> <em>Initiatives</em></h2>
        </motion.div>
        <motion.div className="projects-personal-grid" variants={personalContainerVariants} initial="hidden" animate={startupsInView ? 'visible' : 'hidden'}>
          {startupsProjects.map((project, i) => (
            <motion.div key={i} className="project-featured-card" variants={projectCardVariants} whileHover={{ y: -4, transition: { duration: 0.25 } }}>
              <div className="project-featured-header">
                <div>
                  <p className="project-type">{project.type}</p>
                  <h3 className="project-title">{project.title}</h3>
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`Visit ${project.title}`}>
                    Visit →
                  </a>
                )}
                {!project.link && <span className="project-coming-soon">Coming Soon</span>}
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="section" ref={researchRef}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={researchInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <h2 className="projects-section-title"><span style={{ color: 'var(--color-maroon)' }}>Research</span> and Technical <em>Projects</em></h2>
        </motion.div>
        <motion.div className="projects-research-grid" variants={researchContainerVariants} initial="hidden" animate={researchInView ? 'visible' : 'hidden'}>
          {researchProjects.map((project, i) => (
            <motion.div key={i} className="project-research-card" variants={projectCardVariants} whileHover={{ y: -4, transition: { duration: 0.25 } }}>
              <div className="project-research-top">
                <p className="project-research-type">Research Project</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-research-link" aria-label={`View ${project.title} on GitHub`}>
                  {project.buttonLabel}
                </a>
              </div>
              <h3 className="project-research-title">{project.title}</h3>
              <p className="project-research-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}
              </div>
            </motion.div>
          ))}
        </motion.div>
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
              <Link to="/cv">Read my CV</Link>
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

function ContactPage() {
  usePageTitle('Contact')
  const [searchParams] = useSearchParams()
  const fromBankerom = searchParams.get('from') === 'bankerom'
  const interestPrefill = searchParams.get('interest')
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
          <p className="contact-lead">{fromBankerom ? 'Tell me about your Bankerom project.' : 'Let\'s connect.'}</p>
          <p className="contact-intro">
            {fromBankerom ? (
              <>
                You came from <Link to="/bankerom">Bankerom</Link>
                {interestPrefill ? (
                  <> — interest noted: <strong>{interestPrefill}</strong>.</>
                ) : (
                  '.'
                )}
                {' '}Share context, timeline, and what success looks like; I&apos;ll reply as soon as I can.
              </>
            ) : (
              'Have a project in mind or just want to say hi? Send me a message and I\'ll get back to you as soon as I can.'
            )}
          </p>
          <ContactForm />
        </motion.div>
      </section>
    </motion.main>
  )
}

function ContactForm() {
  const DIRECT_EMAIL = 'chuolrdeng@berkeley.edu'
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xykdnbwv'
  const SUBMITTED_SESSION_KEY = 'contact_form_submitted_v1'
  const [searchParams] = useSearchParams()

  const [status, setStatus] = useState('idle')
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', interest: '', message: '' })
  const [errors, setErrors] = useState({ name: '', email: '', subject: '', interest: '', message: '' })
  const [touched, setTouched] = useState({ name: false, email: false, subject: false, interest: false, message: false })
  const [errorMessage, setErrorMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SUBMITTED_SESSION_KEY) === '1') setStatus('success')
    } catch { /* ignore */ }
  }, [])

  useEffect(() => {
    const interestParam = searchParams.get('interest')
    const subjectParam = searchParams.get('subject')
    setFormData((prev) => {
      let next = { ...prev }
      if (subjectParam && !prev.subject) {
        next = { ...next, subject: subjectParam }
      }
      if (interestParam) {
        const match = bankeromContactInterests.find(
          (opt) => opt.toLowerCase() === interestParam.toLowerCase(),
        )
        if (match) next = { ...next, interest: match }
      }
      return next
    })
  }, [searchParams])

  const validate = (field, value) => {
    const v = typeof value === 'string' ? value.trim() : ''
    if (field === 'name') { if (!v) return 'Name is required.'; if (v.length < 2) return 'Name must be at least 2 characters.' }
    if (field === 'email') { if (!v) return 'Email is required.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address.' }
    if (field === 'subject') { if (!v) return 'Subject is required.'; if (v.length < 3) return 'Subject must be at least 3 characters.' }
    if (field === 'message') { if (!v) return 'Message is required.'; if (v.length < 20) return 'Message must be at least 20 characters.' }
    return ''
  }

  const handleChange = (e) => { const { name, value } = e.target; setFormData((prev) => ({ ...prev, [name]: value })); if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) })) }
  const handleBlur = (e) => { const { name, value } = e.target; setTouched((prev) => ({ ...prev, [name]: true })); setErrors((prev) => ({ ...prev, [name]: validate(name, value) })) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (honeypot) return
    const nameErr = validate('name', formData.name)
    const emailErr = validate('email', formData.email)
    const subjectErr = validate('subject', formData.subject)
    const messageErr = validate('message', formData.message)
    if (nameErr || emailErr || subjectErr || messageErr) {
      setErrors({ name: nameErr, email: emailErr, subject: subjectErr, message: messageErr })
      setTouched({ name: true, email: true, subject: true, message: true })
      return
    }
    setStatus('sending'); setErrorMessage('')
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)
    try {
      const fd = new FormData()
      fd.append('name', formData.name)
      fd.append('email', formData.email)
      fd.append('subject', formData.subject)
      if (formData.interest) fd.append('interest', formData.interest)
      fd.append('message', formData.message)
      const res = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' }, signal: controller.signal })
      clearTimeout(timeout)
      if (!res.ok) { setErrorMessage('The server rejected your message. Please try again, or email me directly at'); setStatus('error'); return }
      try { sessionStorage.setItem(SUBMITTED_SESSION_KEY, '1') } catch { /* ignore */ }
      setFormData({ name: '', email: '', subject: '', interest: '', message: '' })
      setErrors({ name: '', email: '', subject: '', interest: '', message: '' })
      setTouched({ name: false, email: false, subject: false, interest: false, message: false })
      setHoneypot('')
      setStatus('success')
    } catch (err) {
      clearTimeout(timeout)
      if (err.name === 'AbortError') setErrorMessage('Request timed out. Please check your connection and try again.')
      else setErrorMessage('Something went wrong. Please try again, or email me directly at')
      setStatus('error')
    }
  }

  const rowVariant = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }

  if (status === 'success') {
    return (
      <motion.div className="form-success-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <motion.span className="success-icon" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}>✉</motion.span>
        <motion.h2 className="success-heading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.35 }}>Thank you for contacting me.</motion.h2>
        <motion.p className="success-body" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.45 }}>I will get back to you.</motion.p>
      </motion.div>
    )
  }

  return (
    <motion.form className="contact-form" onSubmit={handleSubmit} noValidate initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } }}>
      <AnimatePresence>
        {status === 'error' && (
          <motion.div className="form-error-banner" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
            <span>{errorMessage}{' '}<a href={`mailto:${DIRECT_EMAIL}`}>{DIRECT_EMAIL}</a></span>
            <button type="button" className="banner-dismiss" onClick={() => { setStatus('idle'); setErrorMessage('') }} aria-label="Dismiss error">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {['name', 'email', 'subject'].map(field => (
        <AnimatePresence key={field}>
          <motion.div className={`form-row ${touched[field] && !errors[field] && formData[field] ? 'has-valid' : ''}`} variants={rowVariant}>
            <label htmlFor={`contact-${field}`}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input id={`contact-${field}`} type={field === 'email' ? 'email' : 'text'} name={field} value={formData[field]} onChange={handleChange} onBlur={handleBlur} placeholder={field === 'name' ? 'Your full name' : field === 'email' ? 'you@example.com' : "What's this about?"} required={field !== 'subject'} disabled={status === 'sending'} aria-describedby={`${field}-error`} className={touched[field] && errors[field] ? 'field-invalid' : touched[field] && !errors[field] && formData[field] ? 'field-valid' : ''} />
            {touched[field] && errors[field] && <motion.span id={`${field}-error`} className="field-error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>{errors[field]}</motion.span>}
          </motion.div>
        </AnimatePresence>
      ))}

      <motion.div className="form-row" variants={rowVariant}>
        <label htmlFor="contact-interest">I&apos;m interested in (optional)</label>
        <select
          id="contact-interest"
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          disabled={status === 'sending'}
          className="contact-select"
        >
          <option value="">Select a service area</option>
          {bankeromContactInterests.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </motion.div>

      <AnimatePresence>
        <motion.div className={`form-row ${touched.message && !errors.message && formData.message ? 'has-valid' : ''}`} variants={rowVariant}>
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} onBlur={handleBlur} placeholder="Your message..." rows={5} required disabled={status === 'sending'} aria-describedby="message-error" className={touched.message && errors.message ? 'field-invalid' : touched.message && !errors.message && formData.message ? 'field-valid' : ''} />
          <span className={`char-counter ${formData.message.length >= 20 ? 'counter-ok' : 'counter-warn'}`}>{formData.message.length} / 20 minimum characters</span>
          {touched.message && errors.message && <motion.span id="message-error" className="field-error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>{errors.message}</motion.span>}
        </motion.div>
      </AnimatePresence>

      <input type="text" name="_gotcha" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <motion.div className="form-actions" variants={rowVariant}>
        <motion.button type="submit" className="contact-submit" disabled={status === 'sending'} whileHover={{ scale: status === 'sending' ? 1 : 1.02 }} whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}>
          {status === 'sending' ? (<>Sending<span className="sending-dots" aria-hidden="true" /></>) : 'Send message'}
        </motion.button>
      </motion.div>
    </motion.form>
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
              <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="footer-link" aria-label={s.ariaLabel || s.label} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}>
                {IconComponent ? <IconComponent className="footer-icon" aria-hidden /> : null}
                <span className="footer-label">{s.label}</span>
              </motion.a>
            )
          })}
        </div>
        <p className="footer-credit">Chuol Ruei Deng © {new Date().getFullYear()}</p>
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
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <div className="app">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <div id="main-content" tabIndex={-1}>
        <AnimatedRoutes />
      </div>
      <Footer />
      <Analytics />
    </div>
  )
}
