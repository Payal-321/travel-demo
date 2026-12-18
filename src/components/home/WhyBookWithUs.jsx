import { CalendarHeart, IndianRupee, MapPinned, ShieldCheck } from 'lucide-react'

const reasons = [
  {
    icon: IndianRupee,
    title: 'Transparent pricing',
    text: 'Every price is in ₹ with taxes and inclusions itemised before you “pay”. No surprise fees at checkout.',
  },
  {
    icon: MapPinned,
    title: 'Real Indian itineraries',
    text: 'Day-by-day plans for Jaipur to Meghalaya, drawn from genuine travel patterns across the country.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest demo, clearly labelled',
    text: 'Bookings, payments and reviews are simulated and labelled as such — this site never pretends to be real.',
  },
  {
    icon: CalendarHeart,
    title: 'Built for every travel style',
    text: 'Family holidays, honeymoons, treks, temple circuits and weekend escapes — each with purpose-built filters.',
  },
]

export default function WhyBookWithUs() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {reasons.map((reason) => {
        const Icon = reason.icon
        return (
          <article key={reason.title} className="rounded-xl border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-bold text-ink">{reason.title}</h3>
            <p className="mt-2 text-sm text-muted">{reason.text}</p>
          </article>
        )
      })}
    </div>
  )
}
