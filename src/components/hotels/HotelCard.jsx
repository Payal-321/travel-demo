import { Link } from 'react-router-dom'
import { MapPin, Wifi, Snowflake, Waves, UtensilsCrossed, Car } from 'lucide-react'
import ImageWithFallback from '../common/ImageWithFallback.jsx'
import PriceDisplay from '../common/PriceDisplay.jsx'
import Badge from '../common/Badge.jsx'
import RatingStars from '../common/RatingStars.jsx'

const amenityIcons = {
  wifi: Wifi,
  ac: Snowflake,
  pool: Waves,
  restaurant: UtensilsCrossed,
  airportTransfer: Car,
}

export default function HotelCard({ hotel }) {
  const fromPrice = Math.min(...hotel.rooms.map((room) => room.pricePerNight))
  const availabilityBadge = {
    available: { label: 'Available (demo)', variant: 'teal' },
    limited: { label: 'Limited rooms (demo)', variant: 'gold' },
    'sold-out': { label: 'Sold out (demo)', variant: 'neutral' },
  }[hotel.availability] ?? { label: hotel.availability, variant: 'neutral' }

  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <ImageWithFallback
          src={hotel.image}
          alt={hotel.imageAlt || hotel.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3">
          <Badge variant={availabilityBadge.variant}>{availabilityBadge.label}</Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-ink">
            <Link to={`/hotels/${hotel.slug}`} className="hover:text-primary">
              {hotel.name}
            </Link>
          </h3>
          <Badge variant="outline" className="capitalize">
            {hotel.type}
          </Badge>
        </div>

        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {hotel.location}
        </p>

        <div className="mt-2">
          <RatingStars rating={hotel.rating} count={hotel.reviewCount} />
        </div>

        <ul className="mt-3 mb-4 flex flex-wrap gap-2">
          {hotel.amenities.slice(0, 5).map((amenity) => {
            const Icon = amenityIcons[amenity]
            return (
              <li
                key={amenity}
                className="flex max-w-full items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs text-muted"
              >
                {Icon ? <Icon className="h-3 w-3 shrink-0 text-teal" aria-hidden="true" /> : null}
                <span className="truncate">
                  {amenity === 'breakfast' ? 'Breakfast' : amenity === 'familyRooms' ? 'Family rooms' : amenity === 'parking' ? 'Parking' : amenity === 'spa' ? 'Spa' : amenity === 'gym' ? 'Gym' : amenity === 'beachAccess' ? 'Beach access' : amenity}
                </span>
              </li>
            )
          })}
        </ul>

        <div className="mt-auto border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted">Per night from</p>
            <PriceDisplay amount={fromPrice} className="text-lg" />
            <p className="text-[11px] text-muted">+ taxes (demo GST shown at booking)</p>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <Link
              to={`/hotels/${hotel.slug}`}
              className="w-full rounded-lg border border-primary px-3 py-2.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              View details
            </Link>
            <Link
              to={`/booking/hotel/${hotel.slug}`}
              className="w-full rounded-lg bg-teal px-3 py-2.5 text-center text-sm font-semibold text-ink transition-colors hover:bg-teal/90"
            >
              Book stay
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
