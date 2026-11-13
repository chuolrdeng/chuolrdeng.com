import { bankeromOffers } from './consultingData'
import {
  contactInterestForPkg,
  saveBankeromLeadDraft,
} from './leadDraft'

/** Short contact URL — long body lives in sessionStorage draft when `storeDraft` is set. */
export function bankeromContactUrl({
  interest,
  from = 'bankerom',
  subject,
  pkg,
  name,
  email,
} = {}) {
  const params = new URLSearchParams()
  if (from) params.set('from', from)
  if (pkg) params.set('pkg', pkg)
  const mapped = pkg ? contactInterestForPkg(pkg) : interest
  if (mapped) params.set('interest', mapped)
  if (subject) params.set('subject', subject)
  if (name) params.set('name', name)
  if (email) params.set('email', email)
  const query = params.toString()
  return query ? `/bankerom/contact?${query}` : '/bankerom/contact'
}

export function bankeromBookUrl(offerKey, extra = {}) {
  const offer = bankeromOffers[offerKey]
  const name = offer?.n || offerKey

  if (extra.note || extra.score) {
    saveBankeromLeadDraft({
      type: 'inquiry',
      pkg: offerKey,
      packageName: name,
      subject: extra.subject || `Bankerom — Book a call: ${name}`,
      interest: contactInterestForPkg(offerKey),
      message: [extra.note, extra.score ? `Scorecard: ${extra.score}` : ''].filter(Boolean).join('\n\n'),
    })
  }

  return bankeromContactUrl({
    from: 'bankerom',
    pkg: offerKey,
    subject: extra.subject || `Bankerom — Book a call: ${name}`,
  })
}

export function bankeromScorecardContactUrl({ score, stage, suggestedKey, name, email }) {
  const offer = bankeromOffers[suggestedKey]
  const message = `Scorecard: ${score} (${stage}). Suggested start: ${offer?.n || suggestedKey}.`

  saveBankeromLeadDraft({
    type: 'scorecard',
    pkg: suggestedKey,
    packageName: offer?.n,
    name: name?.trim() || '',
    email: email?.trim() || '',
    subject: 'Bankerom — AI readiness scorecard follow-up',
    interest: contactInterestForPkg(suggestedKey),
    message,
    score,
    stage,
  })

  return bankeromContactUrl({
    from: 'bankerom',
    pkg: suggestedKey,
    subject: 'Bankerom — AI readiness scorecard follow-up',
    name: name?.trim(),
    email: email?.trim(),
  })
}

export function bankeromPackageLabel(pkgKey) {
  return bankeromOffers[pkgKey]?.n || pkgKey
}
