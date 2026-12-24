import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { bankeromContactUrl, bankeromScorecardContactUrl } from './contactUrl'
import { contactInterestForPkg, saveBankeromLeadDraft } from './leadDraft'
import {
  bankeromCases,
  bankeromOffers,
  bankeromQuizAreas,
  bankeromQuizQuestions,
} from './consultingData'
import {
  downloadTextFile,
  scorecardText,
  suggestPackageFromAnswers,
} from './bookingUtils'
import {
  trackBookStart,
  trackCaseView,
  trackScorecardComplete,
  trackScorecardContact,
  trackScorecardDownload,
  trackScorecardStart,
} from '../analytics'

const PanelContext = createContext(null)

export function useBankeromPanels() {
  const ctx = useContext(PanelContext)
  if (!ctx) throw new Error('useBankeromPanels must be used within BankeromPanelProvider')
  return ctx
}

function PanelShell({ onClose, children, titleId }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      if (prev && typeof prev.focus === 'function') prev.focus()
    }
  }, [onClose])

  return (
    <div id="bk-panel" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="pbar">
        <b className="logo">Bankerom</b>
        <button type="button" className="exit" ref={closeRef} onClick={onClose}>
          Close
        </button>
      </div>
      <div className="pin">{children}</div>
    </div>
  )
}

function ProgressBar({ step, total = 4 }) {
  const pct = (step / total) * 100
  return (
    <div className="prog">
      <i style={{ width: `${pct}%` }} />
    </div>
  )
}

function CasePanelBody({ caseKey, onClose }) {
  const c = bankeromCases[caseKey]
  const titleId = useId()
  if (!c) return null

  return (
    <PanelShell onClose={onClose} titleId={titleId}>
      <div className="case">
        <h2 id={titleId}>{c.t}</h2>
        <p className="lede">{c.s}</p>
        {c.image ? (
          <div className="case-shot">
            <img src={c.image} alt="" />
          </div>
        ) : null}
        {c.href ? (
          <a className="case-live" href={c.href} target="_blank" rel="noopener noreferrer">
            Visit the live site →
          </a>
        ) : null}
        <dl>
          <dt>The problem</dt>
          <dd>{c.p}</dd>
          <dt>What we built</dt>
          <dd>{c.b}</dd>
          <dt>Where it stands</dt>
          <dd>{c.r}</dd>
          <dt>Tools</dt>
          <dd>{c.k}</dd>
        </dl>
        {c.m?.length ? (
          <div className="row2">
            {c.m.map((x) => (
              <span key={x} className="tag">
                {x}
              </span>
            ))}
          </div>
        ) : null}
        <div className="row2">
          <Link
            to={bankeromContactUrl({ pkg: c.offerKey, subject: `Bankerom — similar to ${c.t}` })}
            className="btn bp"
            onClick={onClose}
          >
            Contact us about a similar project
          </Link>
        </div>
      </div>
    </PanelShell>
  )
}

function QuizPanel({ onClose }) {
  const navigate = useNavigate()
  const titleId = useId()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const pick = (j) => {
    const next = [...answers]
    next[index] = j
    setAnswers(next)
    if (index + 1 >= bankeromQuizQuestions.length) {
      const { tot, stage, key } = suggestPackageFromAnswers(next)
      setResult({ answers: next, tot, stage, key })
      trackScorecardComplete({
        score: `${tot}/18`,
        stage,
        suggestedKey: key,
      })
    } else setIndex(index + 1)
  }

  useEffect(() => {
    trackScorecardStart()
  }, [])

  if (result) {
    const offer = bankeromOffers[result.key]
    const txt = scorecardText(result.answers, result.tot, result.stage, result.key)
    return (
      <PanelShell onClose={onClose} titleId={titleId}>
        <h2 id={titleId}>You are in the {result.stage} stage</h2>
        <p className="lede">Score: {result.tot} out of 18.</p>
        {bankeromQuizAreas.map((n, i) => (
          <div key={n}>
            <p style={{ margin: '10px 0 4px' }}>
              <b>{n}</b>
            </p>
            <div className="bar2">
              <i style={{ width: `${(result.answers[i] / 3) * 100}%` }} />
            </div>
          </div>
        ))}
        {result.answers[3] <= 1 ? (
          <p>
            <b>Note:</b> your privacy and consent answer suggests starting with a risk review, which the discovery
            sprint covers.
          </p>
        ) : null}
        <h3 style={{ fontSize: '26px', margin: '32px 0 6px' }}>Suggested start: {offer.n}</h3>
        <p className="lede" style={{ margin: '0 0 20px' }}>
          {offer.d} {offer.t}.
        </p>
        <div className="field">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            aria-label="Email"
          />
        </div>
        <div className="row2">
          <button
            type="button"
            className="btn bp"
            onClick={() => {
              trackScorecardContact({
                score: `${result.tot}/18`,
                stage: result.stage,
                suggestedKey: result.key,
              })
              const url = bankeromScorecardContactUrl({
                score: `${result.tot}/18`,
                stage: result.stage,
                suggestedKey: result.key,
                name,
                email,
              })
              onClose()
              navigate(url)
            }}
          >
            Send results and contact us
          </button>
          <button
            type="button"
            className="exit"
            onClick={() => {
              trackScorecardDownload()
              downloadTextFile('bankerom-ai-readiness.txt', txt)
            }}
          >
            Download my result
          </button>
        </div>
      </PanelShell>
    )
  }

  const q = bankeromQuizQuestions[index]
  return (
    <PanelShell onClose={onClose} titleId={titleId}>
      <h2 id={titleId}>AI readiness scorecard</h2>
      <p className="lede">
        Question {index + 1} of {bankeromQuizQuestions.length}. No right answers, just an honest picture.
      </p>
      <ProgressBar step={index} total={bankeromQuizQuestions.length} />
      <h3 style={{ fontSize: '26px', marginBottom: '12px' }}>{q[0]}</h3>
      {q.slice(1).map((label, j) => (
        <button key={label} type="button" className="opt" onClick={() => pick(j)}>
          {label}
        </button>
      ))}
      {index > 0 ? (
        <div className="row2">
          <button
            type="button"
            className="exit"
            onClick={() => {
              setAnswers((a) => a.slice(0, -1))
              setIndex(index - 1)
            }}
          >
            Back
          </button>
        </div>
      ) : null}
    </PanelShell>
  )
}

function ActivePanel({ panel, onClose }) {
  if (!panel) return null
  if (panel.type === 'case') return <CasePanelBody caseKey={panel.id} onClose={onClose} />
  if (panel.type === 'quiz') return <QuizPanel onClose={onClose} />
  return null
}

function BankeromPanelHost() {
  const { panel, close } = useBankeromPanels()
  return <ActivePanel panel={panel} onClose={close} />
}

export function BankeromPanelProvider({ children }) {
  const navigate = useNavigate()
  const [panel, setPanel] = useState(null)

  const close = useCallback(() => setPanel(null), [])

  const openBook = useCallback(
    (pkg = 'fit', prefill = {}) => {
      trackBookStart(pkg)
      const offer = bankeromOffers[pkg]
      const scoreLine = prefill.score ? `Scorecard: ${prefill.score}` : ''
      if (scoreLine || prefill.note || prefill.name) {
        saveBankeromLeadDraft({
          type: prefill.score ? 'scorecard' : 'inquiry',
          pkg,
          packageName: offer?.n,
          name: prefill.name?.trim() || '',
          email: prefill.email?.trim() || '',
          subject: `Bankerom — ${offer?.n || 'inquiry'}`,
          interest: contactInterestForPkg(pkg),
          message: [scoreLine, prefill.note?.trim()].filter(Boolean).join('\n\n'),
          score: prefill.score || '',
        })
      }
      navigate(
        bankeromContactUrl({
          from: 'bankerom',
          pkg,
          name: prefill.name?.trim(),
          email: prefill.email?.trim(),
          subject: `Bankerom — ${offer?.n || 'project inquiry'}`,
        }),
      )
    },
    [navigate],
  )

  const openQuiz = useCallback(() => setPanel({ type: 'quiz' }), [])
  const openCase = useCallback((id) => {
    trackCaseView(id)
    setPanel({ type: 'case', id })
  }, [])

  const value = { panel, openBook, openQuiz, openCase, close }

  return <PanelContext.Provider value={value}>{children}</PanelContext.Provider>
}

export { BankeromPanelHost }
