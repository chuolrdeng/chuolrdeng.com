import { Link } from 'react-router-dom'
import { HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW } from '../siteFlags'
import {
  bankeromOffers,
  bankeromPricingPackageKeys,
  bankeromRetainerPlans,
} from './consultingData'
import { bankeromContactUrl } from './contactUrl'

export function PackagesPricingDetail({ contactFirst = true }) {
  const rows = bankeromPricingPackageKeys.map((k) => {
    const o = bankeromOffers[k]
    if (!o) return null
    return (
      <tr key={k}>
        <td>
          <b>{o.n}</b>
        </td>
        <td>{o.t}</td>
        {!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? <td>{o.p}</td> : null}
        <td>{(o.l || []).join(', ')}</td>
      </tr>
    )
  })

  return (
    <div className="bk-pricing-detail" id="packages-pricing">
      <h3 className="bk-pricing-detail__title">
        {HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? 'Package details' : 'Full pricing tables'}
      </h3>
      <p className="lede bk-pricing-detail__lede">
        {HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
          ? 'Scopes and timelines from the package ladder. Every project is scoped in writing before work begins.'
          : 'Starting figures from the package ladder. Every project is scoped in writing before you pay.'}
      </p>
      <div className="bk-table-scroll">
        <table className="inb">
          <thead>
            <tr>
              <th>Package</th>
              <th>Timeline</th>
              {!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? <th>Price</th> : null}
              <th>Included</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
      <h3 className="bk-pricing-detail__subtitle">Monthly support plans</h3>
      <p className="lede" style={{ margin: '0 0 12px' }}>
        {HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
          ? 'After launch, or instead of a one-off build. Choose a support tier below — scoped together before work begins.'
          : 'After launch, or instead of a one-off build. Ladder entry “Run and improve” starts at $1,500 per month; choose a tier below.'}
      </p>
      <div className="bk-table-scroll">
        <table className="inb">
          <thead>
            <tr>
              <th>Plan</th>
              {!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? <th>Per month</th> : null}
              <th>Included</th>
            </tr>
          </thead>
          <tbody>
            {bankeromRetainerPlans.map(([name, price, inc]) => (
              <tr key={name}>
                <td>
                  <b>{name}</b>
                </td>
                {!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? <td>{price}</td> : null}
                <td>{inc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW ? (
        <p className="lede" style={{ marginTop: '20px' }}>
          Not included: hosting, AI model usage, and app store fees, which are billed at cost.
        </p>
      ) : null}
      {contactFirst ? (
        <div className="row2">
          <Link to={bankeromContactUrl({ subject: 'Bankerom — packages and pricing' })} className="btn bp">
            Contact us to scope a package
          </Link>
        </div>
      ) : null}
    </div>
  )
}
