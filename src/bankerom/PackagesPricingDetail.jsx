import { Link } from 'react-router-dom'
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
        <td>{o.p}</td>
        <td>{(o.l || []).join(', ')}</td>
      </tr>
    )
  })

  return (
    <div className="bk-pricing-detail" id="packages-pricing">
      <h3 className="bk-pricing-detail__title">Full pricing tables</h3>
      <p className="lede bk-pricing-detail__lede">
        Starting figures from the package ladder. Every project is scoped in writing before you pay.
      </p>
      <div className="bk-table-scroll">
        <table className="inb">
          <thead>
            <tr>
              <th>Package</th>
              <th>Timeline</th>
              <th>Price</th>
              <th>Included</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
      <h3 className="bk-pricing-detail__subtitle">Monthly support plans</h3>
      <p className="lede" style={{ margin: '0 0 12px' }}>
        After launch, or instead of a one-off build. Ladder entry &ldquo;Run and improve&rdquo; starts at $1,500 per month;
        choose a tier below.
      </p>
      <div className="bk-table-scroll">
        <table className="inb">
          <thead>
            <tr>
              <th>Plan</th>
              <th>Per month</th>
              <th>Included</th>
            </tr>
          </thead>
          <tbody>
            {bankeromRetainerPlans.map(([name, price, inc]) => (
              <tr key={name}>
                <td>
                  <b>{name}</b>
                </td>
                <td>{price}</td>
                <td>{inc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="lede" style={{ marginTop: '20px' }}>
        Not included: hosting, AI model usage, and app store fees, which are billed at cost.
      </p>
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
