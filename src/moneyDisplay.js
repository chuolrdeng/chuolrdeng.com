import { HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW } from './siteFlags'

const SCOPED_LABEL = 'Scoped per engagement'

/** Public-facing price line (Bankerom ladder, tables, scorecard). */
export function publicPrice(shown) {
  if (!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW) return shown
  if (!shown || shown === 'Scoped per project') return shown || SCOPED_LABEL
  return SCOPED_LABEL
}

/** Retainer / table cells that are only a dollar amount. */
export function publicMoneyCell(amount) {
  if (!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW) return amount
  return 'Contact us'
}