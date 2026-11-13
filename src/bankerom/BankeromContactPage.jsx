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
      metaDescription={`Contact Bankerom — AI and data consulting. ${bankeromMetaDescription}`}
    >
      <section className="bk-contact wrap">
        <h1 className="bk-contact__title">Send a message</h1>
        <p className="lede bk-contact__lede">
          {packageLabel
            ? `You're following up on ${packageLabel}. Add any context below and send — it comes straight to Chuol.`
            : 'Share your project, timeline, and what success looks like. Your message is delivered to Chuol Ruei Deng by email.'}
        </p>
        <ContactForm formSource="bankerom" />
        <p className="bk-contact__aside">
          For general portfolio inquiries (CV, research, speaking unrelated to consulting packages), use the{' '}
          <Link to="/contact">chuolrdeng.com contact page</Link>.
        </p>
      </section>
    </BankeromLayout>
  )
}
