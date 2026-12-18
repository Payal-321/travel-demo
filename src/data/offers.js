export const offers = [
  {
    id: 'offer-monsoon',
    code: 'MONSOON25',
    title: 'Monsoon Escape Sale',
    description: 'Get 25% off on selected hill station and coastal packages for travel during the monsoon window.',
    discountPercent: 25,
    label: 'Up to 25% off',
    terms: 'Demo offer code. Apply on the package page to see the discount in the price breakdown.',
  },
  {
    id: 'offer-honeymoon',
    code: 'HONEYMOON15',
    title: 'Honeymoon Special',
    description: 'An extra 15% off honeymoon packages, including a complimentary romantic dinner on select stays.',
    discountPercent: 15,
    label: '15% off honeymoons',
    terms: 'Demo offer code. Applicable on packages under the Honeymoon category.',
  },
  {
    id: 'offer-firstbook',
    code: 'SAFAR10',
    title: 'First Booking Treat',
    description: 'New to Safar India? Take 10% off your first demo booking on any package.',
    discountPercent: 10,
    label: '10% off first booking',
    terms: 'Demo offer code. Shown here to demonstrate how promo discounts appear in checkout.',
  },
  {
    id: 'offer-weekend',
    code: 'WEEKENDFLAT',
    title: 'Flat ₹2,000 Off Weekends',
    description: 'Flat ₹2,000 off on weekend getaway packages of 2 nights or more.',
    discountPercent: 0,
    flatDiscount: 2000,
    label: '₹2,000 off weekends',
    terms: 'Demo offer. Flat discounts are simulated in this frontend demo.',
  },
]

export function findOfferByCode(code) {
  const normalized = String(code || '').trim().toUpperCase()
  return offers.find((offer) => offer.code === normalized) || null
}

export default offers
