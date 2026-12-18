import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { images } from '../../data/images.js'
import ImageWithFallback from '../common/ImageWithFallback.jsx'

const cards = [
  {
    title: 'Spiritual trails of Varanasi',
    text: 'Ganga aarti at Dashashwamedh Ghat, ancient lanes and sunrise boat rides on the holiest river in India.',
    destinationSlug: 'varanasi',
    image: images.varanasi,
  },
  {
    title: 'Living root bridges of Meghalaya',
    text: 'Trek through double-decker root bridges, waterfalls and clean villages in India’s wettest state.',
    destinationSlug: 'meghalaya',
    image: images.meghalaya,
  },
  {
    title: 'Island hopping in the Andamans',
    text: 'Radhanagar’s turquoise waters, snorkelling at Havelock and slow island time far from the mainland.',
    destinationSlug: 'andaman',
    image: images.andaman,
  },
]

export default function InspirationCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {cards.map((card) => (
        <Link
          key={card.title}
          to={`/destinations/${card.destinationSlug}`}
          className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
        >
          <div className="relative aspect-[16/9] overflow-hidden">
            <ImageWithFallback
              src={card.image.url}
              alt=""
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-5">
            <h3 className="font-bold text-ink group-hover:text-primary">{card.title}</h3>
            <p className="mt-2 text-sm text-muted">{card.text}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Read more <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
