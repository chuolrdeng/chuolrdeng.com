# Analytics

This site uses **[Vercel Web Analytics](https://vercel.com/docs/analytics)** and **[Speed Insights](https://vercel.com/docs/speed-insights)** on production deploys, plus custom events via `@vercel/analytics` `track()`.

## Enable in Vercel

1. Open the project on [Vercel](https://vercel.com).
2. **Analytics** → Enable Web Analytics.
3. **Speed Insights** → Enable (optional but recommended).

No API keys in the repo — the React components read the deployment context.

## Custom event catalog

| Event | Properties | When |
|--------|------------|------|
| `site_transition` | `direction`: `portfolio_to_bankerom` \| `bankerom_to_portfolio` | Wipe navigation between portfolio and Bankerom |
| `document_open` | `doc`: `cv_pdf` \| `thesis_pdf`, `location` | User opens CV or thesis PDF |
| `contact_submit` | `form_source`, optional `interest`, `pkg`, `lead_type` | Formspree contact succeeds |
| `bankerom_cta` | `location` | Bankerom marketing CTAs (hero, subnav, packages, etc.) |
| `scorecard_start` | — | AI readiness quiz opened |
| `scorecard_complete` | `score`, `stage`, `suggested_key` | Quiz finished |
| `scorecard_contact` | `score`, `stage`, `suggested_key` | User sends scorecard to contact |
| `scorecard_download` | — | User downloads `.txt` result |
| `book_start` | `pkg` | Booking / contact flow from an offer |
| `case_view` | `case_key` | Case study panel opened |
| `work_outbound` | `title`, `href`, `location` | External project / PDF link from work cards |
| `bankerom_resource` | `resource`, `location` | Bankerom deck / PDF downloads |
| `outbound_link` | `label`, `href`, `kind` | Footer social & similar outbound links |

## Code

- Event helpers: `src/analytics.js`
- Components: `VercelObservability` in `src/App.jsx` (wraps `<Analytics route path>` + `<SpeedInsights route>` for React Router)
- **Local dev:** With `npm run dev`, Analytics runs in `development` mode and logs pageviews/events to the browser console (no dashboard data).
- Leads still land in **Formspree** with `form_source` (`portfolio` | `bankerom`) for attribution outside Vercel.

## Privacy

We do not use Google Analytics. Vercel Analytics is cookie-light and suited to a personal/consulting site. Contact messages are processed by Formspree under their terms.
