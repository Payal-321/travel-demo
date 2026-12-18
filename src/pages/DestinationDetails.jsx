import { Link, useParams } from 'react-router-dom'
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  IndianRupee,
  Lightbulb,
  MapPin,
  Tag,
  Utensils,
} from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import Badge from '../components/common/Badge.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ImageWithFallback from '../components/common/ImageWithFallback.jsx'
import PriceDisplay from '../components/common/PriceDisplay.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import DestinationCard from '../components/destinations/DestinationCard.jsx'
import PackageCard from '../components/packages/PackageCard.jsx'
import HotelCard from '../components/hotels/HotelCard.jsx'
import ReviewCard from '../components/reviews/ReviewCard.jsx'
import { getDestinationBySlug, getRelatedDestinations } from '../data/destinations.js'
import { getPackagesByDestination } from '../data/packages.js'
import { getHotelsByDestination } from '../data/hotels.js'
import { seededReviews } from '../data/reviews.js'
import { getCategoryLabel } from '../data/travelCategories.js'

export default function DestinationDetails() {
  const { slug } = useParams()
  const destination = getDestinationBySlug(slug)

  usePageTitle(
    destination ? destination.name : 'Destination not found',
    destination
      ? `${destination.name}, ${destination.state} — best time to visit, attractions, tour packages and hotels.`
      : 'This destination could not be found.',
  )

  if (!destination) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Destination not found"
          message={`We could not find a destination matching “${slug}”. It may have been moved.`}
          actionLabel="Browse all destinations"
          actionTo="/destinations"
        />
      </Container>
    )
  }

  const packages = getPackagesByDestination(destination.slug)
  const hotels = getHotelsByDestination(destination.slug)
  const reviews = seededReviews.filter((review) => review.destinationSlug === destination.slug)
  const related = getRelatedDestinations(destination, 3)

  return (
    <div>
      <section className="relative">
        <div className="relative h-72 w-full overflow-hidden sm:h-96 lg:h-[28rem]">
          <ImageWithFallback
            src={destination.image}
            alt={`${destination.name}, ${destination.state}`}
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" aria-hidden="true" />
          <Container className="absolute inset-x-0 bottom-0 pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="teal">{destination.region}</Badge>
              <Badge variant="neutral" icon={<Tag className="h-3 w-3" aria-hidden="true" />}>
                {destination.travelTypes.map(getCategoryLabel).join(' · ')}
              </Badge>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{destination.name}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-white/90">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {destination.state} · {destination.tagline}
            </p>
          </Container>
        </div>
      </section>

      <Container className="py-10">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="text-2xl font-bold text-ink">
                Overview
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{destination.description}</p>
            </section>

            <section aria-labelledby="best-time-heading" className="rounded-xl border border-aqua/40 bg-aqua/10 p-6">
              <h2 id="best-time-heading" className="flex items-center gap-2 text-xl font-bold text-ink">
                <CalendarDays className="h-5 w-5 text-teal" aria-hidden="true" />
                Best time to visit
              </h2>
              <p className="mt-2 text-muted">{destination.bestTime}</p>
            </section>

            <div className="grid gap-8 sm:grid-cols-2">
              <section aria-labelledby="attractions-heading">
                <h2 id="attractions-heading" className="text-xl font-bold text-ink">
                  Popular attractions
                </h2>
                <ul className="mt-3 space-y-2">
                  {destination.attractions.map((attraction) => (
                    <li key={attraction} className="flex items-start gap-2 text-sm text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      {attraction}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="todo-heading">
                <h2 id="todo-heading" className="text-xl font-bold text-ink">
                  Things to do
                </h2>
                <ul className="mt-3 space-y-2">
                  {destination.thingsToDo.map((activity) => (
                    <li key={activity} className="flex items-start gap-2 text-sm text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section aria-labelledby="tips-heading">
              <h2 id="tips-heading" className="flex items-center gap-2 text-xl font-bold text-ink">
                <Lightbulb className="h-5 w-5 text-gold" aria-hidden="true" />
                Travel tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
                {destination.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>

            {packages.length > 0 ? (
              <section aria-labelledby="packages-heading">
                <SectionHeading
                  id="packages-heading"
                  title={`Tour packages for ${destination.name}`}
                  action={
                    <Link to={`/packages?destination=${destination.slug}`} className="text-sm font-semibold text-primary hover:underline">
                      View all packages →
                    </Link>
                  }
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  {packages.slice(0, 2).map((pkg) => (
                    <PackageCard key={pkg.slug} pkg={pkg} />
                  ))}
                </div>
              </section>
            ) : null}

            {hotels.length > 0 ? (
              <section aria-labelledby="hotels-heading">
                <SectionHeading
                  id="hotels-heading"
                  title={`Recommended hotels in ${destination.name}`}
                  action={
                    <Link to={`/hotels?destination=${destination.slug}`} className="text-sm font-semibold text-primary hover:underline">
                      View all hotels →
                    </Link>
                  }
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  {hotels.slice(0, 2).map((hotel) => (
                    <HotelCard key={hotel.slug} hotel={hotel} />
                  ))}
                </div>
              </section>
            ) : null}

            {reviews.length > 0 ? (
              <section aria-labelledby="reviews-heading">
                <SectionHeading
                  id="reviews-heading"
                  title="What travellers say"
                  subtitle="Seeded demonstration reviews — not verified customer testimonials."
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
            <div className="sticky top-24 space-y-4 rounded-xl border border-border bg-surface p-6">
              <div>
                <p className="text-sm text-muted">Packages starting from</p>
                <PriceDisplay amount={destination.startingPrice} suffix="/ person" className="text-3xl" />
              </div>
              <dl className="space-y-3 border-t border-border pt-4 text-sm">
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Recommended duration</dt>
                    <dd className="text-muted">{destination.recommendedDuration}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Approximate budget</dt>
                    <dd className="text-muted">{destination.budgetRangeText}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Popular for</dt>
                    <dd className="text-muted">{destination.travelTypes.map(getCategoryLabel).join(', ')}</dd>
                  </div>
                </div>
              </dl>
              <div className="flex flex-col gap-3 border-t border-border pt-4">
                <Button to={`/packages?destination=${destination.slug}`} fullWidth>
                  Explore Packages
                </Button>
                <Button variant="outline" to={`/hotels?destination=${destination.slug}`} fullWidth>
                  Browse Hotels
                </Button>
              </div>
              <p className="text-xs text-muted">
                Demo website — availability and pricing are simulated for demonstration only.
              </p>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-16" aria-labelledby="related-heading">
            <SectionHeading
              id="related-heading"
              title="Related destinations"
              subtitle="Travellers interested in this destination also considered these."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <DestinationCard key={item.slug} destination={item} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  )
}
