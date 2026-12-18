import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  BedDouble,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  LogIn,
  LogOut,
  MapPin,
  Users,
} from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import Badge from '../components/common/Badge.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import RatingStars from '../components/common/RatingStars.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import DateRangePicker from '../components/common/DateRangePicker.jsx'
import CustomDropdown from '../components/common/CustomDropdown.jsx'
import ImageGallery from '../components/packages/ImageGallery.jsx'
import AmenityList from '../components/hotels/AmenityList.jsx'
import PriceBreakdown from '../components/booking/PriceBreakdown.jsx'
import ReviewCard from '../components/reviews/ReviewCard.jsx'
import { getHotelBySlug } from '../data/hotels.js'
import { getDestinationBySlug } from '../data/destinations.js'
import { seededReviews } from '../data/reviews.js'
import { calcHotelPrice } from '../utils/pricing.js'
import { addDaysISO, formatINR, todayISO } from '../utils/format.js'
import { validateDates } from '../utils/validators.js'

const availabilityMeta = {
  available: { label: 'Available (demo)', variant: 'teal' },
  limited: { label: 'Limited rooms (demo)', variant: 'gold' },
  'sold-out': { label: 'Sold out (demo)', variant: 'neutral' },
}

export default function HotelDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const hotel = getHotelBySlug(slug)

  usePageTitle(
    hotel ? hotel.name : 'Hotel not found',
    hotel ? `${hotel.name}, ${hotel.location} — rooms, amenities and demo nightly pricing.` : 'Hotel not found.',
  )

  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || '')
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || addDaysISO(todayISO(), 2))
  const [rooms, setRooms] = useState(searchParams.get('rooms') || '1')
  const [adults, setAdults] = useState(searchParams.get('adults') || '2')
  const [childrenCount, setChildrenCount] = useState(searchParams.get('children') || '0')
  const [selectedRoomId, setSelectedRoomId] = useState(hotel?.rooms?.[0]?.id ?? '')

  const selectedRoom = hotel?.rooms.find((room) => room.id === selectedRoomId) ?? hotel?.rooms[0]
  const dateError = checkIn ? validateDates(checkIn, checkOut) : checkOut ? 'Select a check-in date.' : ''

  const price = useMemo(() => {
    if (!hotel || !selectedRoom || dateError) return null
    return calcHotelPrice(selectedRoom, { checkIn, checkOut, rooms: Number(rooms) })
  }, [hotel, selectedRoom, checkIn, checkOut, rooms, dateError])

  if (!hotel) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Hotel not found"
          message={`We could not find a hotel matching “${slug}”.`}
          actionLabel="Browse all hotels"
          actionTo="/hotels"
        />
      </Container>
    )
  }

  const destination = getDestinationBySlug(hotel.destinationSlug)
  const reviews = seededReviews.filter((review) => review.hotelSlug === hotel.slug)
  const availability = availabilityMeta[hotel.availability] ?? availabilityMeta.available

  const goToBooking = (event) => {
    event.preventDefault()
    const params = new URLSearchParams({
      room: selectedRoom.id,
      checkIn,
      checkOut,
      rooms,
      adults,
      children: childrenCount,
    })
    navigate(`/booking/hotel/${hotel.slug}?${params.toString()}`)
  }

  return (
    <Container className="py-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/hotels" className="hover:text-primary">
              Hotels
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {destination ? (
            <>
              <li>
                <Link to={`/destinations/${destination.slug}`} className="hover:text-primary">
                  {destination.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
            </>
          ) : null}
          <li className="font-medium text-ink">{hotel.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <ImageGallery images={hotel.gallery} name={hotel.name} />

          <header>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={availability.variant}>{availability.label}</Badge>
              <Badge variant="outline" className="capitalize">
                {hotel.type}
              </Badge>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-ink">{hotel.name}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-muted">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {hotel.location}
            </p>
            <div className="mt-3">
              <RatingStars rating={hotel.rating} count={hotel.reviewCount} />
            </div>
            <p className="mt-4 leading-relaxed text-muted">{hotel.description}</p>
            <p className="mt-3 text-xs text-muted">
              Simulated availability — this demo does not check real hotel inventory.
            </p>
          </header>

          <section aria-labelledby="rooms-heading">
            <SectionHeading
              id="rooms-heading"
              title="Room options"
              subtitle="Select a room to see the price breakdown for your dates."
            />
            <form onSubmit={goToBooking}>
              <fieldset className="space-y-3">
                <legend className="sr-only">Choose a room</legend>
                {hotel.rooms.map((room) => {
                  const selected = room.id === selectedRoom.id
                  return (
                    <label
                      key={room.id}
                      className={`flex cursor-pointer flex-col gap-2 rounded-xl border-2 p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                        selected ? 'border-primary bg-primary/5' : 'border-border bg-surface hover:border-aqua'
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="room"
                          value={room.id}
                          checked={selected}
                          onChange={() => setSelectedRoomId(room.id)}
                          className="mt-1 h-4 w-4 border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                        />
                        <span>
                          <span className="flex items-center gap-2 font-bold text-ink">
                            <BedDouble className="h-4 w-4 text-teal" aria-hidden="true" />
                            {room.name}
                          </span>
                          <span className="mt-0.5 block text-sm text-muted">{room.description}</span>
                          <span className="mt-1 flex items-center gap-3 text-xs text-muted">
                            <span className="flex items-center gap-1">
                              <Users className="h-3.5 w-3.5" aria-hidden="true" />
                              Up to {room.maxAdults} adults
                              {room.maxChildren > 0 ? `, ${room.maxChildren} children` : ''}
                            </span>
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-lg font-bold text-ink">{formatINR(room.pricePerNight)}</span>
                        <span className="block text-xs text-muted">per night + taxes</span>
                      </span>
                    </label>
                  )
                })}
              </fieldset>
            </form>
          </section>

          <section className="grid gap-6 sm:grid-cols-2" aria-label="Property information">
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-bold text-ink">Amenities</h3>
              <div className="mt-3">
                <AmenityList amenities={hotel.amenities} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-bold text-ink">Check-in information</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <LogIn className="h-4 w-4 text-teal" aria-hidden="true" />
                  Check-in from {hotel.checkInFrom}
                </li>
                <li className="flex items-center gap-2">
                  <LogOut className="h-4 w-4 text-teal" aria-hidden="true" />
                  Check-out by {hotel.checkOutBy}
                </li>
                <li className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-teal" aria-hidden="true" />
                  Rooms sleep up to 4 guests depending on category
                </li>
                <li className="flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4 text-teal" aria-hidden="true" />
                  Photo ID required at check-in
                </li>
              </ul>
            </div>
          </section>

          <section aria-labelledby="cancellation-heading">
            <h2 id="cancellation-heading" className="text-xl font-bold text-ink">
              Cancellation policy (demo)
            </h2>
            <p className="mt-2 rounded-xl border border-border bg-surface p-4 text-sm text-muted">
              {hotel.cancellation}
            </p>
          </section>

          {reviews.length > 0 ? (
            <section aria-labelledby="hotel-reviews-heading">
              <SectionHeading
                id="hotel-reviews-heading"
                title="Guest reviews"
                subtitle="Seeded demo reviews — not verified testimonials."
              />
              <div className="grid gap-6 sm:grid-cols-2">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-1">
          <form onSubmit={goToBooking} className="sticky top-24 space-y-5 rounded-xl border border-border bg-surface p-6 shadow-card">
            <div>
              <p className="text-sm text-muted">Per night from</p>
              <span className="text-3xl font-bold text-ink">{formatINR(hotel.rooms[0].pricePerNight)}</span>
            </div>

            <div className="border-t border-border pt-4">
              <DateRangePicker
                idPrefix="hotel-detail"
                checkIn={checkIn}
                checkOut={checkOut}
                min={todayISO()}
                onCheckInChange={setCheckIn}
                onCheckOutChange={setCheckOut}
                error={dateError || undefined}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-border pt-4">
              <CustomDropdown
                id="hd-rooms"
                label="Rooms"
                size="sm"
                value={rooms}
                options={[1, 2, 3, 4].map((n) => ({ value: String(n), label: String(n) }))}
                onChange={setRooms}
              />
              <CustomDropdown
                id="hd-adults"
                label="Adults"
                size="sm"
                value={adults}
                options={[1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), label: String(n) }))}
                onChange={setAdults}
              />
              <CustomDropdown
                id="hd-children"
                label="Children"
                size="sm"
                value={childrenCount}
                options={[0, 1, 2, 3].map((n) => ({ value: String(n), label: String(n) }))}
                onChange={setChildrenCount}
              />
            </div>

            <div className="border-t border-border pt-4">
              {price ? (
                <PriceBreakdown
                  lines={price.lines}
                  total={price.total}
                  totalLabel={`Total for ${price.nights} night${price.nights === 1 ? '' : 's'}`}
                  footnote="Demo estimate with simulated GST 12%. Taxes shown for demonstration."
                />
              ) : (
                <p className="text-sm text-muted">
                  <CalendarDays className="mr-1 inline h-4 w-4" aria-hidden="true" />
                  Select valid dates to see the total.
                </p>
              )}
            </div>

            <Button type="submit" size="lg" fullWidth disabled={Boolean(dateError)}>
              Book stay — demo checkout
            </Button>

            <p className="text-xs text-muted">
              Demo hotel booking — no real reservation or payment is made.
            </p>
          </form>
        </aside>
      </div>
    </Container>
  )
}
