import {
  Car,
  Dumbbell,
  Waves,
  PawPrint,
  ParkingCircle,
  Snowflake,
  Flower2,
  Trees,
  UtensilsCrossed,
  Wifi,
  Baby,
} from 'lucide-react'
import { amenityLabel } from '../../data/hotels.js'

const iconMap = {
  wifi: Wifi,
  ac: Snowflake,
  pool: Waves,
  spa: Flower2,
  restaurant: UtensilsCrossed,
  parking: ParkingCircle,
  breakfast: UtensilsCrossed,
  gym: Dumbbell,
  beachAccess: Trees,
  familyRooms: Baby,
  airportTransfer: Car,
  petFriendly: PawPrint,
}

export default function AmenityList({ amenities, className = '' }) {
  return (
    <ul className={`grid gap-2 sm:grid-cols-2 ${className}`}>
      {amenities.map((amenity) => {
        const Icon = iconMap[amenity] ?? Wifi
        return (
          <li key={amenity} className="flex items-center gap-2 text-sm text-muted">
            <Icon className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
            {amenityLabel(amenity)}
          </li>
        )
      })}
    </ul>
  )
}
