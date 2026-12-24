import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { trackBankeromCta as trackBankeromCtaImpl } from '../analytics'
import {
  bankeromProofBadges,
  bankeromAudience,
  bankeromEngagementSteps,
  bankeromServiceToc,
  bankeromProofQuotes,
  bankeromMetaDescription,
  bankeromPartnerLogos,
  bankeromRoles,
} from '../bankeromData'
import { bankeromContactUrl } from './contactUrl'

export function useBankeromDocumentMeta(active = true, description = bankeromMetaDescription) {
  useEffect(() => {
    if (!active) return
    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content') ?? ''
    if (meta) meta.setAttribute('content', description)
    return () => {
      if (meta && previous) meta.setAttribute('content', previous)
    }
  }, [active, description])
}

export function BankeromJsonLd() {
  useEffect(() => {
    const scriptId = 'bankerom-json-ld'
    if (document.getElementById(scriptId)) return

    const payload = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Bankerom',
      description: bankeromMetaDescription,
      url: 'https://chuolrdeng.com/bankerom',
      provider: {
        '@type': 'Person',
        name: 'Chuol Ruei Deng',
        url: 'https://chuolrdeng.com',
        email: 'chuolrdeng@berkeley.edu',
        sameAs: [
          'https://linkedin.com/in/chuolrdeng',
          'https://github.com/chuolrdeng',
        ],
      },
      areaServed: 'Worldwide',
      serviceType: [
        'Forward-deployed engineering',
        'Software development',
        'Intelligent AI systems',
        'Technical workshops',
      ],
    }

    const script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(payload)
    document.head.appendChild(script)

    return () => {
      document.getElementById(scriptId)?.remove()
    }
  }, [])

  return null
}

export function trackBankeromCta(location) {
  trackBankeromCtaImpl(location)
}

export function BankeromProofBadges() {
  return (
    <ul className="bankerom-proof-badges bankerom-proof-badges-hero" aria-label="Selected proof points">
      {bankeromProofBadges.map((badge) => (
        <li key={badge.label} className="bankerom-proof-badge-card">
          <span className="bankerom-proof-badge-label">{badge.label}</span>
          <span className="bankerom-proof-badge-detail">{badge.detail}</span>
        </li>
      ))}
    </ul>
  )
}

export function BankeromPartnerStrip() {
  return (
    <section className="bankerom-partners" aria-label="Organizations and partners">
      <p className="bankerom-partners-label">Built with and for</p>
      <ul className="bankerom-partners-list">
        {bankeromPartnerLogos.map((partner) => (
          <li key={partner.name} className="bankerom-partner-item">
            <img src={partner.image} alt="" loading="lazy" decoding="async" className="bankerom-partner-logo" />
            <span className="bankerom-partner-name">{partner.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function BankeromAudienceGrid() {
  return (
    <section className="bankerom-audience" aria-labelledby="bankerom-audience-heading">
      <h2 id="bankerom-audience-heading" className="bankerom-block-heading">Who Bankerom is for</h2>
      <div className="bankerom-audience-grid">
        {bankeromAudience.map((item) => (
          <article key={item.title} className="bankerom-audience-card">
            <h3 className="bankerom-audience-title">{item.title}</h3>
            <p className="bankerom-audience-desc">{item.description}</p>
            <Link
              to={bankeromContactUrl({ interest: item.interest })}
              className="bankerom-audience-cta"
              onClick={() => trackBankeromCta(`audience-${item.title}`)}
            >
              Start a conversation →
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export function BankeromRolesList() {
  return (
    <ul className="bankerom-roles-list">
      {bankeromRoles.map((role) => (
        <li
          key={role.title}
          className={`bankerom-role-item${role.featured ? ' bankerom-role-featured' : ''}`}
        >
          <span className="bankerom-role-title">{role.title}</span>
          <p>{role.description}</p>
          {role.note && <p className="bankerom-role-note">{role.note}</p>}
          <Link
            to={bankeromContactUrl({ interest: role.interest, subject: `Bankerom — ${role.title}` })}
            className="bankerom-role-cta"
            onClick={() => trackBankeromCta(`role-${role.title}`)}
          >
            Discuss this role →
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function BankeromEngagementPath() {
  return (
    <section className="bankerom-engagement" aria-labelledby="bankerom-engagement-heading">
      <h2 id="bankerom-engagement-heading" className="bankerom-block-heading">How engagements work</h2>
      <ol className="bankerom-engagement-steps">
        {bankeromEngagementSteps.map((item) => (
          <li key={item.step} className="bankerom-engagement-step">
            <span className="bankerom-engagement-step-num">{item.step}</span>
            <div>
              <h3 className="bankerom-engagement-step-title">{item.title}</h3>
              <p className="bankerom-engagement-step-desc">{item.description}</p>
              {item.step === '01' && (
                <Link
                  to={bankeromContactUrl({ interest: 'Not sure yet', subject: 'Intro call — Bankerom' })}
                  className="bankerom-engagement-cta"
                  onClick={() => trackBankeromCta('engagement-discovery')}
                >
                  Book an intro call →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function BankeromProofQuotes() {
  return (
    <div className="bankerom-quotes" aria-label="Proof highlights">
      {bankeromProofQuotes.map((item) => (
        <figure key={item.attribution} className="bankerom-quote-card">
          <blockquote>{item.quote}</blockquote>
          <figcaption>{item.attribution}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export function BankeromOutcomes({ items }) {
  return (
    <ul className="bankerom-outcomes-list">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  )
}

export function BankeromMidCta({ heading, location, interest, subject }) {
  return (
    <aside className="bankerom-mid-cta">
      <p className="bankerom-mid-cta-text">{heading}</p>
      <Link
        to={bankeromContactUrl({ interest, subject })}
        className="btn"
        onClick={() => trackBankeromCta(location)}
      >
        Get in touch
      </Link>
    </aside>
  )
}

export function BankeromSectionNav() {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const ids = bankeromServiceToc.map((s) => s.id)
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="bankerom-section-nav" aria-label="Services sections">
      {bankeromServiceToc.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`bankerom-section-nav-link${activeId === item.id ? ' active' : ''}`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export function BankeromPrimaryNav() {
  return (
    <nav className="bankerom-subnav" aria-label="Bankerom">
      <NavLink
        to="/bankerom"
        end
        className={({ isActive }) => `bankerom-subnav-link${isActive ? ' is-active' : ''}`}
      >
        Overview
      </NavLink>
      <NavLink
        to="/bankerom/services"
        className={({ isActive }) => `bankerom-subnav-link${isActive ? ' is-active' : ''}`}
      >
        Services
      </NavLink>
      <NavLink
        to="/bankerom/learn"
        className={({ isActive }) => `bankerom-subnav-link${isActive ? ' is-active' : ''}`}
      >
        Learn
      </NavLink>
      <Link
        to={bankeromContactUrl({ interest: 'Not sure yet' })}
        className="bankerom-subnav-link bankerom-subnav-link-cta"
        onClick={() => trackBankeromCta('subnav')}
      >
        Get in touch
      </Link>
    </nav>
  )
}
