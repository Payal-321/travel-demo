import { Link, useParams } from 'react-router-dom'
import { BadgeCheck, Printer, AlertTriangle } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import { useBooking } from '../context/BookingContext.jsx'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import PriceBreakdown from '../components/booking/PriceBreakdown.jsx'
import { formatINR } from '../utils/format.js'
import brand from '../data/brands.js'

export default function BookingConfirmation() {
  const { bookingId } = useParams()
  const { getBooking } = useBooking()
  const booking = getBooking(bookingId)

  usePageTitle(
    booking ? `Booking ${booking.id}` : 'Booking confirmation',
    'Demo booking confirmation — this is not a real-world reservation.',
  )

  if (!booking) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Demo booking not found"
          message="We could not find this demo booking reference. Demo bookings live only in this browser (sessionStorage) for 24 hours."
          actionLabel="Plan a new trip"
          actionTo="/packages"
        />
      </Container>
    )
  }

  const paid = booking.status === 'paid-demo'

  return (
    <Container className="py-12">
      <div className="mx-auto max-w-3xl">
        <div className="no-print" role="alert">
          <div className="flex items-start gap-3 rounded-xl border border-gold/60 bg-gold/15 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
            <div>
              <p className="font-bold text-ink">This is a demo booking — not a real reservation</p>
              <p className="mt-0.5 text-sm text-muted">
                No hotel, tour operator or supplier has been notified, and no payment gateway was
                involved. Nothing here is a confirmed real-world booking.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/20">
              <BadgeCheck className="h-8 w-8 text-teal" aria-hidden="true" />
            </span>
            <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
              {paid ? 'Demo payment successful' : 'Demo booking created'}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {paid
                ? 'Your simulated payment was “processed” locally in this browser.'
                : 'Your demo payment is still pending — you can simulate it now.'}
            </p>
            <p className="mt-4 text-sm text-muted">Booking reference</p>
            <p className="text-2xl font-bold tracking-wide text-primary">{booking.id}</p>
          </div>

          <dl className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-muted">{booking.type === 'package' ? 'Package' : 'Hotel'}</dt>
              <dd className="font-semibold text-ink sm:text-right">
                {booking.item.name}
                <span className="block font-normal text-muted">{booking.item.subtitle}</span>
              </dd>
            </div>
            {booking.item.roomName ? (
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <dt className="text-muted">Room</dt>
                <dd className="font-semibold text-ink sm:text-right">{booking.item.roomName}</dd>
              </div>
            ) : null}
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-muted">{booking.type === 'package' ? 'Travel dates' : 'Stay dates'}</dt>
              <dd className="font-semibold text-ink sm:text-right">{booking.dates.label}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-muted">{booking.type === 'package' ? 'Travellers' : 'Guests'}</dt>
              <dd className="font-semibold text-ink sm:text-right">{booking.travelers.label}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-muted">Lead traveller</dt>
              <dd className="font-semibold text-ink sm:text-right">
                {booking.lead.name}
                <span className="block font-normal text-muted">
                  {booking.lead.email} · +91 {booking.lead.mobile}
                </span>
              </dd>
            </div>
            {booking.lead.requests ? (
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <dt className="text-muted">Special requests</dt>
                <dd className="max-w-sm text-ink sm:text-right">{booking.lead.requests}</dd>
              </div>
            ) : null}
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-muted">Payment status</dt>
              <dd className="sm:text-right">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                    paid ? 'bg-teal/20 text-ink' : 'bg-gold/25 text-ink'
                  }`}
                >
                  {paid ? 'Paid (demo simulation)' : 'Awaiting demo payment'}
                </span>
                {booking.paymentMethod ? (
                  <span className="mt-1 block text-xs text-muted">{booking.paymentMethod}</span>
                ) : null}
              </dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-border pt-6">
            <PriceBreakdown
              lines={booking.price.lines}
              total={booking.price.total}
              totalLabel="Booking amount (INR)"
            />
          </div>

          <div className="mt-8 rounded-xl border border-aqua/40 bg-aqua/10 p-4 text-sm text-muted">
            <p className="font-bold text-ink">Important travel information</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Carry the same photo ID used at booking for check-in / verification in real trips.
              </li>
              <li>Arrive 30 minutes early for transfers and activities.</li>
              <li>
                This confirmation is generated by a frontend demo — it holds no legal or commercial value.
              </li>
            </ul>
          </div>

          <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row">
            {!paid ? (
              <Button to={`/payment/${booking.id}`} size="lg">
                Complete demo payment
              </Button>
            ) : (
              <Button onClick={() => window.print()} size="lg">
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print confirmation
              </Button>
            )}
            <Button variant="outline" to="/">
              Back to home
            </Button>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            {brand.name} demo booking · generated {new Date(booking.createdAt).toLocaleString('en-IN')} ·{' '}
            not a real reservation
          </p>
        </div>
      </div>
    </Container>
  )
}
