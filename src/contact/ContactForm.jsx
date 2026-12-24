import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { bankeromContactInterests } from '../bankeromData'
import {
  readBankeromLeadDraft,
  clearBankeromLeadDraft,
  contactInterestForPkg,
} from '../bankerom/leadDraft'
import { bankeromPackageLabel } from '../bankerom/bookContact'
import { trackContactSubmit } from '../analytics'

const DIRECT_EMAIL = 'chuolrdeng@berkeley.edu'
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xykdnbwv'
const SUBMITTED_SESSION_KEYS = {
  portfolio: 'contact_form_submitted_portfolio_v1',
  bankerom: 'contact_form_submitted_bankerom_v1',
}

function submittedSessionKey(formSource) {
  return formSource === 'bankerom' ? SUBMITTED_SESSION_KEYS.bankerom : SUBMITTED_SESSION_KEYS.portfolio
}

/**
 * Shared Formspree contact form — used on chuolrdeng.com (/contact) and Bankerom (/bankerom/contact).
 * @param {'portfolio' | 'bankerom'} formSource
 */
export function ContactForm({ formSource = 'portfolio' }) {
  const isBankeromChrome = formSource === 'bankerom'
  const fieldPrefix = isBankeromChrome ? 'bk-contact' : 'contact'
  const [searchParams] = useSearchParams()

  const [status, setStatus] = useState('idle')
  const [bankeromLead, setBankeromLead] = useState({ pkg: '', packageName: '', leadType: '' })
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', interest: '', message: '' })
  const [errors, setErrors] = useState({ name: '', email: '', subject: '', interest: '', message: '' })
  const [touched, setTouched] = useState({ name: false, email: false, subject: false, interest: false, message: false })
  const [errorMessage, setErrorMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const successKey = submittedSessionKey(formSource)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(successKey) === '1') setStatus('success')
    } catch { /* ignore */ }
  }, [successKey])

  useEffect(() => {
    const draft = readBankeromLeadDraft()
    const interestParam = searchParams.get('interest')
    const subjectParam = searchParams.get('subject')
    const pkgParam = searchParams.get('pkg')
    const nameParam = searchParams.get('name')
    const emailParam = searchParams.get('email')
    const fromBankerom =
      isBankeromChrome || searchParams.get('from') === 'bankerom'

    const pkg = pkgParam || draft?.pkg || ''
    const interestFromPkg = pkg ? contactInterestForPkg(pkg) : ''
    const interestRaw = draft?.interest || interestParam || interestFromPkg

    let interest = ''
    if (interestRaw) {
      const match = bankeromContactInterests.find(
        (opt) => opt.toLowerCase() === interestRaw.toLowerCase(),
      )
      interest = match || interestRaw
    }

    setBankeromLead({
      pkg,
      packageName: draft?.packageName || (pkg ? bankeromPackageLabel(pkg) : ''),
      leadType: draft?.type || (fromBankerom && pkg ? 'inquiry' : ''),
    })

    setFormData((prev) => {
      if (prev.name && prev.message.length >= 20) return prev
      let next = { ...prev }
      const name = draft?.name || nameParam
      const email = draft?.email || emailParam
      if (name && !prev.name) next = { ...next, name }
      if (email && !prev.email) next = { ...next, email }
      const subject = draft?.subject || subjectParam
      if (subject && !prev.subject) next = { ...next, subject }
      if (interest && !prev.interest) next = { ...next, interest }
      if (draft?.message && !prev.message) {
        next = { ...next, message: draft.message }
      } else if (pkg && !prev.message && fromBankerom) {
        next = {
          ...next,
          message: `Hi — I'm reaching out about ${bankeromPackageLabel(pkg)}.\n\n`,
        }
      }
      return next
    })
  }, [searchParams, isBankeromChrome])

  const validate = (field, value) => {
    const v = typeof value === 'string' ? value.trim() : ''
    if (field === 'name') { if (!v) return 'Name is required.'; if (v.length < 2) return 'Name must be at least 2 characters.' }
    if (field === 'email') { if (!v) return 'Email is required.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address.' }
    if (field === 'subject') { if (!v) return 'Subject is required.'; if (v.length < 3) return 'Subject must be at least 3 characters.' }
    if (field === 'message') { if (!v) return 'Message is required.'; if (v.length < 20) return 'Message must be at least 20 characters.' }
    return ''
  }

  const handleChange = (e) => { const { name, value } = e.target; setFormData((prev) => ({ ...prev, [name]: value })); if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) })) }
  const handleBlur = (e) => { const { name, value } = e.target; setTouched((prev) => ({ ...prev, [name]: true })); setErrors((prev) => ({ ...prev, [name]: validate(name, value) })) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (honeypot) return
    const nameErr = validate('name', formData.name)
    const emailErr = validate('email', formData.email)
    const subjectErr = validate('subject', formData.subject)
    const messageErr = validate('message', formData.message)
    if (nameErr || emailErr || subjectErr || messageErr) {
      setErrors({ name: nameErr, email: emailErr, subject: subjectErr, message: messageErr })
      setTouched({ name: true, email: true, subject: true, message: true })
      return
    }
    setStatus('sending'); setErrorMessage('')
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)
    try {
      const fd = new FormData()
      fd.append('name', formData.name)
      fd.append('email', formData.email)
      fd.append('subject', formData.subject)
      if (formData.interest) fd.append('interest', formData.interest)
      fd.append('message', formData.message)
      fd.append('form_source', formSource)
      if (isBankeromChrome || searchParams.get('from') === 'bankerom') {
        fd.append('from', 'bankerom')
      }
      if (bankeromLead.pkg) {
        fd.append('pkg', bankeromLead.pkg)
        fd.append('bankerom_package', bankeromLead.packageName || bankeromLead.pkg)
      }
      if (bankeromLead.leadType) fd.append('bankerom_lead_type', bankeromLead.leadType)
      const res = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' }, signal: controller.signal })
      clearTimeout(timeout)
      if (!res.ok) { setErrorMessage('The server rejected your message. Please try again, or email me directly at'); setStatus('error'); return }
      try { sessionStorage.setItem(successKey, '1') } catch { /* ignore */ }
      clearBankeromLeadDraft()
      setFormData({ name: '', email: '', subject: '', interest: '', message: '' })
      setErrors({ name: '', email: '', subject: '', interest: '', message: '' })
      setTouched({ name: false, email: false, subject: false, interest: false, message: false })
      setHoneypot('')
      trackContactSubmit({
        formSource,
        interest: formData.interest?.trim() || '',
        pkg: bankeromLead.pkg || '',
        leadType: bankeromLead.leadType || '',
      })
      setStatus('success')
    } catch (err) {
      clearTimeout(timeout)
      if (err.name === 'AbortError') setErrorMessage('Request timed out. Please check your connection and try again.')
      else setErrorMessage(isBankeromChrome ? 'Something went wrong. Please try again, or email us at' : 'Something went wrong. Please try again, or email me directly at')
      setStatus('error')
    }
  }

  const rowVariant = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }

  if (status === 'success') {
    return (
      <motion.div
        className={isBankeromChrome ? 'bk-contact-success' : 'form-success-card'}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.span className="success-icon" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}>✉</motion.span>
        <h2 className={isBankeromChrome ? 'bk-contact-success__title' : 'success-heading'}>
          {isBankeromChrome ? 'Message sent' : 'Thank you for contacting me.'}
        </h2>
        <p className={isBankeromChrome ? 'bk-contact-success__body' : 'success-body'}>
          {isBankeromChrome ? 'We will reply to your email as soon as we can.' : 'I\'ll reply to your email as soon as I can.'}
        </p>
      </motion.div>
    )
  }

  const rowClass = isBankeromChrome ? 'bk-contact-row' : 'form-row'
  const inputClass = (field) => {
    if (touched[field] && errors[field]) return 'field-invalid'
    if (touched[field] && !errors[field] && formData[field]) return 'field-valid'
    return ''
  }

  return (
    <motion.form
      className={`contact-form${isBankeromChrome ? ' bk-contact-form' : ''}`}
      onSubmit={handleSubmit}
      noValidate
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } }}
    >
      {bankeromLead.packageName ? (
        <p className={isBankeromChrome ? 'bk-contact-pkg' : 'contact-bankerom-pkg'}>
          Package: <strong>{bankeromLead.packageName}</strong>
          {bankeromLead.leadType === 'booking' ? ' (intro call requested)' : null}
        </p>
      ) : null}
      <AnimatePresence>
        {status === 'error' && (
          <motion.div className={isBankeromChrome ? 'bk-contact-error' : 'form-error-banner'} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
            <span>{errorMessage}{' '}<a href={`mailto:${DIRECT_EMAIL}`}>{DIRECT_EMAIL}</a></span>
            <button type="button" className="banner-dismiss" onClick={() => { setStatus('idle'); setErrorMessage('') }} aria-label="Dismiss error">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {['name', 'email', 'subject'].map((field) => (
        <AnimatePresence key={field}>
          <motion.div className={`${rowClass} ${touched[field] && !errors[field] && formData[field] ? 'has-valid' : ''}`} variants={rowVariant}>
            <label htmlFor={`${fieldPrefix}-${field}`}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input
              id={`${fieldPrefix}-${field}`}
              type={field === 'email' ? 'email' : 'text'}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={field === 'name' ? 'Your full name' : field === 'email' ? 'you@example.com' : "What's this about?"}
              required
              disabled={status === 'sending'}
              aria-describedby={`${fieldPrefix}-${field}-error`}
              className={inputClass(field)}
            />
            {touched[field] && errors[field] && (
              <motion.span id={`${fieldPrefix}-${field}-error`} className="field-error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>{errors[field]}</motion.span>
            )}
          </motion.div>
        </AnimatePresence>
      ))}

      <motion.div className={rowClass} variants={rowVariant}>
        <label htmlFor={`${fieldPrefix}-interest`}>
          {isBankeromChrome ? 'Interested in (optional)' : "I'm interested in (optional)"}
        </label>
        <select
          id={`${fieldPrefix}-interest`}
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          disabled={status === 'sending'}
          className={isBankeromChrome ? 'bk-contact-select' : 'contact-select'}
        >
          <option value="">Select a service area</option>
          {bankeromContactInterests.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </motion.div>

      <AnimatePresence>
        <motion.div className={`${rowClass} ${touched.message && !errors.message && formData.message ? 'has-valid' : ''}`} variants={rowVariant}>
          <label htmlFor={`${fieldPrefix}-message`}>Message</label>
          <textarea
            id={`${fieldPrefix}-message`}
            name="message"
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Your message..."
            rows={5}
            required
            disabled={status === 'sending'}
            aria-describedby={`${fieldPrefix}-message-error`}
            className={inputClass('message')}
          />
          <span className={`char-counter ${formData.message.length >= 20 ? 'counter-ok' : 'counter-warn'}`}>{formData.message.length} / 20 minimum characters</span>
          {touched.message && errors.message && (
            <motion.span id={`${fieldPrefix}-message-error`} className="field-error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>{errors.message}</motion.span>
          )}
        </motion.div>
      </AnimatePresence>

      <input type="text" name="_gotcha" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <motion.div className={isBankeromChrome ? 'bk-contact-actions' : 'form-actions'} variants={rowVariant}>
        <motion.button
          type="submit"
          className={isBankeromChrome ? 'btn bp' : 'contact-submit'}
          disabled={status === 'sending'}
          whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
          whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
        >
          {status === 'sending' ? (<>Sending<span className="sending-dots" aria-hidden="true" /></>) : 'Send message'}
        </motion.button>
      </motion.div>
    </motion.form>
  )
}
