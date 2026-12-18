import { useMemo, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import useQueryState from '../hooks/useQueryState.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import SortDropdown from '../components/common/SortDropdown.jsx'
import Drawer from '../components/common/Drawer.jsx'
import DateRangePicker from '../components/common/DateRangePicker.jsx'
import HotelCard from '../components/hotels/HotelCard.jsx'
import { FilterSelect, FilterCheckboxes } from '../components/destinations/DestinationFilters.jsx'
import CustomDropdown from '../components/common/CustomDropdown.jsx'
import { hotels, hotelTypes, amenityOptions, hotelRatingOptions } from '../data/hotels.js'
import { destinations } from '../data/destinations.js'
import { validateDates } from '../utils/validators.js'
import { todayISO } from '../utils/format.js'

const defaults = {
  q: '',
  destination: 'all',
  checkIn: '',
  checkOut: '',
  rooms: '1',
  adults: '2',
  maxPrice: '',
  rating: 'all',
  type: 'all',
  amenities: '',
  sort: 'popularity',
}

const sortOptions = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Rating' },
  { value: 'name', label: 'Name (A–Z)' },
]

const destinationOptions = [
  { value: 'all', label: 'All destinations' },
  ...destinations.map((d) => ({ value: d.slug, label: d.name })),
]

function fromPrice(hotel) {
  return Math.min(...hotel.rooms.map((room) => room.pricePerNight))
}

function filterHotels(state) {
  const query = state.q.trim().toLowerCase()
  const max = state.maxPrice === '' ? Infinity : Number(state.maxPrice)
  const minRating = state.rating === 'all' ? 0 : Number(state.rating)
  const selectedAmenities = state.amenities.split(',').filter(Boolean)

  const results = hotels.filter((hotel) => {
    if (query) {
      const haystack = [hotel.name, hotel.location, hotel.description].join(' ').toLowerCase()
      if (!haystack.includes(query)) return false
    }
    if (state.destination !== 'all' && hotel.destinationSlug !== state.destination) return false
    if (fromPrice(hotel) > max) return false
    if (hotel.rating < minRating) return false
    if (state.type !== 'all' && hotel.type !== state.type) return false
    if (selectedAmenities.length > 0 && !selectedAmenities.every((a) => hotel.amenities.includes(a))) {
      return false
    }
    return true
  })

  return results.sort((a, b) => {
    switch (state.sort) {
      case 'price-asc':
        return fromPrice(a) - fromPrice(b)
      case 'price-desc':
        return fromPrice(b) - fromPrice(a)
      case 'rating':
        return b.rating - a.rating
      case 'name':
        return a.name.localeCompare(b.name)
      case 'popularity':
      default:
        return b.popularity - a.popularity
    }
  })
}

function FilterFields({ state, setParam, toggleAmenity }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-ink">Travel dates & guests</p>
        <div className="mt-2">
          <DateRangePicker
            idPrefix="hotel-filter"
            checkIn={state.checkIn}
            checkOut={state.checkOut}
            min={todayISO()}
            onCheckInChange={(value) => setParam('checkIn', value, { replace: true })}
            onCheckOutChange={(value) => setParam('checkOut', value, { replace: true })}
          />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <CustomDropdown
            id="hotel-rooms"
            label="Rooms"
            size="sm"
            value={state.rooms}
            options={[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: String(n) }))}
            onChange={(value) => setParam('rooms', value, { replace: true })}
          />
          <CustomDropdown
            id="hotel-adults"
            label="Adults"
            size="sm"
            value={state.adults}
            options={[1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), label: String(n) }))}
            onChange={(value) => setParam('adults', value, { replace: true })}
          />
        </div>
      </div>

      <FilterSelect
        id="hotel-destination"
        label="Destination"
        value={state.destination}
        options={destinationOptions}
        onChange={(value) => setParam('destination', value)}
      />

      <div>
        <label htmlFor="hotel-max-price" className="text-sm font-semibold text-ink">
          Max price per night (₹)
        </label>
        <input
          id="hotel-max-price"
          type="number"
          min="0"
          step="500"
          placeholder="e.g. 8000"
          value={state.maxPrice}
          onChange={(event) => setParam('maxPrice', event.target.value)}
          className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary"
        />
      </div>

      <FilterSelect
        id="hotel-rating"
        label="Guest rating"
        value={state.rating}
        options={hotelRatingOptions}
        onChange={(value) => setParam('rating', value)}
      />

      <FilterSelect
        id="hotel-type"
        label="Property type"
        value={state.type}
        options={hotelTypes}
        onChange={(value) => setParam('type', value)}
      />

      <FilterCheckboxes
        legend="Amenities"
        values={state.amenities.split(',').filter(Boolean)}
        options={amenityOptions}
        onToggle={toggleAmenity}
      />
    </div>
  )
}

export default function Hotels() {
  usePageTitle(
    'Hotels in India',
    'Discover demo hotel listings across India — budget stays, boutique hotels, heritage properties and luxury resorts with transparent nightly pricing.',
  )
  const { state, setParam, reset } = useQueryState(defaults)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const results = useMemo(() => filterHotels(state), [state])

  const dateError = state.checkIn || state.checkOut ? validateDates(state.checkIn, state.checkOut) : ''

  const toggleAmenity = (value) => {
    const current = state.amenities.split(',').filter(Boolean)
    const next = current.includes(value) ? current.filter((a) => a !== value) : [...current, value]
    setParam('amenities', next.join(','))
  }

  const activeFilterCount = [
    state.q,
    state.destination !== 'all' ? state.destination : '',
    state.maxPrice,
    state.rating !== 'all' ? state.rating : '',
    state.type !== 'all' ? state.type : '',
    state.amenities,
  ].filter(Boolean).length

  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container className="py-10">
          <h1 className="text-3xl font-bold text-ink">Hotels</h1>
          <p className="mt-2 max-w-2xl text-muted">
            Find stays that fit your trip — all availability shown here is simulated demo data.
          </p>

          <form
            className="mt-6 grid gap-3 md:grid-cols-[1fr_auto_auto]"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              const formData = new FormData(event.currentTarget)
              setParam('q', String(formData.get('q') || '').trim())
            }}
          >
            <div>
              <label htmlFor="hotel-search" className="sr-only">
                Search hotels
              </label>
              <input
                id="hotel-search"
                name="q"
                type="search"
                defaultValue={state.q}
                placeholder="Search hotel name, area or city…"
                className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary"
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" className="w-full md:w-auto">
                Search
              </Button>
            </div>
          </form>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="hidden w-72 shrink-0 lg:block" aria-label="Filter hotels">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border border-border bg-surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-ink">Filters</h2>
                {activeFilterCount > 0 || state.checkIn || state.checkOut ? (
                  <button type="button" onClick={reset} className="text-sm font-medium text-primary hover:underline">
                    Clear all
                  </button>
                ) : null}
              </div>
              <FilterFields state={state} setParam={setParam} toggleAmenity={toggleAmenity} />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted" role="status">
                <span className="font-bold text-ink">{results.length}</span>{' '}
                {results.length === 1 ? 'hotel' : 'hotels'} found
              </p>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setDrawerOpen(true)}>
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Filters
                  {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </Button>
                <SortDropdown value={state.sort} onChange={(value) => setParam('sort', value)} options={sortOptions} />
              </div>
            </div>

            {dateError ? (
              <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                ⚠ {dateError}
              </p>
            ) : null}

            {state.checkIn && state.checkOut && !dateError ? (
              <p className="mb-4 rounded-lg border border-aqua/40 bg-aqua/10 px-4 py-3 text-sm text-ink">
                Dates selected: {state.checkIn} → {state.checkOut} · {state.rooms} room(s),{' '}
                {state.adults} adult(s) — carried into booking.
              </p>
            ) : null}

            {results.length === 0 ? (
              <EmptyState
                title="No hotels match your filters"
                message="Try a higher price cap, fewer amenities or a different destination."
                actionLabel="Clear all filters"
                onAction={reset}
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((hotel) => (
                  <HotelCard key={hotel.slug} hotel={hotel} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filters"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={reset}>
              Clear all
            </Button>
            <Button fullWidth onClick={() => setDrawerOpen(false)}>
              Show {results.length} results
            </Button>
          </div>
        }
      >
        <FilterFields state={state} setParam={setParam} toggleAmenity={toggleAmenity} />
      </Drawer>
    </>
  )
}
