import { daysBetween } from './format.js'

// All amounts in INR. Taxes are simulated demo figures, labelled clearly in the UI.

export const PACKAGE_GST_RATE = 0.05
export const HOTEL_GST_RATE = 0.12

export function calcPackagePrice(pkg, { adults = 1, children = 0, promoDiscountPercent = 0 } = {}) {
  const adultCount = Math.max(0, Number(adults) || 0)
  const childCount = Math.max(0, Number(children) || 0)
  const base = pkg.pricePerPerson * adultCount
  const childFactor = (pkg.childPricePercent ?? 70) / 100
  const childBase = pkg.pricePerPerson * childFactor * childCount
  const subtotal = base + childBase

  const offerDiscount =
    pkg.discountPercent > 0 ? Math.round((subtotal * pkg.discountPercent) / 100) : 0
  const promoDiscount =
    promoDiscountPercent > 0 ? Math.round(((subtotal - offerDiscount) * promoDiscountPercent) / 100) : 0
  const taxable = subtotal - offerDiscount - promoDiscount
  const taxes = Math.round(taxable * PACKAGE_GST_RATE)
  const total = taxable + taxes

  return {
    lines: [
      { label: `Base price × ${adultCount} adult${adultCount === 1 ? '' : 's'}`, amount: base },
      ...(childCount > 0
        ? [
            {
              label: `Child price (${pkg.childPricePercent ?? 70}% of base) × ${childCount}`,
              amount: Math.round(childBase),
            },
          ]
        : []),
      ...(offerDiscount > 0
        ? [{ label: `Package discount (${pkg.discountPercent}%)`, amount: -offerDiscount }]
        : []),
      ...(promoDiscount > 0
        ? [{ label: `Promo discount (${promoDiscountPercent}%)`, amount: -promoDiscount }]
        : []),
      { label: 'Taxes & fees (demo GST 5%)', amount: taxes },
    ],
    total,
    taxable,
    taxes,
  }
}

export function calcHotelPrice(room, { checkIn, checkOut, rooms = 1, adults = 1, children = 0 }) {
  const nights = Math.max(0, daysBetween(checkIn, checkOut))
  const roomCount = Math.max(1, Number(rooms) || 1)
  if (nights === 0) {
    return { lines: [], total: 0, nights: 0, roomSubtotal: 0, taxes: 0 }
  }
  const roomSubtotal = room.pricePerNight * nights * roomCount
  const taxes = Math.round(roomSubtotal * HOTEL_GST_RATE)
  return {
    lines: [
      { label: `${room.name} × ${nights} night${nights === 1 ? '' : 's'}`, amount: roomSubtotal },
      { label: `Taxes & fees (demo GST ${HOTEL_GST_RATE * 100}%)`, amount: taxes },
    ],
    total: roomSubtotal + taxes,
    nights,
    roomSubtotal,
    taxes,
  }
}
