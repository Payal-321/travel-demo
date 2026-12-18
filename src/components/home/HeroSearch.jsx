import { images } from '../../data/images.js'
import ImageWithFallback from '../common/ImageWithFallback.jsx'
import Container from '../common/Container.jsx'
import TravelSearchForm from './TravelSearchForm.jsx'

export default function HeroSearch() {
  return (
    <section aria-label="Plan your next Indian getaway" className="relative">
      <div className="absolute inset-0 overflow-hidden">
        <ImageWithFallback
          src={images.udaipur.url}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/65 to-ink/40" aria-hidden="true" />
      </div>

      <Container className="relative py-16 md:py-24">
        <p className="text-xs font-bold uppercase tracking-wider text-aqua">
          India, curated for every kind of traveller
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Find your next Indian getaway — from forts to backwaters
        </h1>
        <p className="mt-4 max-w-2xl text-white/85">
          Browse curated destinations, day-by-day itineraries and handpicked hotels across India.
          Transparent prices in ₹ — and a fully simulated booking flow, clearly labelled as a demo.
        </p>

        <div className="mt-8 max-w-4xl">
          <TravelSearchForm />
          <p className="mt-3 text-xs text-white/70">
            Demo search — results are filtered from static sample data, not live availability.
          </p>
        </div>
      </Container>
    </section>
  )
}
