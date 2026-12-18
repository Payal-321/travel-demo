import ImageWithFallback from '../common/ImageWithFallback.jsx'
import { formatINR } from '../../utils/format.js'

export default function BookingSummary({ booking }) {
  const { item, dates, travelers, price, promo } = booking

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex gap-4">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-border">
          <ImageWithFallback src={item.image} alt={item.name} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal">
            {item.type === 'package' ? 'Tour package' : 'Hotel stay'}
          </p>
          <h3 className="font-bold text-ink">{item.name}</h3>
          <p className="text-sm text-muted">{item.subtitle}</p>
        </div>
      </div>

      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        {dates.label ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">{item.type === 'package' ? 'Travel date' : 'Stay dates'}</dt>
            <dd className="text-right font-semibold text-ink">{dates.label}</dd>
          </div>
        ) : null}
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{item.type === 'package' ? 'Travellers' : 'Guests & rooms'}</dt>
          <dd className="text-right font-semibold text-ink">{travelers.label}</dd>
        </div>
        {item.roomName ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Room</dt>
            <dd className="text-right font-semibold text-ink">{item.roomName}</dd>
          </div>
        ) : null}
        {promo ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Promo</dt>
            <dd className="text-right font-semibold text-teal">
              {promo.code} (−{promo.discountPercent}%)
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-4 space-y-1.5 border-t border-border pt-4">
        {price.lines.map((line, index) => (
          <div key={`${line.label}-${index}`} className="flex justify-between gap-4 text-sm">
            <span className="text-muted">{line.label}</span>
            <span className={`font-semibold ${line.amount < 0 ? 'text-teal' : 'text-ink'}`}>
              {line.amount < 0 ? '−' : ''}
              {formatINR(Math.abs(line.amount))}
            </span>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-border pt-2">
          <span className="font-bold text-ink">Total (INR)</span>
          <span className="text-lg font-bold text-primary">{formatINR(price.total)}</span>
        </div>
      </div>
    </div>
  )
}
