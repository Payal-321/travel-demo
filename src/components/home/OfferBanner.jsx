import { Tag } from 'lucide-react'
import { offers } from '../../data/offers.js'

export default function OfferBanner() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {offers.map((offer) => (
        <article key={offer.id} className="card border-gold/40 bg-gold/10 p-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            {offer.label}
          </span>
          <h3 className="mt-3 font-bold text-ink">{offer.title}</h3>
          <p className="mt-1 text-sm text-muted">{offer.description}</p>
          <p className="mt-3 text-sm">
            <span className="font-semibold text-ink">Code: </span>
            <code className="rounded border border-gold/50 bg-surface px-2 py-0.5 font-bold text-primary">
              {offer.code}
            </code>
          </p>
          <p className="mt-2 text-xs text-muted">{offer.terms}</p>
        </article>
      ))}
    </div>
  )
}
