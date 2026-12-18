import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AlertCircle, CalendarDays, CreditCard, Landmark, Smartphone, Wallet } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import { useBooking } from '../context/BookingContext.jsx'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import FormField, { inputClasses } from '../components/common/FormField.jsx'
import CustomDropdown from '../components/common/CustomDropdown.jsx'
import DateRangePicker from '../components/common/DateRangePicker.jsx'
import TravelerSelector from '../components/common/TravelerSelector.jsx'
import BookingStepper from '../components/booking/BookingStepper.jsx'
import BookingSummary from '../components/booking/BookingSummary.jsx'
import { getPackageBySlug } from '../data/packages.js'
import { getHotelBySlug } from '../data/hotels.js'
import { findOfferByCode } from '../data/offers.js'
import { calcPackagePrice, calcHotelPrice } from '../utils/pricing.js'
import { validateDates, validateTravelerDetails } from '../utils/validators.js'
import { formatDate, formatDateRange, addDaysISO, todayISO } from '../utils/format.js'

const STEPS = ['Dates & travellers', 'Guest details', 'Review', 'Payment method']

const paymentOptions = [
  { id: 'upi', label: 'UPI', icon: Smartphone, hint: 'Pay by any UPI app (demo)' },
  { id: 'card', label: 'Debit / Credit Card', icon: CreditCard, hint: 'Test card details only' },
  { id: 'netbanking', label: 'Net Banking', icon: Landmark, hint: 'Demo bank list' },
  { id: 'wallet', label: 'Wallets', icon: Wallet, hint: 'Paytm, PhonePe, Amazon Pay (demo)' },
]

export default function Booking() {
  const { type, id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { draft, updateDraft, resetDraft, createBooking } = useBooking()

  usePageTitle('Demo Booking', 'Complete your demo booking — no real payment is taken on this page.')

  const pkg = type === 'package' ? getPackageBySlug(id) : null
  const hotel = type === 'hotel' ? getHotelBySlug(id) : null
  const item = pkg ?? hotel
  const validType = type === 'package' || type === 'hotel'

  const [step, setStep] = useState(1)
  const [lead, setLead] = useState({ name: '', email: '', mobile: '', requests: '' })
  const [leadErrors, setLeadErrors] = useState({})
  const [datesError, setDatesError] = useState('')
  const [reviewConfirmed, setReviewConfirmed] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('upi')

  // Initialise shared draft whenever the item (or its URL params) changes.
  useEffect(() => {
    if (!item) return
    if (draft && draft.type === type && draft.itemId === id) return

    if (pkg) {
      resetDraft()
      updateDraft({
        type: 'package',
        itemId: pkg.slug,
        travelDate: searchParams.get('date') || pkg.availableDates[0],
        adults: Number(searchParams.get('adults')) || 2,
        children: Number(searchParams.get('children')) || 0,
        promoCode: searchParams.get('promo') || '',
      })
    } else if (hotel) {
      resetDraft()
      const roomId = searchParams.get('room') || hotel.rooms[0].id
      updateDraft({
        type: 'hotel',
        itemId: hotel.slug,
        roomId,
        checkIn: searchParams.get('checkIn') || '',
        checkOut: searchParams.get('checkOut') || addDaysISO(todayISO(), 2),
        rooms: Number(searchParams.get('rooms')) || 1,
        adults: Number(searchParams.get('adults')) || 2,
        children: Number(searchParams.get('children')) || 0,
      })
    }
  }, [item, pkg, hotel, type, id, searchParams, draft, updateDraft, resetDraft])

  const activeDraft = draft && draft.type === type && draft.itemId === id ? draft : null

  const price = useMemo(() => {
    if (!item || !activeDraft) return null
    if (pkg) {
      const promo = findOfferByCode(activeDraft.promoCode)
      return calcPackagePrice(pkg, {
        adults: activeDraft.adults,
        children: activeDraft.children,
        promoDiscountPercent: promo?.discountPercent ?? 0,
      })
    }
    const room = hotel.rooms.find((r) => r.id === activeDraft.roomId) ?? hotel.rooms[0]
    if (validateDates(activeDraft.checkIn, activeDraft.checkOut)) return null
    return calcHotelPrice(room, {
      checkIn: activeDraft.checkIn,
      checkOut: activeDraft.checkOut,
      rooms: activeDraft.rooms,
    })
  }, [item, pkg, hotel, activeDraft])

  if (!validType || !item) {
    return (
      <Container className="py-16">
        <EmptyState
          title={validType ? 'Item not found' : 'Unknown booking type'}
          message="This booking link is invalid or the item no longer exists. Browse our packages or hotels to start a new demo booking."
          actionLabel="Browse packages"
          actionTo="/packages"
        />
      </Container>
    )
  }

  const summaryItem = pkg
    ? {
        type: 'package',
        name: pkg.name,
        subtitle: pkg.destinationName,
        image: pkg.coverImage,
      }
    : {
        type: 'hotel',
        name: hotel.name,
        subtitle: hotel.location,
        image: hotel.image,
        roomName: hotel.rooms.find((r) => r.id === activeDraft?.roomId)?.name,
      }

  const datesLabel = pkg
    ? formatDate(activeDraft?.travelDate)
    : formatDateRange(activeDraft?.checkIn, activeDraft?.checkOut)

  const travelersLabel = pkg
    ? `${activeDraft?.adults ?? 0} adult(s), ${activeDraft?.children ?? 0} child(ren)`
    : `${activeDraft?.rooms ?? 1} room(s), ${activeDraft?.adults ?? 0} adult(s), ${activeDraft?.children ?? 0} child(ren)`

  const bookingSummaryData = {
    item: summaryItem,
    dates: { label: datesLabel },
    travelers: { label: travelersLabel },
    price: price ?? { lines: [], total: 0 },
    promo: findOfferByCode(activeDraft?.promoCode),
  }

  const validateStep1 = () => {
    if (pkg) {
      if (!activeDraft?.travelDate) {
        setDatesError('Select a travel date to continue.')
        return false
      }
    } else {
      const error = validateDates(activeDraft?.checkIn, activeDraft?.checkOut)
      if (error) {
        setDatesError(error)
        return false
      }
    }
    setDatesError('')
    return true
  }

  const goNextFromStep1 = () => {
    if (validateStep1()) setStep(2)
  }

  const goNextFromStep2 = () => {
    const errors = validateTravelerDetails(lead)
    setLeadErrors(errors)
    if (Object.keys(errors).length === 0) setStep(3)
  }

  const goToPayment = () => {
    if (!price) return
    const promo = findOfferByCode(activeDraft.promoCode)
    const bookingId = createBooking({
      type: pkg ? 'package' : 'hotel',
      itemId: item.slug,
      item: summaryItem,
      dates: { label: datesLabel, raw: pkg ? { travelDate: activeDraft.travelDate } : { checkIn: activeDraft.checkIn, checkOut: activeDraft.checkOut } },
      travelers: { label: travelersLabel },
      lead,
      price,
      promo: promo ? { code: promo.code, discountPercent: promo.discountPercent } : null,
      paymentMethod,
    })
    navigate(`/payment/${bookingId}`)
  }

  return (
    <Container className="py-10">
      <BookingStepper steps={STEPS} currentStep={step} />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-surface p-6">
            {step === 1 ? (
              <section aria-labelledby="step1-heading">
                <h1 id="step1-heading" className="text-2xl font-bold text-ink">
                  {pkg ? 'Select travel dates & travellers' : 'Select stay dates & guests'}
                </h1>
                <p className="mt-1 text-sm text-muted">
                  {pkg ? pkg.name : hotel.name} — demo booking, no inventory is checked.
                </p>

                <div className="mt-6 space-y-6">
                  {pkg ? (
                    <CustomDropdown
                      id="booking-travel-date"
                      label="Travel date"
                      value={activeDraft?.travelDate ?? ''}
                      options={pkg.availableDates.map((date) => ({
                        value: date,
                        label: formatDate(date),
                      }))}
                      onChange={(value) => updateDraft({ travelDate: value })}
                    />
                  ) : (
                    <>
                      <DateRangePicker
                        idPrefix="booking-hotel"
                        checkIn={activeDraft?.checkIn ?? ''}
                        checkOut={activeDraft?.checkOut ?? ''}
                        min={todayISO()}
                        onCheckInChange={(value) => updateDraft({ checkIn: value })}
                        onCheckOutChange={(value) => updateDraft({ checkOut: value })}
                      />
                      <CustomDropdown
                        id="booking-room"
                        label="Room type"
                        value={activeDraft?.roomId ?? hotel.rooms[0].id}
                        options={hotel.rooms.map((room) => ({
                          value: room.id,
                          label: `${room.name} — ₹${new Intl.NumberFormat('en-IN').format(room.pricePerNight)}/night`,
                        }))}
                        onChange={(value) => updateDraft({ roomId: value })}
                      />
                      <div className="grid gap-3 sm:grid-cols-2">
                        <CustomDropdown
                          id="booking-rooms"
                          label="Rooms"
                          value={String(activeDraft?.rooms ?? 1)}
                          options={[1, 2, 3, 4].map((n) => ({
                            value: String(n),
                            label: String(n),
                          }))}
                          onChange={(value) => updateDraft({ rooms: Number(value) })}
                        />
                      </div>
                    </>
                  )}

                  <TravelerSelector
                    adults={activeDraft?.adults ?? 2}
                    childrenCount={activeDraft?.children ?? 0}
                    onAdultsChange={(value) => updateDraft({ adults: value })}
                    onChildrenChange={(value) => updateDraft({ children: value })}
                  />

                  {pkg ? (
                    <div>
                      <label htmlFor="booking-promo" className="text-sm font-semibold text-ink">
                        Promo code (optional, demo)
                      </label>
                      <input
                        id="booking-promo"
                        type="text"
                        value={activeDraft?.promoCode ?? ''}
                        onChange={(event) => updateDraft({ promoCode: event.target.value.toUpperCase() })}
                        placeholder="e.g. SAFAR10"
                        className={`${inputClasses} mt-1.5`}
                      />
                    </div>
                  ) : null}

                  {datesError ? (
                    <p role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {datesError}
                    </p>
                  ) : null}

                  <Button size="lg" onClick={goNextFromStep1}>
                    Continue to guest details
                  </Button>
                </div>
              </section>
            ) : null}

            {step === 2 ? (
              <section aria-labelledby="step2-heading">
                <h1 id="step2-heading" className="text-2xl font-bold text-ink">
                  Lead traveller details
                </h1>
                <p className="mt-1 text-sm text-muted">
                  Only demo information is collected — nothing is sent anywhere.
                </p>

                <form
                  className="mt-6 space-y-5"
                  onSubmit={(event) => {
                    event.preventDefault()
                    goNextFromStep2()
                  }}
                  noValidate
                >
                  <FormField
                    id="lead-name"
                    label="Lead traveller name"
                    required
                    autoComplete="name"
                    value={lead.name}
                    onChange={(event) => setLead((prev) => ({ ...prev, name: event.target.value }))}
                    error={leadErrors.name}
                    placeholder="e.g. Ananya Sharma"
                  />
                  <FormField
                    id="lead-email"
                    label="Email"
                    type="email"
                    required
                    autoComplete="email"
                    value={lead.email}
                    onChange={(event) => setLead((prev) => ({ ...prev, email: event.target.value }))}
                    error={leadErrors.email}
                    placeholder="you@example.com"
                    hint="Demo only — no confirmation email is actually sent."
                  />
                  <div>
                    <label htmlFor="lead-mobile" className="text-sm font-semibold text-ink">
                      Mobile number
                      <span aria-hidden="true" className="ml-0.5 text-primary">
                        *
                      </span>
                    </label>
                    <div className="mt-1.5 flex">
                      <span
                        aria-hidden="true"
                        className="flex items-center rounded-l-lg border border-r-0 border-border bg-background px-3 text-sm font-semibold text-ink"
                      >
                        +91
                      </span>
                      <input
                        id="lead-mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        value={lead.mobile}
                        onChange={(event) =>
                          setLead((prev) => ({ ...prev, mobile: event.target.value.replace(/\D/g, '').slice(0, 10) }))
                        }
                        placeholder="98765 43210"
                        aria-invalid={leadErrors.mobile ? true : undefined}
                        aria-describedby={leadErrors.mobile ? 'lead-mobile-error' : undefined}
                        className={`${inputClasses} rounded-l-none ${leadErrors.mobile ? 'border-red-600' : ''}`}
                      />
                    </div>
                    {leadErrors.mobile ? (
                      <p id="lead-mobile-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        ⚠ {leadErrors.mobile}
                      </p>
                    ) : null}
                  </div>
                  <FormField
                    id="lead-requests"
                    label="Special requests (optional)"
                    as="textarea"
                    rows={3}
                    value={lead.requests}
                    onChange={(event) => setLead((prev) => ({ ...prev, requests: event.target.value }))}
                    placeholder="e.g. honeymoon setup, vegetarian meals, early check-in…"
                  />

                  <div className="flex flex-wrap gap-3">
                    <Button type="button" variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button type="submit" size="lg">
                      Review booking
                    </Button>
                  </div>
                </form>
              </section>
            ) : null}

            {step === 3 ? (
              <section aria-labelledby="step3-heading">
                <h1 id="step3-heading" className="text-2xl font-bold text-ink">
                  Review your booking
                </h1>
                <p className="mt-1 text-sm text-muted">
                  Please check the details below before choosing a demo payment method.
                </p>

                <div className="mt-6 space-y-4">
                  <BookingSummary booking={bookingSummaryData} />

                  <div className="rounded-xl border border-border bg-background p-5 text-sm">
                    <h2 className="font-bold text-ink">Lead traveller</h2>
                    <dl className="mt-2 space-y-1">
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Name</dt>
                        <dd className="font-semibold text-ink">{lead.name}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Email</dt>
                        <dd className="font-semibold text-ink">{lead.email}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Mobile</dt>
                        <dd className="font-semibold text-ink">+91 {lead.mobile}</dd>
                      </div>
                      {lead.requests ? (
                        <div className="flex justify-between gap-4">
                          <dt className="text-muted">Requests</dt>
                          <dd className="max-w-xs text-right text-ink">{lead.requests}</dd>
                        </div>
                      ) : null}
                    </dl>
                    <Button variant="ghost" size="sm" className="mt-3" onClick={() => setStep(2)}>
                      Edit guest details
                    </Button>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-aqua/40 bg-aqua/10 p-4 text-sm text-ink">
                    <input
                      type="checkbox"
                      checked={reviewConfirmed}
                      onChange={(event) => setReviewConfirmed(event.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                    />
                    I understand this is a <strong>demo booking</strong> — it is not a real
                    reservation, no money will be charged, and no supplier will be notified.
                  </label>

                  <div className="flex flex-wrap gap-3">
                    <Button type="button" variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button size="lg" disabled={!reviewConfirmed} onClick={() => setStep(4)}>
                      Continue to payment method
                    </Button>
                  </div>
                </div>
              </section>
            ) : null}

            {step === 4 ? (
              <section aria-labelledby="step4-heading">
                <h1 id="step4-heading" className="text-2xl font-bold text-ink">
                  Choose a demo payment method
                </h1>
                <p className="mt-1 text-sm text-muted">
                  You will confirm the (simulated) payment on the next screen.{' '}
                  <strong>No real money will be charged.</strong>
                </p>

                <fieldset className="mt-6 space-y-3">
                  <legend className="sr-only">Payment method</legend>
                  {paymentOptions.map((option) => {
                    const Icon = option.icon
                    const selected = paymentMethod === option.id
                    return (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 ${
                          selected ? 'border-primary bg-primary/5' : 'border-border bg-surface hover:border-aqua'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          value={option.id}
                          checked={selected}
                          onChange={() => setPaymentMethod(option.id)}
                          className="h-4 w-4 border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                        />
                        <Icon className="h-5 w-5 text-teal" aria-hidden="true" />
                        <span>
                          <span className="block font-bold text-ink">{option.label}</span>
                          <span className="block text-xs text-muted">{option.hint}</span>
                        </span>
                      </label>
                    )
                  })}
                </fieldset>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(3)}>
                    Back
                  </Button>
                  <Button size="lg" onClick={goToPayment}>
                    Continue to demo payment
                  </Button>
                </div>
              </section>
            ) : null}
          </div>
        </div>

        <aside>
          <div className="sticky top-24">
            <BookingSummary booking={bookingSummaryData} />
            <p className="mt-3 text-xs text-muted">
              This is a simulated booking. View our{' '}
              <Link to="/about" className="text-primary hover:underline">
                about page
              </Link>{' '}
              to understand what this demo does and does not do.
            </p>
          </div>
        </aside>
      </div>
    </Container>
  )
}
