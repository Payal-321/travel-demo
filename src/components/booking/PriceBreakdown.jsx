import { formatINR } from '../../utils/format.js'

export default function PriceBreakdown({ lines, total, totalLabel = 'Total payable', footnote }) {
  return (
    <div>
      <dl className="space-y-2">
        {lines.map((line, index) => (
          <div key={`${line.label}-${index}`} className="flex items-start justify-between gap-4 text-sm">
            <dt className="text-muted">{line.label}</dt>
            <dd className={`shrink-0 font-semibold ${line.amount < 0 ? 'text-teal' : 'text-ink'}`}>
              {line.amount < 0 ? '−' : ''}
              {formatINR(Math.abs(line.amount))}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4">
        <span className="font-bold text-ink">{totalLabel}</span>
        <span className="text-xl font-bold text-primary">{formatINR(total)}</span>
      </div>
      {footnote ? <p className="mt-2 text-xs text-muted">{footnote}</p> : null}
    </div>
  )
}
