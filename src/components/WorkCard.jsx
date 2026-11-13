import { useState } from 'react'
import { Link } from 'react-router-dom'
import { trackWorkOutbound } from '../analytics'

function CardLink({ href, external, className, children, trackTitle, trackLocation, ...rest }) {
  if (!href) return null
  const isOutbound = external || href.startsWith('http') || href.endsWith('.pdf')
  const outboundProps =
    isOutbound && trackTitle
      ? {
          onClick: () =>
            trackWorkOutbound({
              title: trackTitle,
              href,
              location: trackLocation || 'work_card',
            }),
        }
      : {}
  if (isOutbound) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...outboundProps}
        {...rest}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={href} className={className} {...rest}>
      {children}
    </Link>
  )
}

export function WorkCard({
  lens = 'industry',
  eyebrow,
  title,
  outcome,
  description,
  tags = [],
  href,
  external,
  cta = 'View',
  visitHref,
  visitLabel = 'Visit →',
  variant = 'default',
  className = '',
  expandable = false,
  expandedExtras = [],
  trackLocation = 'work_card',
}) {
  const [detailsOpen, setDetailsOpen] = useState(false)

  const descriptionParas = Array.isArray(description) ? description : description ? [description] : []

  const rootClass = [
    'work-card',
    `work-card--${lens}`,
    variant === 'featured' ? 'work-card--featured' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={rootClass}>
      <div className="work-card__chrome">
        <p className="work-card__eyebrow">
          <span className="work-card__lens">{lens === 'academic' ? 'Research' : 'Build'}</span>
          {eyebrow ? <span className="work-card__meta">{eyebrow}</span> : null}
        </p>
        <h3 className="work-card__title">{title}</h3>
        {outcome ? <p className="work-card__outcome">{outcome}</p> : null}
        {descriptionParas.map((para) => (
          <p key={para.slice(0, 48)} className="work-card__desc">
            {para}
          </p>
        ))}
        {expandable && detailsOpen && expandedExtras.length > 0 && (
          <ul className="work-card__extra">
            {expandedExtras.map((line) => (
              <li key={line.slice(0, 48)}>{line}</li>
            ))}
          </ul>
        )}
        {tags.length > 0 && (
          <div className="work-card__tags">
            {tags.map((tag) => (
              <span key={tag} className="work-card__tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="work-card__actions">
          {expandable && expandedExtras.length > 0 && (
            <button
              type="button"
              className="work-card__expand"
              aria-expanded={detailsOpen}
              onClick={() => setDetailsOpen((on) => !on)}
            >
              {detailsOpen ? 'Show less detail' : 'Read more on this page'}
            </button>
          )}
          {href && (
            <CardLink
              href={href}
              external={external}
              className="work-card__cta"
              trackTitle={title}
              trackLocation={trackLocation}
            >
              {cta}
            </CardLink>
          )}
          {visitHref && (
            <a
              href={visitHref}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card__link"
              onClick={() =>
                trackWorkOutbound({
                  title,
                  href: visitHref,
                  location: trackLocation,
                })
              }
            >
              {visitLabel}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function WorkCardCompact({
  lens,
  title,
  outcome,
  type,
  tags,
  description,
  link,
  external,
  trackLocation,
}) {
  return (
    <WorkCard
      lens={lens}
      eyebrow={type}
      title={title}
      outcome={outcome}
      description={description}
      tags={tags}
      href={link}
      external={external}
      visitHref={link && external ? link : undefined}
      cta={link ? (external ? 'Open' : 'Details') : undefined}
      trackLocation={trackLocation}
    />
  )
}
