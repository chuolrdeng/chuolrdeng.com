const SCOPED_LABEL = 'Scoped per engagement'

/**
 * Public-facing price line. Dollar amounts stay in source data.
 * Bankerom pages do not display prices.
 */
export function publicPrice(shown) {
  if (!shown || shown === 'Scoped per project') return shown || SCOPED_LABEL
  return SCOPED_LABEL
}

/** Retainer / table cells that are only a dollar amount. */
export function publicMoneyCell() {
  return 'Contact us'
}
