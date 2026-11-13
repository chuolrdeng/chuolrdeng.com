import { track } from '@vercel/analytics'

/**
 * Vercel Web Analytics custom events — see docs/ANALYTICS.md
 * Events are sent in production when Analytics is enabled on the Vercel project.
 */

function safeTrack(name, properties) {
  try {
    if (properties && Object.keys(properties).length > 0) {
      track(name, properties)
    } else {
      track(name)
    }
  } catch {
    /* analytics optional */
  }
}

/** @param {'portfolio_to_bankerom' | 'bankerom_to_portfolio'} direction */
export function trackSiteTransition(direction) {
  safeTrack('site_transition', { direction })
}

/** @param {'cv_pdf' | 'thesis_pdf'} doc */
export function trackDocumentOpen(doc, location) {
  safeTrack('document_open', { doc, location })
}

export function propsForDocumentClick(doc, location) {
  return { onClick: () => trackDocumentOpen(doc, location) }
}

/**
 * @param {'portfolio' | 'bankerom'} formSource
 */
export function trackContactSubmit({ formSource, interest = '', pkg = '', leadType = '' }) {
  const payload = { form_source: formSource }
  if (interest) payload.interest = interest
  if (pkg) payload.pkg = pkg
  if (leadType) payload.lead_type = leadType
  safeTrack('contact_submit', payload)
}

export function trackBankeromCta(location) {
  safeTrack('bankerom_cta', { location })
}

export function trackScorecardStart() {
  safeTrack('scorecard_start')
}

export function trackScorecardComplete({ score, stage, suggestedKey }) {
  safeTrack('scorecard_complete', {
    score: String(score),
    stage,
    suggested_key: suggestedKey,
  })
}

export function trackScorecardContact({ score, stage, suggestedKey }) {
  safeTrack('scorecard_contact', {
    score: String(score),
    stage,
    suggested_key: suggestedKey,
  })
}

export function trackScorecardDownload() {
  safeTrack('scorecard_download')
}

export function trackBookStart(pkg = 'fit') {
  safeTrack('book_start', { pkg })
}

export function trackCaseView(caseKey) {
  safeTrack('case_view', { case_key: caseKey })
}

export function trackWorkOutbound({ title, href, location }) {
  safeTrack('work_outbound', {
    title: title.slice(0, 120),
    href: href.slice(0, 200),
    location,
  })
}

export function trackBankeromResource({ resource, location }) {
  safeTrack('bankerom_resource', { resource, location })
}

export function trackOutboundLink({ label, href, kind = 'link' }) {
  safeTrack('outbound_link', {
    label: label.slice(0, 80),
    href: href.slice(0, 200),
    kind,
  })
}
