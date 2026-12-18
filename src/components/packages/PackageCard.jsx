import { Link } from 'react-router-dom'
import { Clock, Star } from 'lucide-react'
import ImageWithFallback from '../common/ImageWithFallback.jsx'
import PriceDisplay from '../common/PriceDisplay.jsx'
import Badge from '../common/Badge.jsx'
import RatingStars from '../common/RatingStars.jsx'
import { getCategoryLabel } from '../../data/travelCategories.js'
import { formatINR } from '../../utils/format.js'

export default function PackageCard({ pkg }) {
  const discountLabel = pkg.discountPercent > 0 ? `${pkg.discountPercent}% off` : null

  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <ImageWithFallback
          src={pkg.coverImage}
          alt={pkg.imageAlt || pkg.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {pkg.featured ? <Badge variant="primary">Featured</Badge> : null}
          {discountLabel ? (
            <Badge variant="gold" icon={<Star className="h-3 w-3 fill-current" aria-hidden="true" />}>
              {discountLabel}
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal">
          {getCategoryLabel(pkg.category)}
        </p>
        <h3 className="mt-1 text-lg font-bold text-ink">
          <Link to={`/packages/${pkg.slug}`} className="hover:text-primary">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-muted">{pkg.destinationName}</p>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {pkg.durationDays} days / {pkg.durationNights} nights
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {pkg.highlights.slice(0, 2).map((highlight) => (
            <li
              key={highlight}
              className="line-clamp-1 max-w-full rounded-full bg-background px-2.5 py-1 text-xs text-muted"
            >
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-3 mb-4 flex items-center justify-between gap-2">
          <RatingStars rating={pkg.rating} count={pkg.reviewCount} />
        </div>

        <div className="mt-auto border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted">
              {pkg.discountPercent > 0 ? <s className="mr-1">{formatINR(pkg.pricePerPerson)}</s> : null}
              From
            </p>
            <PriceDisplay
              amount={Math.round(pkg.pricePerPerson * (1 - (pkg.discountPercent || 0) / 100))}
              suffix="/ person"
              className="text-lg"
            />
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <Link
              to={`/packages/${pkg.slug}`}
              className="w-full rounded-lg border border-primary px-3 py-2.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              View itinerary
            </Link>
            <Link
              to={`/booking/package/${pkg.slug}`}
              className="w-full rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            >
              Book now
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
