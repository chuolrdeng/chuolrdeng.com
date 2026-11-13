import { bankeromOffers } from './consultingData'

export const BANKEROM_LEAD_DRAFT_KEY = 'bankerom_lead_draft_v1'

/** Values must exist on contact form interest dropdown (`bankeromContactInterests`). */
export const bankeromPkgToContactInterest = {
  fit: 'AI Consultant',
  bot: 'AI Engineer',
  auto: 'AI Engineer',
  data: 'Data Engineer',
  app: 'Web development',
  team: 'Workshop or training',
  talk: 'Speaking',
  lang: 'AI Consultant',
  retain: 'AI Consultant',
}

export function contactInterestForPkg(pkgKey) {
  if (pkgKey && bankeromPkgToContactInterest[pkgKey]) {
    return bankeromPkgToContactInterest[pkgKey]
  }
  const offer = pkgKey ? bankeromOffers[pkgKey] : null
  return offer?.interest || 'Not sure yet'
}

export function saveBankeromLeadDraft(draft) {
  try {
    sessionStorage.setItem(
      BANKEROM_LEAD_DRAFT_KEY,
      JSON.stringify({ ...draft, savedAt: Date.now() }),
    )
    return true
  } catch {
    return false
  }
}

export function readBankeromLeadDraft() {
  try {
    const raw = sessionStorage.getItem(BANKEROM_LEAD_DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

export function clearBankeromLeadDraft() {
  try {
    sessionStorage.removeItem(BANKEROM_LEAD_DRAFT_KEY)
  } catch {
    /* ignore */
  }
}
