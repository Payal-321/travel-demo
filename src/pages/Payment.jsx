import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AlertTriangle, CreditCard, Landmark, Loader2, Smartphone, Wallet } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import { useBooking } from '../context/BookingContext.jsx'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import FormField from '../components/common/FormField.jsx'
import CustomDropdown from '../components/common/CustomDropdown.jsx'
import PriceBreakdown from '../components/booking/PriceBreakdown.jsx'
import { formatINR } from '../utils/format.js'

const tabs = [
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'card', label: 'Debit / Credit Card', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', icon: Landmark },
  { id: 'wallet', label: 'Wallets', icon: Wallet },
]

const demoBanks = ['HDFC Bank (demo)', 'ICICI Bank (demo)', 'State Bank of India (demo)', 'Axis Bank (demo)']
const demoWallets = ['Paytm (demo)', 'PhonePe (demo)', 'Amazon Pay (demo)']

export default function Payment() {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const { getBooking, markPaid } = useBooking()

  usePageTitle('Demo Payment', 'Simulated payment page — no real money will be charged.')

  const booking = getBooking(bookingId)
  const [method, setMethod] = useState(booking?.paymentMethod || 'upi')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [upiId, setUpiId] = useState('demo.user@upi')
  const [card, setCard] = useState({ number: '4111 1111 1111 1111', name: 'DEMO USER', expiry: '12/30', cvv: '123' })
  const [bank, setBank] = useState(demoBanks[0])
  const [wallet, setWallet] = useState(demoWallets[0])

  if (!booking) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Demo booking not found"
          message="This demo booking reference does not exist or the session has expired (demo bookings are stored only in this browser tab for 24 hours)."
          actionLabel="Start a new booking"
          actionTo="/packages"
        />
      </Container>
    )
  }

  if (booking.status === 'paid-demo') {
    return (
      <Container className="py-16">
        <EmptyState
          title="Demo payment already completed"
          message={`Booking ${booking.id} has already been marked as paid (demo). View the confirmation page.`}
          actionLabel="View confirmation"
          actionTo={`/booking-confirmation/${booking.id}`}
        />
      </Container>
    )
  }

  const validateBeforePay = () => {
    if (method === 'upi') {
      if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim())) {
        setError('Enter a valid UPI ID (e.g. name@bank).')
        return false
      }
    }
    if (method === 'card') {
      const digits = card.number.replace(/\s/g, '')
      if (digits.length !== 16 || !/^\d+$/.test(digits)) {
        setError('Use the 16-digit test card number provided.')
        return false
      }
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) {
        setError('Expiry must be in MM/YY format.')
        return false
      }
      if (!/^\d{3,4}$/.test(card.cvv)) {
        setError('CVV must be 3 or 4 digits (use the test value).')
        return false
      }
    }
    setError('')
    return true
  }

  const confirmPayment = () => {
    if (!validateBeforePay()) return
    setProcessing(true)
    // Simulated payment — local state only, no gateway, no network call.
    window.setTimeout(() => {
      const label = {
        upi: `UPI (${upiId})`,
        card: `Card ending ${card.number.replace(/\s/g, '').slice(-4)}`,
        netbanking: bank,
        wallet,
      }[method]
      markPaid(booking.id, label)
      setProcessing(false)
      navigate(`/booking-confirmation/${booking.id}`)
    }, 900)
  }

  return (
    <Container className="py-10">
      <div
        role="alert"
        className="mb-8 flex items-start gap-3 rounded-xl border border-gold/60 bg-gold/15 p-4"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
        <div>
          <p className="font-bold text-ink">Demo Payment — No Real Money Will Be Charged</p>
          <p className="mt-0.5 text-sm text-muted">
            This page simulates a payment flow for demonstration. Do not enter real card or bank
            details; the test values shown are fictional and are not stored or transmitted.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h1 className="text-2xl font-bold text-ink">Pay {formatINR(booking.price.total)} (demo)</h1>
            <p className="mt-1 text-sm text-muted">
              Booking reference: <span className="font-semibold text-ink">{booking.id}</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Payment methods">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const active = method === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setMethod(tab.id)
                      setError('')
                    }}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                      active ? 'bg-primary text-white' : 'border border-border bg-surface text-ink hover:border-aqua'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 min-h-64">
              {method === 'upi' ? (
                <div className="space-y-4">
                  <FormField
                    id="upi-id"
                    label="UPI ID"
                    value={upiId}
                    onChange={(event) => setUpiId(event.target.value)}
                    hint="Sample demonstration VPA. Any valid-looking UPI ID works in this demo."
                  />
                  <p className="rounded-lg bg-background p-3 text-xs text-muted">
                    In a real flow you would approve the request in your UPI app. Here, confirming
                    simply marks the demo booking as paid.
                  </p>
                </div>
              ) : null}

              {method === 'card' ? (
                <div className="space-y-4">
                  <p className="rounded-lg border border-gold/40 bg-gold/10 p-3 text-xs text-ink">
                    Test-only card data is pre-filled (4111 1111 1111 1111). Do not enter a real card
                    number — nothing is transmitted or stored.
                  </p>
                  <FormField
                    id="card-number"
                    label="Card number (test)"
                    value={card.number}
                    onChange={(event) => setCard((prev) => ({ ...prev, number: event.target.value }))}
                    inputMode="numeric"
                  />
                  <FormField
                    id="card-name"
                    label="Name on card (test)"
                    value={card.name}
                    onChange={(event) => setCard((prev) => ({ ...prev, name: event.target.value }))}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      id="card-expiry"
                      label="Expiry (test)"
                      placeholder="MM/YY"
                      value={card.expiry}
                      onChange={(event) => setCard((prev) => ({ ...prev, expiry: event.target.value }))}
                    />
                    <FormField
                      id="card-cvv"
                      label="CVV (test)"
                      type="password"
                      value={card.cvv}
                      onChange={(event) =>
                        setCard((prev) => ({ ...prev, cvv: event.target.value.replace(/\D/g, '').slice(0, 4) }))
                      }
                    />
                  </div>
                </div>
              ) : null}

              {method === 'netbanking' ? (
              <CustomDropdown
                id="bank-select"
                label="Choose your bank (demo list)"
                value={bank}
                options={demoBanks.map((b) => ({ value: b, label: b }))}
                onChange={setBank}
              />
              ) : null}

              {method === 'wallet' ? (
                <fieldset className="space-y-2">
                  <legend className="text-sm font-semibold text-ink">Choose a wallet (demo)</legend>
                  {demoWallets.map((w) => (
                    <label key={w} className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface p-3 text-sm text-ink">
                      <input
                        type="radio"
                        name="wallet"
                        value={w}
                        checked={wallet === w}
                        onChange={() => setWallet(w)}
                        className="h-4 w-4 border-border text-primary"
                      />
                      {w}
                    </label>
                  ))}
                </fieldset>
              ) : null}
            </div>

            {error ? (
              <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                ⚠ {error}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="outline"
                onClick={() => navigate(`/booking/${booking.type}/${booking.itemId}`)}
                disabled={processing}
              >
                Back to booking
              </Button>
              <Button size="lg" onClick={confirmPayment} disabled={processing}>
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Processing demo payment…
                  </>
                ) : (
                  `Pay ${formatINR(booking.price.total)} — demo only`
                )}
              </Button>
            </div>

            <p className="mt-4 text-xs text-muted">
              No payment gateway (Razorpay, PayU, Cashfree, Stripe etc.) is integrated. The result
              is simulated locally in your browser.
            </p>
          </div>
        </div>

        <aside>
          <div className="sticky top-24 space-y-4 rounded-xl border border-border bg-surface p-5">
            <h2 className="font-bold text-ink">Booking summary</h2>
            <p className="text-sm text-muted">{booking.item.name}</p>
            <p className="text-sm text-muted">{booking.dates.label}</p>
            <PriceBreakdown lines={booking.price.lines} total={booking.price.total} />
            <p className="text-xs text-muted">
              Need help? This is a demo — visit the{' '}
              <Link to="/contact" className="text-primary hover:underline">
                contact page
              </Link>{' '}
              (form also demo-only).
            </p>
          </div>
        </aside>
      </div>
    </Container>
  )
}
