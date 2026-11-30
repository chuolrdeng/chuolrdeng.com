import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  bankeromAudiences,
  bankeromChipLabels,
  bankeromCredibilityStrip,
  bankeromFaqs,
  bankeromLearnTiles,
  bankeromLadderRungs,
  bankeromMetaDescription,
  bankeromOffers,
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
import { HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW } from '../siteFlags'

function HeroScorecardTeaser({ onQuiz }) {
  return (
    <aside className="hero-scorecard" aria-labelledby="hero-scorecard-title">
      <small>AI readiness scorecard</small>
      <h2 id="hero-scorecard-title" className="hero-scorecard__title">
        3 minutes · 6 questions
      </h2>
      <p>Find your stage and a suggested starting package — then contact us with your results.</p>
      <button type="button" className="btn bp hero-scorecard__btn" onClick={onQuiz}>
        Start scorecard
      </button>
      <p className="hero-scorecard__foot">
        Prefer to talk first?{' '}
        <Link to={bankeromContactUrl({ subject: 'Bankerom — first contact' })}>Send a message</Link>
      </p>
    </aside>
  )
}

function StartSection({ onQuiz }) {
  const [selected, setSelected] = useState(null)
  const offer = selected ? bankeromOffers[selected] : null

  return (
    <section className="start" id="start">
      <div className="wrap">
        <h2>Tell us what you need.</h2>
        <p className="lede">Pick one — we&apos;ll point you to the right package. Contact us first; we scope every project before you pay.</p>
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
              <div className="meta">
                {offer.t}
                {HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? null : (
                  <>
                    {' '}
                    &nbsp;|&nbsp; {offer.p}
                  </>
                )}
              </div>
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
                Contact us about this package
              </Link>
              <button type="button" className="btn ghost" style={{ color: 'var(--text)' }} onClick={onQuiz}>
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
    }
    if (act === 'quiz') openQuiz()
    if (act === 'pricing') {
      scrollToBankeromSection(HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? 'packages' : 'packages-pricing')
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
          <div>
            <h1>AI and data work your team can run after we leave.</h1>
            <p>
              Bankerom plans, builds, and teaches AI for nonprofits, universities, and civic and education ventures.
              Audits, assistants, apps, and training, with your data staying yours.
            </p>
            <div className="row">
              <Link to={bankeromContactUrl({ subject: 'Bankerom — first contact' })} className="btn">
                Contact us
              </Link>
              <button type="button" className="btn ghost" onClick={() => scrollToBankeromSection('packages')}>
                {HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? 'Packages' : 'Packages and pricing'}
              </button>
            </div>
          </div>
          <HeroScorecardTeaser onQuiz={openQuiz} />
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
          <h2 id="packages-heading">{HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? 'Packages' : 'Packages and pricing'}</h2>
          <p className="lede">
            {HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
              ? 'Fixed scopes and timelines. Every project is scoped in writing before work begins.'
              : 'Fixed scopes and clear prices. Figures are starting points; every project is scoped before you pay.'}
          </p>
          <div className="ladder">
            {bankeromLadderRungs.map((rung) => (
              <div className="rung" key={rung.key}>
                <div>
                  <span className={`tag ${rung.tagClass || ''}`.trim()}>{rung.tag}</span>
                  <h3>{rung.n}</h3>
                </div>
                <p>{rung.d}</p>
                <div className="time">{rung.t}</div>
                {!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? (
                  <div className="price">
                    {rung.p}
                    {rung.pSub ? <span>{rung.pSub}</span> : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <PackagesPricingDetail />
        </div>
      </section>

      <section className="alt" id="who">
        <div className="wrap two">
          <div>
            <h2>Built for teams with big missions and small tech budgets.</h2>
            <p className="lede">Most AI vendors skip the places we work in. We start there.</p>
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

      <section id="learn">
        <div className="wrap">
          <h2>Teach the team, and the work sticks.</h2>
          <p className="lede">Training is often where a relationship starts and where results last.</p>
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

      <section className="alt" id="work">
        <div className="wrap">
          <h2>Selected work.</h2>
          <p className="lede">Open a project to see the problem, the build, and where it stands.</p>
          <div className="work">
            {bankeromWorkCards.map((card) => (
              <button key={card.id} type="button" className="work-card" onClick={() => openCase(card.id)}>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <h2>How a project runs.</h2>
          <p className="lede">Four steps, each with something you can see and sign off.</p>
          <div className="steps">
            {bankeromProcessSteps.map((step) => (
              <div key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt" id="trust">
        <div className="wrap two">
          <div>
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
            <h3 style={{ fontSize: '28px', marginBottom: '12px' }}>Common questions</h3>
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
