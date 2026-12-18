import { Compass, Handshake, IndianRupee, Map, ShieldCheck } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import brand from '../data/brands.js'

const values = [
  {
    icon: IndianRupee,
    title: 'Transparent pricing',
    text: 'Every package and hotel shows per-person or per-night pricing in ₹ with taxes and fees itemised before you “pay”.',
  },
  {
    icon: Map,
    title: 'Curated Indian itineraries',
    text: 'Day-by-day plans drawn from real travel patterns across North, South, East, West and Northeast India.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest demo behaviour',
    text: 'Nothing on this site pretends to be real: bookings, payments, availability and reviews are all clearly simulated.',
  },
  {
    icon: Handshake,
    title: 'Planner-first experience',
    text: 'Filters for region, season, budget and travel style help you narrow choices without sign-ups or spam.',
  },
]

export default function About() {
  usePageTitle(
    'About Us',
    `Learn what ${brand.name} is — a frontend demo of an Indian travel booking platform, and what it deliberately does not do.`,
  )

  return (
    <Container className="py-12">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-teal">About {brand.name}</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
          A demo travel platform, built honestly
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          {brand.name} is a <strong className="text-ink">frontend demonstration project</strong>{' '}
          that shows how an Indian travel booking website could look and feel — destinations,
          itineraries, hotels, checkout and all. It is designed to help learners and evaluators see a
          complete, responsive React travel experience using realistic Indian travel content.
        </p>
      </div>

      <section className="mt-12" aria-labelledby="approach-heading">
        <SectionHeading
          id="approach-heading"
          title="Our approach to travel planning"
          subtitle="The principles the demo experience is modelled on."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <article key={value.title} className="rounded-xl border border-border bg-surface p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-aqua/20">
                  <Icon className="h-6 w-6 text-teal" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm text-muted">{value.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-gold/50 bg-gold/10 p-6 sm:p-8" aria-labelledby="limits-heading">
        <h2 id="limits-heading" className="flex items-center gap-2 text-xl font-bold text-ink">
          <ShieldCheck className="h-5 w-5 text-teal" aria-hidden="true" />
          What this demo does <em>not</em> do
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
          <li>It does not process real payments or integrate any payment gateway.</li>
          <li>It does not check live hotel or flight availability, and bookings are not reservations.</li>
          <li>It has no user accounts, servers or databases — demo bookings live in your browser tab.</li>
          <li>Reviews are seeded or locally submitted and are never verified.</li>
          <li>Contact and newsletter forms confirm inside the page only; no email is sent.</li>
          <li>
            It does not claim any company registration, awards, offices or partnerships — none exist
            for this demo.
          </li>
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Button to="/packages" size="lg">
          <Compass className="h-4 w-4" aria-hidden="true" />
          Explore demo packages
        </Button>
        <Button to="/contact" variant="outline" size="lg">
          Contact (demo form)
        </Button>
      </div>
    </Container>
  )
}
