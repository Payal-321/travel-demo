const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
})

export function formatINR(amount) {
  const value = Number(amount)
  if (Number.isNaN(value)) return '₹0'
  return `₹${inrFormatter.format(Math.round(value))}`
}

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatDate(iso) {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return dateFormatter.format(date)
}

export function formatDateRange(startIso, endIso) {
  if (!startIso || !endIso) return ''
  return `${formatDate(startIso)} – ${formatDate(endIso)}`
}

export function formatMonthYear(ym) {
  if (!ym) return ''
  const date = new Date(`${ym}-01T00:00:00`)
  if (Number.isNaN(date.getTime())) return ym
  return new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(date)
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function addDaysISO(iso, days) {
  const base = iso ? new Date(`${iso}T00:00:00`) : new Date()
  base.setDate(base.getDate() + days)
  return base.toISOString().slice(0, 10)
}

export function daysBetween(startIso, endIso) {
  if (!startIso || !endIso) return 0
  const start = new Date(`${startIso}T00:00:00`)
  const end = new Date(`${endIso}T00:00:00`)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0
  return Math.round((end - start) / (1000 * 60 * 60 * 24))
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural
}
