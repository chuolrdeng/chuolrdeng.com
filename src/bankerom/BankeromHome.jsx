import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  bankeromAudiences,
  bankeromChipLabels,
  bankeromCredibilityStrip,
  bankeromFaqs,
  bankeromHeroScreens,
  bankeromLearnTiles,
  bankeromMetaDescription,
  bankeromOffers,
  bankeromOngoing,
  bankeromPillars,
  bankeromProcessSteps,
  bankeromTrustPrinciples,
  bankeromWorkCards,
} from './consultingData'
import { BankeromLayout } from './BankeromLayout'
import { useBankeromPanels } from './BankeromPanels'
import { BankeromJsonLd } from './marketing'
import { PackagesPricingDetail } from './PackagesPricingDetail'
import { scrollToBankeromSection } from './scrollTo'
import { bankeromContactUrl } from './contactUrl'
import { useReducedMotion } from './motion'

function HeroProductStage() {
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const screen = bankeromHeroScreens[index]

  useEffect(() => {
    if (reducedMotion || bankeromHeroScreens.length < 2) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % bankeromHeroScreens.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  return (
    <aside className="hero-stage" aria-label="Selected Bankerom builds">
      <div className="hero-stage__chrome">
        <span />
        <span />
        <span />
        <p>{screen.label}</p>
      </div>
      <div className="hero-stage__frame">
        {bankeromHeroScreens.map((item, i) => (
          <img
            key={item.src}
            src={item.src}
            alt={i === index ? `${item.label}: ${item.caption}` : ''}
            className={`hero-stage__image${i === index ? ' is-active' : ''}`}
          />
        ))}
      </div>
      <div className="hero-stage__meta">
        <p>{screen.caption}</p>
        <div className="hero-stage__dots" role="tablist" aria-label="Choose a build">
          {bankeromHeroScreens.map((item, i) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={item.label}
              className={i === index ? 'is-active' : ''}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </aside>
  )
}

function StartSection({ onQuiz }) {
  const [selected, setSelected] = useState(null)
  const offer = selected ? bankeromOffers[selected] : null

  return (
    <section className="start" id="start">
      <div className="wrap">
        <p className="bk-kicker">Start a project</p>
        <h2>Tell us what you need.</h2>
        <p className="lede">Pick one and we will point you to a starting build. Every project is scoped in writing before work begins.</p>
        <p>
          <button type="button" className="btn ghost" onClick={onQuiz}>
            Not sure? Take the 3-minute AI readiness scorecard
          </button>
        </p>
        <div className="chips" role="group" aria-label="What do you need?">
          {Object.entries(bankeromChipLabels).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={selected === key}
              onClick={() => setSelected(key)}
            >
              {label}
            </button>
          ))}
        </div>
        {offer ? (
          <div className="rec" aria-live="polite">
            <div>
              <div className="meta">{offer.t}</div>
              <h3>{offer.n}</h3>
              <p>{offer.d}</p>
              <ul>
                {offer.l.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rec-actions">
              <Link
                to={bankeromContactUrl({ pkg: selected, subject: `Bankerom — ${offer.n}` })}
                className="btn bp"
              >
                Contact us about this build
              </Link>
              <button type="button" className="btn ghost rec-ghost" onClick={onQuiz}>
                Take the scorecard first
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function BankeromHomeInner() {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { openQuiz, openCase } = useBankeromPanels()

  useEffect(() => {
    const act = searchParams.get('act')
    const pkg = searchParams.get('pkg') || 'fit'
    if (!act) return undefined
    if (act === 'book') {
      navigate(bankeromContactUrl({ pkg, subject: 'Bankerom — project inquiry' }))
      return undefined
    }
    if (act === 'quiz') openQuiz()
    if (act === 'pricing') {
      scrollToBankeromSection('packages')
    }
    const next = new URLSearchParams(searchParams)
    next.delete('act')
    next.delete('pkg')
    setSearchParams(next, { replace: true })
    return undefined
  }, [searchParams, setSearchParams, openQuiz, navigate])

  useEffect(() => {
    if (!location.hash) return undefined
    const id = location.hash.replace('#', '')
    const timer = window.setTimeout(() => {
      scrollToBankeromSection(id)
    }, 80)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  return (
    <>
      <div className="hero" id="top">
        <div className="wrap">
          <div className="hero-copy">
            <p className="bk-kicker">Forward-deployed engineering</p>
            <h1>
              Engineers <em>embedded</em> with your team, building the tools and AI your work runs on.
            </h1>
            <p>
              Bankerom is a forward-deployed technology company. We work inside your systems, ship software and AI that people use every day, and leave your team able to run and extend it.
            </p>
            <div className="row">
              <Link to={bankeromContactUrl({ subject: 'Bankerom — first contact' })} className="btn">
                Start a project
              </Link>
              <button type="button" className="btn ghost" onClick={() => scrollToBankeromSection('work')}>
                See our work
              </button>
            </div>
            <p className="hero-scorecard-link">
              Prefer a quick read first?{' '}
              <button type="button" onClick={openQuiz}>
                Take the 3-minute scorecard
              </button>
            </p>
          </div>
          <HeroProductStage />
        </div>
      </div>

      <div className="strip">
        <div className="wrap">
          {bankeromCredibilityStrip.map((item) => (
            <div key={item.label}>
              <b>{item.label}</b>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <section id="packages" aria-labelledby="packages-heading">
        <span id="what" className="bk-sr-anchor" aria-hidden="true" />
        <div className="wrap">
          <p className="bk-kicker">What we build</p>
          <h2 id="packages-heading">Two lines of work, then we stay to keep them running.</h2>
          <p className="lede">
            Technological tools and intelligent AI systems, scoped in writing before work begins. Training and speaking stay available when a team wants them.
          </p>
          <div className="pillars">
            {bankeromPillars.map((pillar) => (
              <article className="pillar" key={pillar.id}>
                <div className="pillar__media">
                  <img src={pillar.image} alt={pillar.imageAlt} />
                </div>
                <p className="bk-kicker">{pillar.eyebrow}</p>
                <h3>{pillar.title}</h3>
                <p className="pillar__desc">{pillar.desc}</p>
                <ul>
                  {pillar.items.map((item) => (
                    <li key={item.title}>
                      <b>{item.title}</b>
                      <span>{item.desc}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <article className="ongoing-card">
            <div>
              <p className="bk-kicker">{bankeromOngoing.eyebrow}</p>
              <h3>{bankeromOngoing.title}</h3>
              <p>{bankeromOngoing.desc}</p>
            </div>
            <Link
              to={bankeromContactUrl({ pkg: bankeromOngoing.key, subject: 'Bankerom — Run and improve' })}
              className="btn bp"
            >
              Talk about ongoing support
            </Link>
          </article>
          <PackagesPricingDetail />
        </div>
      </section>

      <section className="alt" id="who">
        <div className="wrap two">
          <div>
            <p className="bk-kicker">Who we work with</p>
            <h2>Built for teams that need working technology.</h2>
            <p className="lede">
              Startups, businesses, operations teams, schools, nonprofits, and community organizations. These are examples, not a closed list.
            </p>
          </div>
          <ul className="ind">
            {bankeromAudiences.map((item) => (
              <li key={item.title}>
                <b>{item.title}</b>
                <span>{item.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <p className="bk-kicker">How we work</p>
          <h2>Embedded from the first week to handover.</h2>
          <p className="lede">Four steps, each with something you can see and sign off.</p>
          <div className="steps">
            {bankeromProcessSteps.map((step, i) => (
              <div key={step.title}>
                <span className="steps__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt" id="work">
        <div className="wrap">
          <p className="bk-kicker">Selected work</p>
          <h2>Shipped tools and AI systems.</h2>
          <p className="lede">Open a project to see the problem, the build, and where it stands.</p>
          <div className="work">
            {bankeromWorkCards.map((card) => (
              <button key={card.id} type="button" className="bk-work-card" onClick={() => openCase(card.id)}>
                <span className="bk-work-card__media">
                  <img src={card.image} alt="" />
                </span>
                <span className="bk-work-card__line">{card.line}</span>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="learn">
        <div className="wrap">
          <p className="bk-kicker">Enable the team</p>
          <h2>Training is available. Building comes first.</h2>
          <p className="lede">Workshops, cohorts, curriculum, and talks help the work stick after handover.</p>
          <div className="learn">
            {bankeromLearnTiles.map((tile) => (
              <div key={tile.title}>
                <h3>{tile.title}</h3>
                <p>{tile.desc}</p>
              </div>
            ))}
          </div>
          <p className="bk-learn-cta">
            <Link to="/bankerom/learn" className="btn bp">
              Open Learn (tools and guides)
            </Link>
            {' · '}
            <Link to="/bankerom/services#bankerom-workshops">Workshops and speaking on Services</Link>
          </p>
        </div>
      </section>

      <section className="alt" id="trust">
        <div className="wrap two">
          <div>
            <p className="bk-kicker">Trust</p>
            <h2>Responsible AI, in plain language.</h2>
            <p className="lede">
              You should know what happens to your data before you sign. These are Bankerom’s working practices.
            </p>
            <ul className="ind">
              {bankeromTrustPrinciples.map((item) => (
                <li key={item.title}>
                  <b>{item.title}</b>
                  <span>{item.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="faq-heading">Common questions</h3>
            {bankeromFaqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <StartSection onQuiz={openQuiz} />
    </>
  )
}

export function BankeromHomePage() {
  return (
    <>
      <BankeromJsonLd />
      <BankeromLayout pageTitle="Bankerom" metaDescription={bankeromMetaDescription}>
        <BankeromHomeInner />
      </BankeromLayout>
    </>
  )
}
