import { Link } from 'react-router-dom'
import { Quote } from 'lucide-react'
import RatingStars from '../common/RatingStars.jsx'
import Badge from '../common/Badge.jsx'
import { formatMonthYear } from '../../utils/format.js'

export default function ReviewCard({ review, showContext = true }) {
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold text-ink">{review.customerName}</p>
          <p className="text-xs text-muted">{review.city}</p>
        </div>
        <RatingStars rating={review.rating} />
      </div>

      <Quote className="mt-3 h-5 w-5 text-aqua" aria-hidden="true" />
      <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{review.text}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        {review.travelDate ? (
          <span className="text-xs text-muted">{formatMonthYear(review.travelDate)}</span>
        ) : null}
        {showContext ? (
          <>
            {review.destinationSlug ? (
              <Link
                to={`/destinations/${review.destinationSlug}`}
                className="rounded-full bg-aqua/20 px-2.5 py-1 text-xs font-semibold text-ink hover:bg-aqua/40"
              >
                {review.destinationSlug.replace(/-/g, ' ')}
              </Link>
            ) : null}
            {review.packageSlug ? (
              <Link
                to={`/packages/${review.packageSlug}`}
                className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/20"
              >
                Package review
              </Link>
            ) : null}
            {review.hotelSlug ? (
              <Link
                to={`/hotels/${review.hotelSlug}`}
                className="rounded-full bg-teal/15 px-2.5 py-1 text-xs font-semibold text-ink hover:bg-teal/30"
              >
                Hotel review
              </Link>
            ) : null}
          </>
        ) : null}
        {review.isDemoSeed ? (
          <Badge variant="outline" className="ml-auto">
            Demo review
          </Badge>
        ) : (
          <Badge variant="outline" className="ml-auto">
            Unverified
          </Badge>
        )}
      </div>
    </article>
  )
}
