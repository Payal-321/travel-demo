import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const DRAFT_KEY = 'safar-booking-draft'
const BOOKINGS_KEY = 'safar-demo-bookings'
const TTL_MS = 24 * 60 * 60 * 1000

const BookingContext = createContext(null)

function readStorage(key) {
  try {
    const raw = window.sessionStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && parsed.savedAt && Date.now() - parsed.savedAt > TTL_MS) {
      window.sessionStorage.removeItem(key)
      return null
    }
    return parsed?.data ?? null
  } catch {
    return null
  }
}

function writeStorage(key, data) {
  try {
    if (data === null || data === undefined) {
      window.sessionStorage.removeItem(key)
      return
    }
    window.sessionStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data }))
  } catch {
    // Storage unavailable (private mode etc.) — demo still works in memory.
  }
}

function generateReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i += 1) code += chars[Math.floor(Math.random() * chars.length)]
  return `SI-DEMO-${code}`
}

export function BookingProvider({ children }) {
  const [draft, setDraft] = useState(() => readStorage(DRAFT_KEY))
  const [bookings, setBookings] = useState(() => readStorage(BOOKINGS_KEY) ?? {})

  useEffect(() => writeStorage(DRAFT_KEY, draft), [draft])
  useEffect(() => writeStorage(BOOKINGS_KEY, bookings), [bookings])

  const updateDraft = useCallback((patch) => {
    setDraft((prev) => ({ ...(prev ?? {}), ...patch }))
  }, [])

  const resetDraft = useCallback(() => setDraft(null), [])

  const createBooking = useCallback((data) => {
    const id = generateReference()
    const booking = {
      ...data,
      id,
      status: 'awaiting-demo-payment',
      createdAt: new Date().toISOString(),
    }
    setBookings((prev) => ({ ...prev, [id]: booking }))
    return id
  }, [])

  const markPaid = useCallback((id, paymentMethod) => {
    setBookings((prev) => {
      const existing = prev[id]
      if (!existing) return prev
      return {
        ...prev,
        [id]: {
          ...existing,
          status: 'paid-demo',
          paymentMethod,
          paidAt: new Date().toISOString(),
        },
      }
    })
  }, [])

  const getBooking = useCallback((id) => bookings[id] ?? null, [bookings])

  const value = useMemo(
    () => ({ draft, updateDraft, resetDraft, createBooking, markPaid, getBooking }),
    [draft, updateDraft, resetDraft, createBooking, markPaid, getBooking],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) throw new Error('useBooking must be used within BookingProvider')
  return context
}
