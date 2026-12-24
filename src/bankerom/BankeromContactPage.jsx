import { Link, useSearchParams } from 'react-router-dom'
import { BankeromLayout } from './BankeromLayout'
import { ContactForm } from '../contact/ContactForm'
import { bankeromPackageLabel } from './bookContact'
import { bankeromMetaDescription } from './consultingData'

export function BankeromContactPage() {
  const [searchParams] = useSearchParams()
  const pkgParam = searchParams.get('pkg')
  const packageLabel = pkgParam ? bankeromPackageLabel(pkgParam) : ''

  return (
    <BankeromLayout
      pageTitle="Contact"
      metaDescription={`Contact Bankerom. ${bankeromMetaDescription}`}
    >
      <section className="bk-contact wrap">
        <h1 className="bk-contact__title">Send a message</h1>
        <p className="lede bk-contact__lede">
          {packageLabel
            ? `You're following up on ${packageLabel}. Add any context and send.`
            : 'Share the project, the timeline, and what success looks like.'}
        </p>
        <ContactForm formSource="bankerom" />
        <p className="bk-contact__aside">
          For CV, research, or other portfolio notes, use the{' '}
          <Link to="/contact">chuolrdeng.com contact page</Link>.
        </p>
      </section>
    </BankeromLayout>
  )
}
