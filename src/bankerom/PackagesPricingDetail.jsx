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
        <td>{(o.l || []).join(', ')}</td>
      </tr>
    )
  })

  return (
    <div className="bk-pricing-detail" id="packages-pricing">
      <h3 className="bk-pricing-detail__title">Build details</h3>
      <p className="lede bk-pricing-detail__lede">
        Scopes and timelines for the work above. Every project is scoped in writing before work begins.
      </p>
      <div className="bk-table-scroll">
        <table className="inb">
          <thead>
            <tr>
              <th>Build</th>
              <th>Timeline</th>
              <th>Included</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
      <h3 className="bk-pricing-detail__subtitle">Monthly support plans</h3>
      <p className="lede" style={{ margin: '0 0 12px' }}>
        After launch, or instead of a one-off build. Choose a support tier together before work begins.
      </p>
      <div className="bk-table-scroll">
        <table className="inb">
          <thead>
            <tr>
              <th>Plan</th>
              <th>Included</th>
            </tr>
          </thead>
          <tbody>
            {bankeromRetainerPlans.map(([name, , inc]) => (
              <tr key={name}>
                <td>
                  <b>{name}</b>
                </td>
                <td>{inc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {contactFirst ? (
        <div className="row2">
          <Link to={bankeromContactUrl({ subject: 'Bankerom — scope a build' })} className="btn bp">
            Contact us to scope a build
          </Link>
        </div>
      ) : null}
    </div>
  )
}
