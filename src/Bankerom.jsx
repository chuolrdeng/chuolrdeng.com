import { useRef, useState, useEffect } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FaRegLightbulb } from 'react-icons/fa'
import {
  bankeromTools,
  bankeromProofProjects,
  quizCategories,
  bankeromConsultingItems,
  bankeromWorkshopItems,
  bankeromWebExamples,
  bankeromClaroExample,
  bankeromServiceOutcomes,
  bankeromTopStackNames,
  bankeromHomeLearnPreviewNames,
  bankeromToolGuides,
  bankeromDefaultToolGuideSteps,
  bankeromLearnMetaDescription,
} from './bankeromData'
import { bankeromContactUrl } from './bankerom/contactUrl'
import { useReducedMotion, fadeUpMotion, pageFade } from './bankerom/motion'
import {
  BankeromJsonLd,
  useBankeromDocumentMeta,
  BankeromProofBadges,
  BankeromAudienceGrid,
  BankeromEngagementPath,
  BankeromProofQuotes,
  BankeromOutcomes,
  BankeromMidCta,
  BankeromSectionNav,
  BankeromPrimaryNav,
  BankeromPartnerStrip,
  BankeromRolesList,
  trackBankeromCta,
} from './bankerom/marketing'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

function usePageTitle(title) {
  useEffect(() => {
    const base = 'Chuol Ruei Deng'
    document.title = title ? `${title} | ${base}` : base
    return () => { document.title = base }
  }, [title])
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

function Accent({ children }) {
  return <span className="bankerom-accent">{children}</span>
}

function BankeromEyebrow({ linked = false }) {
  if (!linked) {
    return <p className="bankerom-eyebrow">Bankerom</p>
  }
  return null
}

function BankeromShell({
  title,
  documentTitle,
  linkEyebrow = false,
  enableBankeromMeta = false,
  metaDescription,
  children,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const reducedMotion = useReducedMotion()
  const pageMotion = pageFade(reducedMotion)
  usePageTitle(documentTitle)
  useBankeromDocumentMeta(enableBankeromMeta, metaDescription)

  return (
    <motion.main
      ref={ref}
      className="page-layout bankerom-page"
      initial={pageMotion.initial}
      animate={pageMotion.animate}
      transition={pageMotion.transition}
    >
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {linkEyebrow && (
            <p className="bankerom-eyebrow">
              <Link to="/bankerom">← Bankerom</Link>
            </p>
          )}
          {title}
        </motion.div>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          {children}
        </motion.div>
      </section>
      <BackToTop />
    </motion.main>
  )
}

function BankeromLearnSection() {
  const previewTools = bankeromHomeLearnPreviewNames
    .map((name) => bankeromTools.find((t) => t.name === name))
    .filter(Boolean)

  return (
    <motion.section
      id="bankerom-learn"
      className="bankerom-learn-on-main"
      variants={fadeUp}
      aria-labelledby="bankerom-learn-heading"
    >
      <div className="bankerom-learn-on-main-header">
        <FaRegLightbulb className="bankerom-path-icon" aria-hidden="true" />
        <div>
          <h2 id="bankerom-learn-heading" className="bankerom-top-stack-heading">Learn — tool preview</h2>
          <p className="bankerom-top-stack-desc">
            A taste of the full guide: expand any card for a short playbook. No need to leave this page to understand how I use these tools.
          </p>
        </div>
      </div>
      <div className="bankerom-home-learn-grid">
        {previewTools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} defaultExpanded />
        ))}
      </div>
      <div className="bankerom-learn-on-main-footer">
        <Link to="/bankerom/learn" className="link-button">
          Open full tool library & quiz
        </Link>
        <p className="bankerom-learn-on-main-note">
          {bankeromTools.length}+ tools with search, categories, and a two-question recommender.
        </p>
      </div>
    </motion.section>
  )
}

function BankeromServicesContent({ sectionId = 'bankerom-services', showIntro = true }) {
  const reducedMotion = useReducedMotion()
  const sectionMotion = fadeUpMotion(reducedMotion)

  return (
    <div id={sectionId} className="bankerom-services-container bankerom-services-embedded">
      {showIntro && (
        <motion.div className="bankerom-services-hero" {...sectionMotion}>
          <p className="bankerom-services-intro">
            Bankerom works with startups, businesses, NGOs, and universities who want AI, data, and digital tools built and put to use, not just explained. Chuol has built and shipped real platforms, including Naath AI and Thok Nath, and understands both the technical work and the mission driven context early stage teams and organizations operate in.
          </p>
          <BankeromProofBadges />
          <BankeromPartnerStrip />
          <div className="bankerom-hero-actions">
            <Link
              to={bankeromContactUrl({ interest: 'Not sure yet', subject: 'Bankerom project inquiry' })}
              className="link-button"
              onClick={() => trackBankeromCta('hero')}
            >
              Get in touch
            </Link>
            <Link to="/projects" className="bankerom-button-secondary">
              See projects
            </Link>
          </div>
        </motion.div>
      )}

      <motion.div {...sectionMotion}>
        <BankeromAudienceGrid />
      </motion.div>

      <motion.div {...sectionMotion}>
        <BankeromEngagementPath />
      </motion.div>

      <motion.div className="bankerom-services-toc-wrap" {...sectionMotion}>
        <BankeromSectionNav />
      </motion.div>

      <motion.section
        id="bankerom-ways"
        className="bankerom-service bankerom-ways-section"
        {...sectionMotion}
      >
        <ServiceHeading number="01">Ways to work together</ServiceHeading>
        <BankeromRolesList />
      </motion.section>

      <motion.section id="bankerom-consulting" className="bankerom-service" {...sectionMotion}>
        <ServiceHeading number="02">AI and data consulting</ServiceHeading>
        <p className="bankerom-service-body">
          Help with the parts of AI and data that are easy to get stuck on, from figuring out where to start to keeping things running once they&apos;re live.
        </p>
        <BankeromOutcomes items={bankeromServiceOutcomes.consulting} />
        <ul className="bankerom-consulting-list">
          {bankeromConsultingItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <BankeromMidCta
          heading="Have a data or AI problem but not sure where to start?"
          location="after-consulting"
          interest="AI Consultant"
          subject="Bankerom — AI and data consulting"
        />
      </motion.section>

      <motion.section id="bankerom-web" className="bankerom-service" {...sectionMotion}>
        <ServiceHeading number="03">Web development</ServiceHeading>
        <p className="bankerom-service-body">
          Websites and web applications built end to end, from an idea to something live.
        </p>
        <BankeromOutcomes items={bankeromServiceOutcomes.web} />
        <div className="bankerom-examples-list">
          {bankeromWebExamples.map((example) => (
            <ProjectCard key={example.name} example={example} />
          ))}
        </div>
        <ProjectCard example={bankeromClaroExample} featured />
        <BankeromMidCta
          heading="Want a product or site built end to end?"
          location="after-web"
          interest="Web development"
          subject="Bankerom — Web development"
        />
      </motion.section>

      <motion.section id="bankerom-workshops" className="bankerom-service" {...sectionMotion}>
        <ServiceHeading number="04">Workshops and training</ServiceHeading>
        <p className="bankerom-service-body">
          Hands on sessions for people who want to actually use AI tools in their own work, not just hear about them.
        </p>
        <BankeromOutcomes items={bankeromServiceOutcomes.workshops} />
        <ul className="bankerom-consulting-list">
          {bankeromWorkshopItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <BankeromMidCta
          heading="Need a hands-on AI session for your team or class?"
          location="after-workshops"
          interest="Workshop or training"
          subject="Bankerom — Workshop or training"
        />
      </motion.section>

      <SpeakingAndTeaching />

      <motion.div {...sectionMotion}>
        <BankeromProofQuotes />
      </motion.div>

      <motion.p className="bankerom-projects-link" {...sectionMotion}>
        <Link to="/projects">See more of what I&apos;ve built →</Link>
      </motion.p>

      <motion.div className="bankerom-final-cta" {...sectionMotion}>
        <p className="bankerom-cta-heading">Ready to start a project?</p>
        <Link
          to={bankeromContactUrl({ interest: 'Not sure yet', subject: 'Bankerom — Ready to start' })}
          className="link-button"
          onClick={() => trackBankeromCta('footer')}
        >
          Get in touch
        </Link>
      </motion.div>
    </div>
  )
}

export function BankeromPage() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const known = ['bankerom-services', 'bankerom-ways', 'bankerom-consulting', 'bankerom-web', 'bankerom-workshops', 'bankerom-speaking', 'bankerom-learn', 'services']
    if (!known.includes(id)) return
    const target = document.getElementById(id === 'services' ? 'bankerom-services' : id)
    if (!target) return
    const timer = window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  return (
    <>
      <BankeromJsonLd />
      <BankeromShell
      enableBankeromMeta
      documentTitle="Bankerom"
      title={
        <>
          <p className="bankerom-eyebrow">Bankerom</p>
          <h1 className="projects-section-title bankerom-mission-title">
            <span style={{ color: 'var(--color-maroon)' }}>AI and data built for real context,</span>{' '}
            <em>not demos.</em>
          </h1>
        </>
      }
    >
      <motion.div className="bankerom-intro-text" variants={fadeUp}>
        <p>
          Bankerom helps startups, businesses, NGOs, and universities put <Accent>AI and data tools</Accent> to real use. Most people do not need another article about what AI can do. They need someone to show them how to use it, or to build it for them.
        </p>
        <p className="bankerom-mission-proof">
          Built Claro (Demo Day winner), Naath AI, Jow Calendar, and a 16-week AI curriculum at Navajo Technical University in partnership with UC Berkeley.
        </p>
        <p>
          Everything below is what you get when you work with Bankerom — <Accent>services, proof, and teaching</Accent> on one page. For tool picks and guides, see <Link to="/bankerom/learn">Learn</Link>.
        </p>
      </motion.div>

      <motion.div variants={fadeUp}>
        <BankeromPrimaryNav />
      </motion.div>

      <motion.div variants={fadeUp}>
        <h2 className="bankerom-services-section-title">Services</h2>
      </motion.div>

      <BankeromServicesContent sectionId="bankerom-services" showIntro />

      <BankeromLearnSection />
    </BankeromShell>
    </>
  )
}

export function BankeromLearnPage() {
  const [activeCategory, setActiveCategory] = useState('Everything')
  const [searchTerm, setSearchTerm] = useState('')
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizRecommendations, setQuizRecommendations] = useState([])

  const allCategories = [
    'Everything',
    'Core model',
    'Building',
    'Research and learning',
    'Meetings',
    'Automation',
    'Design',
    'Editing',
    'Organisation',
    'Speed',
    'Video without filming',
    'Content',
    'Messaging',
    'Voice',
    'Music',
    'Presentations',
    'Newsletter',
    'Business ops',
    'Job hunting',
    'Interviews',
    'Study',
    'Images and video',
  ]

  let filteredTools = activeCategory === 'Everything'
    ? bankeromTools
    : bankeromTools.filter(t => t.category === activeCategory)

  if (searchTerm.trim()) {
    filteredTools = filteredTools.filter(t =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat)
    setSearchTerm('')
  }

  const handleQuizAnswer = (question, answer) => {
    const newAnswers = { ...quizAnswers, [question]: answer }
    setQuizAnswers(newAnswers)

    if (Object.keys(newAnswers).length === 2) {
      const toolNames = quizCategories[answer] || []
      const tools = bankeromTools.filter(t => toolNames.includes(t.name))
      setQuizRecommendations(tools.slice(0, 3))
    }
  }

  const handleQuizReset = () => {
    setShowQuiz(false)
    setQuizAnswers({})
    setQuizRecommendations([])
  }

  const showGrouped = activeCategory === 'Everything' && !searchTerm.trim()
  const stackTools = filteredTools.filter((t) => t.tag === 'In my stack')
  const worthTools = filteredTools.filter((t) => t.tag === 'Worth knowing')

  return (
    <BankeromShell
      documentTitle="Learn"
      linkEyebrow
      enableBankeromMeta
      metaDescription={bankeromLearnMetaDescription}
      title={
        <>
          <h1 className="page-title">The AI tools in my stack</h1>
          <p className="bankerom-learn-subhead">What I actually use, organized so you can find what fits your work. More honest picks get added as I test them.</p>
        </>
      }
    >
      <BankeromTopStack />

      <motion.div className="bankerom-search-section" variants={fadeUp}>
        <input
          type="text"
          className="bankerom-search-input"
          placeholder="Search tools"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search tools"
        />
      </motion.div>

      <motion.div className="bankerom-filters" variants={fadeUp}>
        <div className="bankerom-chips">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`bankerom-chip ${activeCategory === cat ? 'active' : ''}`}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.p className="bankerom-tool-count" variants={fadeUp}>
        Showing {filteredTools.length} of {bankeromTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
      </motion.p>

      <motion.section className="bankerom-quiz-section bankerom-quiz-section-prominent" variants={fadeUp}>
        <h2 className="bankerom-quiz-heading">Not sure where to start?</h2>
        <p className="bankerom-quiz-intro">Answer a few quick questions and I'll point you to two or three tools from this list worth trying first.</p>

        {!showQuiz ? (
          <button onClick={() => setShowQuiz(true)} className="link-button">
            Take the quiz
          </button>
        ) : (
          <div className="bankerom-quiz-flow">
            <QuizQuestion
              number={1}
              question="What are you mainly trying to do?"
              options={[
                'Write and think',
                'Build or code',
                'Research and learn',
                'Get organized',
                'Make visual or video',
                'Run better meetings',
              ]}
              onAnswer={(ans) => handleQuizAnswer('main', ans)}
              selected={quizAnswers.main}
            />

            {quizAnswers.main && (
              <QuizQuestion
                number={2}
                question="How much time do you want to spend learning a new tool?"
                options={[
                  'Just tell me the one',
                  'A weekend',
                  'However long it takes',
                ]}
                onAnswer={(ans) => handleQuizAnswer('time', ans)}
                selected={quizAnswers.time}
              />
            )}

            {quizRecommendations.length > 0 && (
              <div className="bankerom-quiz-results">
                <p className="bankerom-results-intro">Based on your answers, try these:</p>
                <div className="bankerom-results-grid">
                  {quizRecommendations.map((tool) => (
                    <ToolCard key={tool.name} tool={tool} compact />
                  ))}
                </div>
                <button onClick={handleQuizReset} className="link-button">
                  Start over
                </button>
              </div>
            )}
          </div>
        )}
      </motion.section>

      {showGrouped ? (
        <>
          <motion.div variants={fadeUp}>
            <h2 className="bankerom-learn-group-heading">In my stack</h2>
            <p className="bankerom-learn-group-desc">Tools I personally use and stand behind.</p>
          </motion.div>
          <motion.div
            className="bankerom-tool-grid"
            variants={stagger}
            initial="hidden"
            animate="show"
            key={`stack-${activeCategory}-${searchTerm}`}
          >
            {stackTools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </motion.div>
          <motion.div variants={fadeUp}>
            <h2 className="bankerom-learn-group-heading">Worth knowing</h2>
            <p className="bankerom-learn-group-desc">Honest recommendations I have not personally adopted yet.</p>
          </motion.div>
          <motion.div
            className="bankerom-tool-grid"
            variants={stagger}
            initial="hidden"
            animate="show"
            key={`worth-${activeCategory}-${searchTerm}`}
          >
            {worthTools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </motion.div>
        </>
      ) : (
        <motion.div
          className="bankerom-tool-grid"
          variants={stagger}
          initial="hidden"
          animate="show"
          key={`${activeCategory}-${searchTerm}`}
        >
          {filteredTools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </motion.div>
      )}
    </BankeromShell>
  )
}

function ToolMonogram({ name }) {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
    '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B88B', '#ABEBC6'
  ]
  const firstLetter = name.charAt(0).toUpperCase()
  const colorIndex = name.charCodeAt(0) % colors.length
  const backgroundColor = colors[colorIndex]
  
  return (
    <div className="bankerom-tool-monogram" style={{ backgroundColor }}>
      {firstLetter}
    </div>
  )
}

function ToolCard({ tool, compact = false, defaultExpanded = false }) {
  const isWorthKnowing = tool.tag === 'Worth knowing'
  const [logoFailed, setLogoFailed] = useState(false)
  const [expanded, setExpanded] = useState(defaultExpanded)
  const guide = bankeromToolGuides[tool.name] ?? {
    whenToUse: tool.description,
    steps: bankeromDefaultToolGuideSteps,
  }
  const panelId = `tool-guide-${tool.name.replace(/\s+/g, '-')}`

  const handleLogoError = () => {
    setLogoFailed(true)
    if (tool.logo && tool.logo.startsWith('/logos/')) {
      console.warn(`[Logo 404] Tool "${tool.name}" logo not found: ${tool.logo}`)
    }
  }

  return (
    <motion.article className={`bankerom-tool-card${compact ? ' compact' : ''}${expanded ? ' expanded' : ''}`} variants={fadeUp}>
      <div className="bankerom-tool-top">
        <div className="bankerom-tool-logo">
          {tool.logo && !logoFailed ? (
            <img
              src={tool.logo}
              alt=""
              loading="lazy"
              decoding="async"
              onError={handleLogoError}
              className="bankerom-tool-logo-image"
            />
          ) : (
            <ToolMonogram name={tool.name} />
          )}
        </div>
        <h3 className="bankerom-tool-name">{tool.name}</h3>
        <span className="bankerom-tool-category">{tool.category}</span>
      </div>
      <span className={`bankerom-tool-tag${isWorthKnowing ? ' worth-knowing' : ''}`}>{tool.tag}</span>
      <p className="bankerom-tool-description">{tool.description}</p>

      {!compact && (
        <div className="bankerom-tool-guide">
          <button
            type="button"
            className="bankerom-tool-guide-toggle"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? 'Hide how I use it' : 'How I use it'}
          </button>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={panelId}
                className="bankerom-tool-guide-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <p className="bankerom-tool-guide-when">
                  <strong>When to reach for it:</strong> {guide.whenToUse}
                </p>
                <ol className="bankerom-tool-guide-steps">
                  {guide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <a href={tool.url} target="_blank" rel="noopener noreferrer" className="bankerom-tool-link">
        Open tool ↗
      </a>
    </motion.article>
  )
}

function BankeromTopStack() {
  const tools = bankeromTopStackNames
    .map((name) => bankeromTools.find((t) => t.name === name))
    .filter(Boolean)

  if (!tools.length) return null

  return (
    <motion.section className="bankerom-top-stack" variants={fadeUp} aria-labelledby="bankerom-top-stack-heading">
      <h2 id="bankerom-top-stack-heading" className="bankerom-top-stack-heading">Start here — my daily stack</h2>
      <p className="bankerom-top-stack-desc">
        Five tools I use constantly. Expand any card for a short playbook; open the tool only when you&apos;re ready.
      </p>
      <div className="bankerom-top-stack-grid">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} defaultExpanded />
        ))}
      </div>
    </motion.section>
  )
}

function QuizQuestion({ number, question, options, onAnswer, selected }) {
  return (
    <motion.div className="bankerom-quiz-question" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <p className="bankerom-quiz-number">Question {number}</p>
      <p className="bankerom-quiz-question-text">{question}</p>
      <div className="bankerom-quiz-options">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswer(option)}
            className={`bankerom-quiz-option${selected === option ? ' selected' : ''}`}
            aria-pressed={selected === option}
          >
            {option}
          </button>
        ))}
      </div>
    </motion.div>
  )
}

function ProofCard({ project }) {
  const ariaLabel = `${project.buttonLabel.replace(' →', '')} ${project.title}`
  const link = project.external ? (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="project-link"
      aria-label={ariaLabel}
    >
      {project.buttonLabel}
    </a>
  ) : (
    <Link to={project.link} className="project-link" aria-label={ariaLabel}>
      {project.buttonLabel}
    </Link>
  )

  return (
    <motion.article className="project-featured-card" variants={fadeUp}>
      <div className="project-featured-header">
        <div>
          <p className="project-type">{project.type}</p>
          <h3 className="project-title">{project.title}</h3>
        </div>
        {link}
      </div>
      <p className="project-description">{project.description}</p>
    </motion.article>
  )
}

function ServiceHeading({ number, children }) {
  return (
    <div className="bankerom-service-heading-row">
      <div className="bankerom-section-number">{number}</div>
      <h2 className="bankerom-service-heading">{children}</h2>
    </div>
  )
}

const speakingEvents = [
  {
    id: 'ntu',
    title: 'AI and Indigenous Innovations',
    shortDescription: '16-week curriculum at Navajo Technical University',
    location: 'Navajo Technical University, Crownpoint, NM',
    description: 'A full 16 week course developed in partnership with UC Berkeley, structured around the Diné Philosophy of Education, culminating in student presentations before tribal leaders.',
    photos: [
      '/bankerom/speaking/ntu-1.jpg',
      '/bankerom/speaking/ntu-2.jpg',
      '/bankerom/speaking/ntu-3.jpg',
      '/bankerom/speaking/ntu-4.jpg',
      '/bankerom/speaking/ntu-5.jpg',
      '/bankerom/speaking/ntu-6.jpg',
      '/bankerom/speaking/ntu-7.jpg',
      '/bankerom/speaking/ntu-8.jpg',
      '/bankerom/speaking/ntu-9.jpg',
      '/bankerom/speaking/ntu-10.jpg',
      '/bankerom/speaking/ntu-11.jpg',
      '/bankerom/speaking/ntu-12.jpg',
      '/bankerom/speaking/ntu-13.jpg',
      '/bankerom/speaking/ntu-14.jpg',
      '/bankerom/speaking/ntu-15.jpg',
      '/bankerom/speaking/ntu-16.jpg',
      '/bankerom/speaking/ntu-17.jpg',
      '/bankerom/speaking/ntu-18.jpg',
    ],
    pdfLink: '/bankerom/ntu/NTU_AI_Course_Presentation.pdf',
    pdfLabel: 'View course presentation (PDF)',
  },
  {
    id: 'democracy-tech-2026',
    title: 'Democracy Tech 2026 Demo Day',
    shortDescription: 'Democracy Tech Champion - Claro',
    location: 'Democracy Tech Event 2026',
    description: 'Participated in the Democracy Tech 2026 Demo Day as a champion, showcasing innovation in democracy and technology with the support of Claro.',
    photos: [
      '/bankerom/speaking/democracy-tech-2026-1.jpg',
    ],
  },
  {
    id: 'jow-calendar-berkeley',
    title: 'Jow Calendar Presentation at SCET Demo Tech',
    shortDescription: 'Presenting Jow Calendar to UC Berkeley engineering students',
    location: 'UC Berkeley, California, USA',
    description: 'Presented the Jow Calendar project to students in SCET\'s Demo Tech program at UC Berkeley. Demonstrated how the voice-activated calendar system helps students and professionals manage their schedules, speaking with students about product development, user-centered design, and bringing ideas to life.',
    photos: [
      '/bankerom/speaking/jow-calendar-berkeley-6.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-1.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-2.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-3.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-4.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-5.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-7.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-8.jpg',
      '/bankerom/speaking/jow-calendar-berkeley-9.jpg',
    ],
  },
  {
    id: 'bangtigow-mentorship',
    title: 'The Power of Education in Transforming Society',
    shortDescription: 'Bangtigow Mentorship Program panel discussion on education',
    location: 'South Sudanese Presbyterian Church, Gallatin, Tennessee',
    description: 'Participated as a panelist in "The Power of Education in Transforming Society" at the Bangtigow Mentorship Program event. Joined fellow educators and leaders to discuss the transformative power of education and mentorship in empowering communities and creating pathways for success.',
    photos: [
      '/bankerom/speaking/bangtigow-mentorship-5.jpg',
      '/bankerom/speaking/bangtigow-mentorship-1.jpg',
      '/bankerom/speaking/bangtigow-mentorship-2.jpg',
      '/bankerom/speaking/bangtigow-mentorship-3.jpg',
      '/bankerom/speaking/bangtigow-mentorship-4.jpg',
    ],
  },
  {
    id: 'adis-2026-santa-clara',
    title: 'Volunteer at ADIS 2026 - Africa Diaspora International Summit',
    shortDescription: 'Volunteering at the Africa Diaspora International Summit',
    location: 'Santa Clara University, Silicon Valley, California',
    description: 'Volunteered at the Africa Diaspora International Summit 2026 held in Silicon Valley, bridging Africa and Silicon Valley. Connected with diaspora leaders, entrepreneurs, and innovators from across Africa and the diaspora, fostering collaboration and knowledge exchange around technology, business, and community development.',
    photos: [
      '/bankerom/speaking/adis-2026-santa-clara-5.jpg',
      '/bankerom/speaking/adis-2026-santa-clara-1.jpg',
      '/bankerom/speaking/adis-2026-santa-clara-2.jpg',
      '/bankerom/speaking/adis-2026-santa-clara-3.jpg',
      '/bankerom/speaking/adis-2026-santa-clara-4.jpg',
      '/bankerom/speaking/adis-2026-santa-clara-6.jpg',
      '/bankerom/speaking/adis-2026-santa-clara-7.jpg',
      '/bankerom/speaking/adis-2026-santa-clara-8.jpg',
    ],
  },
  {
    id: 'thok-nath-online-class',
    title: 'Teaching Thok Nath Online Class',
    shortDescription: 'Online language instruction for Nuer students worldwide',
    location: 'Virtual / Online',
    description: 'Taught an online class on Thok Nath (Nuer language) in 2026, reaching students across the diaspora. Shared knowledge of the Nuer language alphabets, phonetics, and cultural significance, connecting the community virtually and preserving linguistic heritage for future generations.',
    photos: [
      '/bankerom/speaking/thok-nath-online-class-1.jpg',
      '/bankerom/speaking/thok-nath-online-class-2.jpg',
      '/bankerom/speaking/thok-nath-online-class-3.jpg',
      '/bankerom/speaking/thok-nath-online-class-4.jpg',
      '/bankerom/speaking/thok-nath-online-class-5.jpg',
      '/bankerom/speaking/thok-nath-online-class-6.jpg',
      '/bankerom/speaking/thok-nath-online-class-7.jpg',
      '/bankerom/speaking/thok-nath-online-class-8.jpg',
    ],
  },
  {
    id: 'nancy',
    title: 'North America Nuer Conference Mankato 2026',
    shortDescription: 'Generative AI for community and academic life',
    location: 'Mankato, Minnesota',
    description: 'Presented at a youth focused conference in Minnesota, developing a conference deck featuring six presenters with formatted speaker cards.',
    photos: [
      '/bankerom/speaking/Chuol%20NANCY.jpg',
      '/bankerom/speaking/Chuol%20NANCY%201.jpg',
    ],
    pdfLink: '/bankerom/speaking/The_Use_of_Generative_AI_presentation.pptx',
    pdfLabel: 'View presentation (PPTX)',
  },
  {
    id: 'nuer-youth-convention',
    title: 'Nuer Youth Convention in Addis Ababa 2025',
    shortDescription: 'Youth leadership and community development for Nuer diaspora',
    location: 'Addis Ababa, Ethiopia',
    description: 'Participated in the Nuer Youth Convention in Addis Ababa, connecting young leaders from the Nuer diaspora to discuss leadership development, community engagement, and creating meaningful impact across Africa and beyond.',
    photos: [
      '/bankerom/speaking/nuer-youth-convention-4.jpg',
      '/bankerom/speaking/nuer-youth-convention-1.jpg',
      '/bankerom/speaking/nuer-youth-convention-2.jpg',
      '/bankerom/speaking/nuer-youth-convention-3.jpg',
      '/bankerom/speaking/nuer-youth-convention-5.jpg',
      '/bankerom/speaking/nuer-youth-convention-6.jpg',
      '/bankerom/speaking/nuer-youth-convention-7.jpg',
      '/bankerom/speaking/nuer-youth-convention-8.jpg',
      '/bankerom/speaking/nuer-youth-convention-9.jpg',
      '/bankerom/speaking/nuer-youth-convention-10.jpg',
    ],
  },
  {
    id: 'sda-power-of-knowledge',
    title: 'The Power of Knowledge: AI and Emerging Technology',
    shortDescription: 'Introducing AI and emerging technology to community leaders',
    location: 'SDA Church, Addis Ababa, Ethiopia',
    description: 'Delivered a presentation titled "The Power of Knowledge" at an SDA Church event in Addis Ababa, introducing artificial intelligence and emerging technologies to community leaders and members. Explored practical applications and the potential for positive impact in African communities.',
    photos: [
      '/bankerom/speaking/sda-power-of-knowledge-1.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-2.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-3.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-4.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-5.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-6.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-7.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-8.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-9.jpg',
      '/bankerom/speaking/sda-power-of-knowledge-10.jpg',
    ],
  },
  {
    id: 'sda-church-addis-ababa',
    title: 'AI and Emerging Technology at SDA Church Addis Ababa',
    shortDescription: 'Teaching about AI and emerging tech to faith community',
    location: 'SDA Church, Addis Ababa, Ethiopia',
    description: 'Presented on artificial intelligence and emerging technologies at the Seventh-day Adventist Church in Addis Ababa, engaging with the faith community about how technology can be used responsibly and ethically to create positive impact.',
    photos: [
      '/bankerom/speaking/sda-church-addis-ababa-1.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-2.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-3.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-4.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-5.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-6.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-7.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-8.jpg',
      '/bankerom/speaking/sda-church-addis-ababa-9.jpg',
    ],
  },
  {
    id: 'gambella-university-lecturer',
    title: 'Guest Lecturer on AI and Emerging Technology',
    shortDescription: 'AI and emerging technology at Gambella University',
    location: 'Gambella University, Gambella, Ethiopia',
    description: 'Served as a guest lecturer at Gambella University, teaching students about artificial intelligence and emerging technologies, with a focus on practical applications and real-world impact in African contexts.',
    photos: [
      '/bankerom/speaking/gambella-university-lecturer-1.jpg',
      '/bankerom/speaking/gambella-university-lecturer-2.jpg',
      '/bankerom/speaking/gambella-university-lecturer-3.jpg',
      '/bankerom/speaking/gambella-university-lecturer-4.jpg',
      '/bankerom/speaking/gambella-university-lecturer-5.jpg',
      '/bankerom/speaking/gambella-university-lecturer-6.jpg',
      '/bankerom/speaking/gambella-university-lecturer-7.jpg',
      '/bankerom/speaking/gambella-university-lecturer-8.jpg',
      '/bankerom/speaking/gambella-university-lecturer-9.jpg',
      '/bankerom/speaking/gambella-university-lecturer-10.jpg',
      '/bankerom/speaking/gambella-university-lecturer-11.jpg',
      '/bankerom/speaking/gambella-university-lecturer-12.jpg',
      '/bankerom/speaking/gambella-university-lecturer-13.jpg',
      '/bankerom/speaking/gambella-university-lecturer-14.jpg',
      '/bankerom/speaking/gambella-university-lecturer-15.jpg',
      '/bankerom/speaking/gambella-university-lecturer-16.jpg',
      '/bankerom/speaking/gambella-university-lecturer-17.jpg',
      '/bankerom/speaking/gambella-university-lecturer-18.jpg',
    ],
  },
  {
    id: 'jewi-refugee-camp',
    title: 'Jewi Refugee Camp Community Visit 2023',
    shortDescription: 'Supporting children, schools, and clinics',
    location: 'Jewi Refugee Camp, Gambella, Ethiopia',
    description: 'Visited the Jewi Refugee Camp in Gambella to support children, schools, and clinics, engaging with the community to promote education and healthcare access for refugee populations.',
    photos: [
      '/bankerom/speaking/jewi-refugee-camp-5.jpg',
      '/bankerom/speaking/jewi-refugee-camp-1.jpg',
      '/bankerom/speaking/jewi-refugee-camp-2.jpg',
      '/bankerom/speaking/jewi-refugee-camp-3.jpg',
      '/bankerom/speaking/jewi-refugee-camp-4.jpg',
      '/bankerom/speaking/jewi-refugee-camp-6.jpg',
      '/bankerom/speaking/jewi-refugee-camp-7.jpg',
      '/bankerom/speaking/jewi-refugee-camp-8.jpg',
      '/bankerom/speaking/jewi-refugee-camp-9.jpg',
      '/bankerom/speaking/jewi-refugee-camp-10.jpg',
    ],
  },
  {
    id: 'alu-masterclass',
    title: 'Global Master Class in Rwanda and Kenya in 2024',
    shortDescription: 'Leadership development at African Leadership University',
    location: 'African Leadership University (ALU), Rwanda and Kenya',
    description: 'Facilitated a global master class at African Leadership University, bringing together leaders and innovators from across Africa and beyond to share insights on leadership, entrepreneurship, and creating impact.',
    photos: [
      '/bankerom/speaking/alu-masterclass-1.jpg',
      '/bankerom/speaking/alu-masterclass-2.jpg',
      '/bankerom/speaking/alu-masterclass-3.jpg',
      '/bankerom/speaking/alu-masterclass-4.jpg',
      '/bankerom/speaking/alu-masterclass-5.jpg',
      '/bankerom/speaking/alu-masterclass-6.jpg',
      '/bankerom/speaking/alu-masterclass-7.jpg',
    ],
  },
  {
    id: 'ea-2022',
    title: 'Effective Altruism Conference 2022',
    shortDescription: 'Chuol meets Jaan Tallinn (Skype co-founder) at global impact event',
    location: 'San Francisco, California',
    description: 'Attended EA 2022, connecting with global leaders and innovators focused on effective altruism and creating positive impact. Met Jaan Tallinn, co-founder of Skype, discussing technology, entrepreneurship, and global challenges.',
    photos: [
      '/bankerom/speaking/ea-2022-1.jpg',
      '/bankerom/speaking/ea-2022-2.jpg',
    ],
  },
  {
    id: 'gambella',
    title: 'Gambella Youth Summit 2021',
    shortDescription: 'Youth leadership and community engagement',
    location: 'Gambella, Ethiopia',
    description: 'Engaged with young leaders and community members at the Gambella Youth Summit, fostering dialogue around innovation and development in the Gambella region.',
    photos: [
      '/bankerom/speaking/gambella-youth-summit-1.jpg',
      '/bankerom/speaking/gambella-youth-summit-2.jpg',
      '/bankerom/speaking/gambella-youth-summit-3.jpg',
      '/bankerom/speaking/gambella-youth-summit-4.jpg',
    ],
  },
]

function EventCard({ event, onPhotoClick }) {
  const [photoIndex, setPhotoIndex] = useState(0)
  const [showDetails, setShowDetails] = useState(false)
  const totalPhotos = event.photos?.length || 0
  const currentPhoto = event.photos?.[photoIndex]

  const goToPhoto = (direction, e) => {
    e.stopPropagation()
    setPhotoIndex((current) => (current + direction + totalPhotos) % totalPhotos)
  }

  const handlePhotoClick = (e) => {
    e.stopPropagation()
    onPhotoClick(event, photoIndex)
  }

  return (
    <motion.div
      className={`bankerom-event-card-wrapper${['gambella', 'alu-masterclass'].includes(event.id) ? ' bankerom-event-card-wrapper-zoom' : ''}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <AnimatePresence mode="wait">
        {!showDetails ? (
          <motion.div
            key="card-photo"
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.4 }}
            className="bankerom-event-card-inner"
          >
            {/* Photo section with inline navigation */}
            <div className="bankerom-event-card-photo-section">
              <div className="bankerom-event-card-image">
                {currentPhoto ? (
                  <img
                    src={currentPhoto}
                    alt={`${event.title} photo ${photoIndex + 1}`}
                    className="bankerom-event-cover"
                    loading="lazy"
                    decoding="async"
                    onClick={handlePhotoClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && handlePhotoClick(e)}
                  />
                ) : (
                  <div className="bankerom-photo-placeholder" aria-label={event.title} />
                )}
              </div>

              {/* Inline photo navigation */}
              {totalPhotos > 1 && (
                <div className="bankerom-event-card-nav">
                  <button
                    className="bankerom-event-card-nav-btn bankerom-event-card-nav-prev"
                    onClick={(e) => goToPhoto(-1, e)}
                    aria-label="Previous photo"
                  >
                    &lt;
                  </button>
                  <button
                    className="bankerom-event-card-nav-btn bankerom-event-card-nav-next"
                    onClick={(e) => goToPhoto(1, e)}
                    aria-label="Next photo"
                  >
                    &gt;
                  </button>
                </div>
              )}
            </div>

            {/* Content section */}
            <div className="bankerom-event-card-content">
              <h3 className="bankerom-event-card-title">{event.title}</h3>
              {event.shortDescription && (
                <p className="bankerom-event-card-description">
                  {event.shortDescription}
                  {' '}
                  <button
                    className="bankerom-event-read-more"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowDetails(true)
                    }}
                    aria-label={`Read more about ${event.title}`}
                  >
                    Read more
                  </button>
                </p>
              )}
            </div>

            {/* PDF link under card */}
            {event.pdfLink && (
              <a
                href={event.pdfLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bankerom-event-card-pdf-link"
              >
                {event.pdfLabel}
              </a>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="card-details"
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            transition={{ duration: 0.4 }}
            className="bankerom-event-card-details-view"
          >
            <div className="bankerom-event-card-details-content">
              <h3 className="bankerom-event-details-title">{event.title}</h3>
              <p className="bankerom-event-details-location">{event.location}</p>
              <p className="bankerom-event-details-description">{event.description}</p>
              {event.pdfLink && (
                <a
                  href={event.pdfLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bankerom-event-details-pdf-link"
                >
                  {event.pdfLabel || 'View presentation (PDF)'}
                </a>
              )}
            </div>
            <button
              className="bankerom-event-card-back-btn"
              onClick={() => setShowDetails(false)}
              aria-label="Back to photos"
            >
              ← Back to photos
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function PhotoLightbox({ event, initialPhotoIndex, isOpen, onClose }) {
  const [photoIndex, setPhotoIndex] = useState(initialPhotoIndex || 0)
  const totalPhotos = event?.photos?.length || 0
  const currentPhoto = event?.photos?.[photoIndex]

  if (!isOpen || !event) return null

  const goToPhoto = (direction) => {
    setPhotoIndex((current) => (current + direction + totalPhotos) % totalPhotos)
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <motion.div
      className="bankerom-lightbox-backdrop"
      onClick={handleBackdropClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="bankerom-lightbox"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
      >
        <button
          className="bankerom-lightbox-close"
          onClick={onClose}
          aria-label="Close photo"
        >
          ✕
        </button>

        <motion.div
          className="bankerom-lightbox-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {totalPhotos > 1 && (
            <button
              className="bankerom-lightbox-nav bankerom-lightbox-nav-prev"
              onClick={() => goToPhoto(-1)}
              aria-label="Previous photo"
            >
              &lt;
            </button>
          )}

          {currentPhoto ? (
            <img
              src={currentPhoto}
              alt={`${event.title} photo ${photoIndex + 1} of ${totalPhotos}`}
              className="bankerom-lightbox-image"
            />
          ) : (
            <div className="bankerom-photo-placeholder-large" />
          )}

          {totalPhotos > 1 && (
            <button
              className="bankerom-lightbox-nav bankerom-lightbox-nav-next"
              onClick={() => goToPhoto(1)}
              aria-label="Next photo"
            >
              &gt;
            </button>
          )}

          {totalPhotos > 1 && (
            <div className="bankerom-lightbox-counter">
              {photoIndex + 1} / {totalPhotos}
            </div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}


function SpeakingAndTeaching() {
  const [lightboxEvent, setLightboxEvent] = useState(null)
  const [lightboxPhotoIndex, setLightboxPhotoIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  const openLightbox = (event, photoIndex) => {
    setLightboxEvent(event)
    setLightboxPhotoIndex(photoIndex)
    setIsLightboxOpen(true)
  }

  const closeLightbox = () => {
    setIsLightboxOpen(false)
    setTimeout(() => {
      setLightboxEvent(null)
      setLightboxPhotoIndex(0)
    }, 200)
  }

  return (
    <motion.section id="bankerom-speaking" className="bankerom-service bankerom-speaking-section" variants={fadeUp}>
      <ServiceHeading number="05">Speaking and teaching</ServiceHeading>
      <p className="bankerom-service-body">
        Chuol has taught, presented, and spoken beyond one on one client work. That includes developing a full 16 week AI and Indigenous Innovations course at Navajo Technical University, in partnership with UC Berkeley and structured around the Diné Philosophy of Education, designed for student capstone work grounded in Indigenous innovation. He has also presented on generative AI at the North American Nuer Christian Youth conference and demoed platforms like Thok Nath to community learners.
      </p>

      <div className="bankerom-events-grid">
        {speakingEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onPhotoClick={openLightbox}
          />
        ))}
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <PhotoLightbox
            event={lightboxEvent}
            initialPhotoIndex={lightboxPhotoIndex}
            isOpen={isLightboxOpen}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>

      <BankeromMidCta
        heading="Need a workshop, course design, or conference talk?"
        location="after-speaking"
        interest="Speaking"
        subject="Bankerom — Speaking or teaching"
      />
    </motion.section>
  )
}

function ProjectPhotoGallery({ images, name, imageType }) {
  const [index, setIndex] = useState(0)

  const go = (direction, event) => {
    event.preventDefault()
    event.stopPropagation()
    setIndex((current) => (current + direction + images.length) % images.length)
  }

  const current = images[index]
  const src = typeof current === 'string' ? current : current.src
  const alt = typeof current === 'string'
    ? `${name} photo ${index + 1} of ${images.length}`
    : current.alt

  return (
    <div className="bankerom-photo-gallery">
      <AnimatePresence mode="wait">
        <motion.img
          key={src}
          src={src}
          alt={alt}
          className={`bankerom-screenshot-image${imageType === 'photo' ? ' bankerom-screenshot-photo' : ''}`}
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        />
      </AnimatePresence>
      <div className="bankerom-photo-gallery-controls">
        <button
          type="button"
          className="bankerom-photo-gallery-btn"
          onClick={(e) => go(-1, e)}
          aria-label="Previous photo"
        >
          Previous
        </button>
        <span className="bankerom-photo-gallery-count">{index + 1} / {images.length}</span>
        <button
          type="button"
          className="bankerom-photo-gallery-btn"
          onClick={(e) => go(1, e)}
          aria-label="Next photo"
        >
          Next
        </button>
      </div>
    </div>
  )
}

function ProjectCard({ example, featured = false }) {
  const images = example.images?.length
    ? example.images
    : example.image
      ? [example.image]
      : []
  const hasGallery = images.length > 1

  const screenshot = (
    <div className="bankerom-example-screenshot">
      {hasGallery ? (
        <ProjectPhotoGallery images={images} name={example.name} imageType={example.imageType} />
      ) : images[0] ? (
        <img
          src={typeof images[0] === 'string' ? images[0] : images[0].src}
          alt={`${example.name}${featured ? '' : ' screenshot'}`}
          className={`bankerom-screenshot-image${example.imageType === 'photo' ? ' bankerom-screenshot-photo' : ''}`}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="bankerom-screenshot-placeholder" aria-label={`${example.name} screenshot`} />
      )}
    </div>
  )

  return (
    <motion.div
      key={example.name}
      className={`bankerom-example-block${featured ? ' bankerom-example-featured' : ''}${hasGallery ? ' bankerom-example-has-gallery' : ''}`}
      variants={fadeUp}
    >
      <div className="bankerom-example-card-shell">
        {screenshot}
        <div className="bankerom-example-content">
          <div className={(featured || example.metric) ? 'bankerom-example-header' : undefined}>
            <h3 className="bankerom-example-title">{example.name}</h3>
            {featured && <span className="bankerom-demo-day-badge">Demo Day winner</span>}
            {!featured && example.metric && (
              <span className="bankerom-example-metric">{example.metric}</span>
            )}
          </div>
          <p className="bankerom-example-description">
            <span className="bankerom-example-shortdesc">{example.shortDesc}</span>
            {' '}
            <span className="bankerom-example-fulldesc">{example.fullDesc}</span>
          </p>
          <div className="bankerom-example-actions">
            {example.url && (
              <a
                href={example.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bankerom-example-site-link"
              >
                Visit site →
              </a>
            )}
            {example.pdfLink && (
              <a
                href={example.pdfLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bankerom-example-pdf-link"
              >
                {example.pdfLabel || 'View presentation (PDF)'}
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function BankeromServicesPage() {
  return <Navigate to="/bankerom#bankerom-services" replace />
}
