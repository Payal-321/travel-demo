import { Star } from 'lucide-react'

export default function RatingStars({ rating, count, className = '' }) {
  const rounded = Math.round(Number(rating) * 2) / 2
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rounded ? 'fill-gold text-gold' : 'fill-border text-border'
            }`}
          />
        ))}
      </span>
      <span className="text-sm font-semibold text-ink">
        {Number(rating).toFixed(1)}
        <span className="sr-only"> out of 5</span>
      </span>
      {count !== undefined && count !== null ? (
        <span className="text-xs text-muted">({count} reviews)</span>
      ) : null}
    </span>
  )
}
