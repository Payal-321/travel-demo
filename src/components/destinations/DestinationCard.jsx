import { Link } from 'react-router-dom'
import { BadgeCheck, MapPin } from 'lucide-react'
import ImageWithFallback from '../common/ImageWithFallback.jsx'
import PriceDisplay from '../common/PriceDisplay.jsx'
import Badge from '../common/Badge.jsx'

export default function DestinationCard({ destination }) {
  const { slug, name, state, region, image, tagline, shortDescription, bestTime, startingPrice } =
    destination

  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={`${name}, ${state}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3">
          <Badge variant="neutral" icon={<MapPin className="h-3 w-3" aria-hidden="true" />}>
            {region}
          </Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">
          <Link to={`/destinations/${slug}`} className="hover:text-primary">
            {name}
          </Link>
        </h3>
        <p className="mt-0.5 text-xs font-medium text-teal">{tagline}</p>
        <p className="mt-1 text-xs text-muted">{state}</p>
        <p className="mt-2 line-clamp-3 text-sm text-muted">{shortDescription}</p>

        <div className="mt-3 mb-4 flex items-start gap-1.5 text-xs text-muted">
          <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
          <span>
            <span className="font-semibold text-ink">Best time:</span> {bestTime}
          </span>
        </div>

        <div className="mt-auto border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted">Starting from</p>
            <PriceDisplay amount={startingPrice} suffix="/ person" className="text-lg" />
          </div>
          <Link
            to={`/destinations/${slug}`}
            className="mt-3 w-full inline-flex items-center justify-center rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-primary/90"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  )
}
