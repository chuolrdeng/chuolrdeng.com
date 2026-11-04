export function bankeromContactUrl({ interest, from = 'bankerom', subject } = {}) {
  const params = new URLSearchParams()
  if (interest) params.set('interest', interest)
  if (from) params.set('from', from)
  if (subject) params.set('subject', subject)
  const query = params.toString()
  return query ? `/contact?${query}` : '/contact'
}
