import { useMemo } from 'react'
import { Compass, Star, Tag } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import SectionWrapper from '../components/common/SectionWrapper.jsx'
import HeroSearch from '../components/home/HeroSearch.jsx'
import CategoryGrid from '../components/home/CategoryGrid.jsx'
import OfferBanner from '../components/home/OfferBanner.jsx'
import WhyBookWithUs from '../components/home/WhyBookWithUs.jsx'
import InspirationCards from '../components/home/InspirationCards.jsx'
import NewsletterForm from '../components/home/NewsletterForm.jsx'
import DestinationCard from '../components/destinations/DestinationCard.jsx'
import PackageCard from '../components/packages/PackageCard.jsx'
import HotelCard from '../components/hotels/HotelCard.jsx'
import ReviewCard from '../components/reviews/ReviewCard.jsx'
import { destinations } from '../data/destinations.js'
import { getFeaturedPackages, getBestSellingPackages } from '../data/packages.js'
import { getRecommendedHotels } from '../data/hotels.js'
import { seededReviews } from '../data/reviews.js'
import brand from '../data/brands.js'

export default function Home() {
  usePageTitle(
    'Home',
    'Curated Indian destinations, tour packages and hotels — a transparent travel booking demo with prices in ₹.',
  )

  const popularDestinations = useMemo(
    () => [...destinations].sort((a, b) => b.popularity - a.popularity).slice(0, 6),
    [],
  )
  const featuredPackages = useMemo(() => getFeaturedPackages(4), [])
  const bestSelling = useMemo(() => getBestSellingPackages(4), [])
  const recommendedHotels = useMemo(() => getRecommendedHotels(4), [])
  const testimonials = useMemo(
    () => seededReviews.filter((review) => review.rating === 5).slice(0, 4),
    [],
  )

  return (
    <>
      <HeroSearch />

      <SectionWrapper id="popular-destinations" aria-labelledby="popular-heading">
        <SectionHeading
          id="popular-heading"
          eyebrow="Popular now"
          title="Trending destinations in India"
          subtitle="Traveller favourites across the North, South, East, West and Northeast."
          action={
            <Button variant="outline" to="/destinations">
              View all destinations
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="featured-packages" tone="surface" aria-labelledby="featured-heading">
        <SectionHeading
          id="featured-heading"
          eyebrow="Handpicked itineraries"
          title="Featured tour packages"
          subtitle="Day-by-day plans with transparent per-person pricing in ₹."
          action={
            <Button variant="outline" to="/packages">
              Browse all packages
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="categories" aria-labelledby="categories-heading">
        <SectionHeading
          id="categories-heading"
          eyebrow="Travel your way"
          title="Browse by travel style"
          subtitle="Whether it’s a honeymoon, a family holiday or a high-altitude trek — start from the style that fits."
        />
        <CategoryGrid />
      </SectionWrapper>

      <SectionWrapper id="best-selling" tone="soft" aria-labelledby="best-selling-heading">
        <SectionHeading
          id="best-selling-heading"
          eyebrow="Loved by demo travellers"
          title="Best-selling packages"
          subtitle="Our most-reviewed itineraries, based on seeded demo data."
          action={
            <Button variant="outline" to="/packages">
              See every package
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSelling.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="hotels" aria-labelledby="hotels-heading">
        <SectionHeading
          id="hotels-heading"
          eyebrow="Where you’ll stay"
          title="Recommended hotels & stays"
          subtitle="Heritage palaces, beach resorts, houseboats and mountain lodges — all with room-wise demo pricing."
          action={
            <Button variant="outline" to="/hotels">
              Browse all hotels
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedHotels.map((hotel) => (
            <HotelCard key={hotel.slug} hotel={hotel} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="offers" tone="warm" aria-labelledby="offers-heading">
        <SectionHeading
          id="offers-heading"
          eyebrow="Limited period (demo)"
          title="Special offers"
          subtitle="Apply these demo promo codes during checkout to see discounts in the price breakdown."
          action={
            <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">
              <Tag className="h-4 w-4" aria-hidden="true" />
              Demo offers
            </span>
          }
        />
        <OfferBanner />
      </SectionWrapper>

      <SectionWrapper id="why-us" aria-labelledby="why-heading">
        <SectionHeading
          id="why-heading"
          eyebrow="Why Safar India"
          title="Why book with us"
          subtitle="A demo that takes honesty and planning quality as seriously as a real product would."
        />
        <WhyBookWithUs />
      </SectionWrapper>

      <SectionWrapper id="testimonials" tone="surface" aria-labelledby="testimonials-heading">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Traveller stories"
          title="What demo travellers say"
          subtitle="Fictional seeded reviews — clearly labelled, never presented as verified testimonials."
          action={
            <Button variant="outline" to="/reviews">
              <Star className="h-4 w-4" aria-hidden="true" />
              Read all reviews
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="inspiration" aria-labelledby="inspiration-heading">
        <SectionHeading
          id="inspiration-heading"
          eyebrow="Get inspired"
          title="Travel inspiration"
          subtitle="Stories and highlights from every corner of the country."
        />
        <InspirationCards />
      </SectionWrapper>

      <SectionWrapper id="newsletter" tone="neutral" aria-labelledby="newsletter-heading">
        <SectionHeading
          id="newsletter-heading"
          align="center"
          title="Travel inspiration in your inbox"
          subtitle="Sign up for demo newsletters — no email is actually sent from this site."
        />
        <NewsletterForm />
        <p className="mt-10 text-center text-xs text-muted">
          {brand.name} — a frontend demo project. Not a real travel company.
        </p>
        <div className="mt-6 flex justify-center">
          <Button to="/destinations" size="lg">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Start exploring
          </Button>
        </div>
      </SectionWrapper>
    </>
  )
}
