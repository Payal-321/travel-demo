export function validateRequired(value, label) {
  if (!value || String(value).trim() === '') return `${label} is required.`
  return ''
}

export function validateEmail(value) {
  const email = String(value || '').trim()
  if (!email) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return 'Enter a valid email address.'
  return ''
}

export function validateIndianMobile(value) {
  const digits = String(value || '').replace(/\D/g, '')
  if (!digits) return 'Mobile number is required.'
  if (digits.length !== 10) return 'Enter a valid 10-digit Indian mobile number.'
  if (!/^[6-9]/.test(digits)) return 'Indian mobile numbers start with 6, 7, 8 or 9.'
  return ''
}

export function validatePositiveInteger(value, label, { min = 1, max = 99 } = {}) {
  const num = Number(value)
  if (!Number.isInteger(num) || num < min) return `${label} must be at least ${min}.`
  if (num > max) return `${label} must be ${max} or fewer.`
  return ''
}

export function validateDates(checkIn, checkOut, { leadDays = 0 } = {}) {
  if (!checkIn) return 'Check-in date is required.'
  if (!checkOut) return 'Check-out date is required.'
  const start = new Date(`${checkIn}T00:00:00`)
  const end = new Date(`${checkOut}T00:00:00`)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 'Enter valid dates.'
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (start < today) return 'Date cannot be in the past.'
  if (leadDays > 0) {
    const minDate = new Date(today)
    minDate.setDate(minDate.getDate() + leadDays)
    if (start < minDate) return `Booking must start at least ${leadDays} day(s) from today.`
  }
  if (end <= start) return 'Check-out must be after check-in.'
  return ''
}

export function validateTravelerDetails({ name, email, mobile }) {
  const errors = {}
  const nameError = validateRequired(name, 'Lead traveler name')
  if (nameError) errors.name = nameError
  const emailError = validateEmail(email)
  if (emailError) errors.email = emailError
  const mobileError = validateIndianMobile(mobile)
  if (mobileError) errors.mobile = mobileError
  return errors
}
