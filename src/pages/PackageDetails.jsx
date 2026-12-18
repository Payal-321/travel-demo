import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  BadgeCheck,
  Ban,
  CalendarDays,
  CheckCircle2,
  IndianRupee,
  Info,
  Tag,
  Utensils,
  XCircle,
} from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import Badge from '../components/common/Badge.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import RatingStars from '../components/common/RatingStars.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import TravelerSelector from '../components/common/TravelerSelector.jsx'
import CustomDropdown from '../components/common/CustomDropdown.jsx'
import ImageGallery from '../components/packages/ImageGallery.jsx'
import ItineraryTimeline from '../components/packages/ItineraryTimeline.jsx'
import PriceBreakdown from '../components/booking/PriceBreakdown.jsx'
import HotelCard from '../components/hotels/HotelCard.jsx'
import ReviewCard from '../components/reviews/ReviewCard.jsx'
import { getPackageBySlug } from '../data/packages.js'
import { getHotelsByDestination } from '../data/hotels.js'
import { seededReviews } from '../data/reviews.js'
import { findOfferByCode } from '../data/offers.js'
import { getCategoryLabel } from '../data/travelCategories.js'
import { calcPackagePrice } from '../utils/pricing.js'
import { formatDate, formatINR } from '../utils/format.js'

export default function PackageDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const pkg = getPackageBySlug(slug)

  usePageTitle(
    pkg ? pkg.name : 'Package not found',
    pkg ? `${pkg.name} — ${pkg.destinationName}, ${pkg.durationDays} days. Demo itinerary and pricing.` : 'Package not found.',
  )

  const [adults, setAdults] = useState(2)
  const [childrenCount, setChildrenCount] = useState(0)
  const [selectedDate, setSelectedDate] = useState(pkg?.availableDates?.[0] ?? '')
  const [promoInput, setPromoInput] = useState('')
  const [promo, setPromo] = useState(null)
  const [promoMessage, setPromoMessage] = useState('')

  const price = useMemo(
    () => (pkg ? calcPackagePrice(pkg, { adults, children: childrenCount, promoDiscountPercent: promo?.discountPercent ?? 0 }) : null),
    [pkg, adults, childrenCount, promo],
  )

  if (!pkg) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Package not found"
          message={`We could not find a package matching “${slug}”.`}
          actionLabel="Browse all packages"
          actionTo="/packages"
        />
      </Container>
    )
  }

  const hotels = getHotelsByDestination(pkg.destinationSlug).slice(0, 2)
  const reviews = seededReviews.filter(
    (review) => review.packageSlug === pkg.slug || review.destinationSlug === pkg.destinationSlug,
  )

  const applyPromo = (event) => {
    event.preventDefault()
    const offer = findOfferByCode(promoInput)
    if (offer && offer.discountPercent > 0) {
      setPromo(offer)
      setPromoMessage(`Code ${offer.code} applied — ${offer.discountPercent}% demo discount.`)
    } else if (offer) {
      setPromo(null)
      setPromoMessage('This demo offer is a flat discount and is not applied to percentage pricing.')
    } else {
      setPromo(null)
      setPromoMessage('Not a valid demo code. Try SAFAR10 or HONEYMOON15.')
    }
  }

  const goToBooking = () => {
    const params = new URLSearchParams()
    if (selectedDate) params.set('date', selectedDate)
    params.set('adults', String(adults))
    params.set('children', String(childrenCount))
    if (promo) params.set('promo', promo.code)
    navigate(`/booking/package/${pkg.slug}?${params.toString()}`)
  }

  return (
    <Container className="py-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/packages" className="hover:text-primary">
              Packages
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={`/destinations/${pkg.destinationSlug}`} className="hover:text-primary">
              {pkg.destinationSlug.replace(/-/g, ' ')}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-ink">{pkg.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <ImageGallery images={pkg.gallery} name={pkg.name} />

          <header>
            <div className="flex flex-wrap gap-2">
              {pkg.featured ? <Badge variant="primary">Featured</Badge> : null}
              {pkg.discountPercent > 0 ? <Badge variant="gold">{pkg.discountPercent}% off</Badge> : null}
              <Badge variant="teal">{getCategoryLabel(pkg.category)}</Badge>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-ink">{pkg.name}</h1>
            <p className="mt-1 text-muted">
              {pkg.destinationName} · {pkg.durationDays} days / {pkg.durationNights} nights · Best
              time: {pkg.bestTime}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <RatingStars rating={pkg.rating} count={pkg.reviewCount} />
              <span className="text-sm text-muted">
                Departures from {pkg.departureCities.join(', ')}
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-muted">{pkg.summary}</p>
          </header>

          <section aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className="text-xl font-bold text-ink">
              Package highlights
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {pkg.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm text-muted">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="itinerary-heading">
            <SectionHeading
              id="itinerary-heading"
              title="Day-by-day itinerary"
              subtitle="Expand each day to see activities, stay and meal inclusions."
            />
            <ItineraryTimeline itinerary={pkg.itinerary} />
          </section>

          <section aria-labelledby="stay-heading" className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 id="stay-heading" className="font-bold text-ink">
                Hotels & stays
              </h3>
              <p className="mt-2 text-sm text-muted">{pkg.staySummary}</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-bold text-ink">Transportation</h3>
              <p className="mt-2 text-sm text-muted">{pkg.transportSummary}</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="flex items-center gap-1.5 font-bold text-ink">
                <Utensils className="h-4 w-4 text-teal" aria-hidden="true" />
                Meals & activities
              </h3>
              <p className="mt-2 text-sm text-muted">{pkg.mealsSummary}</p>
            </div>
          </section>

          <section className="grid gap-6 sm:grid-cols-2" aria-label="Inclusions and exclusions">
            <div className="rounded-xl border border-teal/40 bg-teal/5 p-5">
              <h3 className="flex items-center gap-2 font-bold text-ink">
                <CheckCircle2 className="h-5 w-5 text-teal" aria-hidden="true" />
                Inclusions
              </h3>
              <ul className="mt-3 space-y-2">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-sand/50 bg-sand/10 p-5">
              <h3 className="flex items-center gap-2 font-bold text-ink">
                <XCircle className="h-5 w-5 text-sand" aria-hidden="true" />
                Exclusions
              </h3>
              <ul className="mt-3 space-y-2">
                {pkg.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted">
                    <Ban className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
                    {item.trim()}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="info-heading">
            <h2 id="info-heading" className="flex items-center gap-2 text-xl font-bold text-ink">
              <Info className="h-5 w-5 text-primary" aria-hidden="true" />
              Important information
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
              {pkg.importantInfo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cancellation-heading">
            <h2 id="cancellation-heading" className="text-xl font-bold text-ink">
              Cancellation policy (demo)
            </h2>
            <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-surface">
              {pkg.cancellationPolicy.map((policy) => (
                <li key={policy.title} className="p-4">
                  <p className="font-semibold text-ink">{policy.title}</p>
                  <p className="mt-1 text-sm text-muted">{policy.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {hotels.length > 0 ? (
            <section aria-labelledby="hotels-heading">
              <SectionHeading id="hotels-heading" title="Recommended stays in this region" />
              <div className="grid gap-6 sm:grid-cols-2">
                {hotels.map((hotel) => (
                  <HotelCard key={hotel.slug} hotel={hotel} />
                ))}
              </div>
            </section>
          ) : null}

          {reviews.length > 0 ? (
            <section aria-labelledby="reviews-heading">
              <SectionHeading
                id="reviews-heading"
                title="Traveller reviews"
                subtitle="Seeded demo reviews — not verified testimonials."
              />
              <div className="grid gap-6 sm:grid-cols-2">
                {reviews.slice(0, 2).map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-5 rounded-xl border border-border bg-surface p-6 shadow-card">
            <div>
              <p className="text-sm text-muted">Starting from</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-ink">
                  {formatINR(Math.round(pkg.pricePerPerson * (1 - (pkg.discountPercent || 0) / 100)))}
                </span>
                <span className="text-sm text-muted">/ person</span>
              </div>
              {pkg.discountPercent > 0 ? (
                <p className="mt-1 text-sm text-muted">
                  <s>{formatINR(pkg.pricePerPerson)}</s>{' '}
                  <span className="font-semibold text-teal">{pkg.discountPercent}% off (demo offer)</span>
                </p>
              ) : null}
            </div>

            <div className="border-t border-border pt-4">
              <label htmlFor="pkg-date" className="flex items-center gap-2 text-sm font-semibold text-ink">
                <CalendarDays className="h-4 w-4 text-teal" aria-hidden="true" />
                Available travel date
              </label>
              <CustomDropdown
                id="pkg-date"
                aria-label="Available travel date"
                value={selectedDate}
                options={pkg.availableDates.map((date) => ({
                  value: date,
                  label: formatDate(date),
                }))}
                onChange={setSelectedDate}
              />
            </div>

            <div className="border-t border-border pt-4">
              <TravelerSelector
                adults={adults}
                childrenCount={childrenCount}
                onAdultsChange={setAdults}
                onChildrenChange={setChildrenCount}
              />
            </div>

            <form className="border-t border-border pt-4" onSubmit={applyPromo}>
              <label htmlFor="promo-code" className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Tag className="h-4 w-4 text-teal" aria-hidden="true" />
                Promo code (demo)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="promo-code"
                  type="text"
                  value={promoInput}
                  onChange={(event) => setPromoInput(event.target.value)}
                  placeholder="e.g. SAFAR10"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm uppercase text-ink placeholder:normal-case placeholder:text-muted focus:border-primary"
                />
                <Button type="submit" variant="secondary">
                  Apply
                </Button>
              </div>
              {promoMessage ? (
                <p className="mt-2 text-xs text-muted" role="status">
                  {promoMessage}
                </p>
              ) : null}
            </form>

            <div className="border-t border-border pt-4">
              <PriceBreakdown
                lines={price.lines}
                total={price.total}
                totalLabel="Estimated total"
                footnote="Demo estimate including simulated 5% GST. Final summary appears at checkout."
              />
            </div>

            <Button size="lg" fullWidth onClick={goToBooking}>
              Book now — demo checkout
            </Button>

            <p className="flex items-start gap-2 text-xs text-muted">
              <IndianRupee className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              This is a demo package. No real booking, payment or inventory check takes place.
            </p>
          </div>
        </aside>
      </div>
    </Container>
  )
}
