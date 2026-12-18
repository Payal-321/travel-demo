import { useEffect, useId, useRef, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { formatDate, todayISO } from '../../utils/format.js'
import { inputClasses } from './FormField.jsx'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function isoOf(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function parseISO(iso) {
  return new Date(`${iso}T00:00:00`)
}

function isValidISO(iso) {
  if (!iso) return false
  const date = parseISO(iso)
  return !Number.isNaN(date.getTime()) && isoOf(date.getFullYear(), date.getMonth(), date.getDate()) === iso
}

function addDaysISO(iso, days) {
  const date = parseISO(iso)
  date.setDate(date.getDate() + days)
  return isoOf(date.getFullYear(), date.getMonth(), date.getDate())
}

function addMonthsISO(iso, months) {
  const date = parseISO(iso)
  const targetMonth = date.getMonth() + months
  const lastDay = new Date(date.getFullYear(), targetMonth + 1, 0).getDate()
  return isoOf(date.getFullYear(), targetMonth, Math.min(date.getDate(), lastDay))
}

function clampISO(iso, min, max) {
  let next = iso
  if (min && next < min) next = min
  if (max && next > max) next = max
  return next
}

/**
 * Custom calendar date picker (single date).
 * value/onChange use 'YYYY-MM-DD' strings (same as native inputs elsewhere).
 */
export default function CalendarDatePicker({
  id,
  label,
  ariaLabel,
  value,
  onChange,
  min,
  max,
  placeholder = 'Select date',
  disabled = false,
  error = false,
  className = '',
}) {
  const generatedId = useId()
  const pickerId = id ?? generatedId
  const dialogRef = `${pickerId}-dialog`

  const defaultFocused = clampISO(
    isValidISO(value) ? value : min && min > todayISO() ? min : todayISO(),
    min,
    max,
  )

  const [open, setOpen] = useState(false)
  const [focusedDate, setFocusedDate] = useState(defaultFocused)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)

  const selected = isValidISO(value) ? value : null

  const openMenu = () => {
    if (disabled) return
    setFocusedDate(clampISO(isValidISO(value) ? value : defaultFocused, min, max))
    setOpen(true)
  }

  const closeMenu = (returnFocus = false) => {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Roving focus: keep the focused day button focused as it changes (never scrolls the page).
  useEffect(() => {
    if (!open) return undefined
    const frame = requestAnimationFrame(() => {
      const day = rootRef.current?.querySelector(`[data-day="${focusedDate}"]`)
      if (day) day.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [open, focusedDate])

  const isDisabled = (iso) => Boolean((min && iso < min) || (max && iso > max))

  const focusDay = (iso) => {
    setFocusedDate(iso)
  }

  const handleGridKeyDown = (event) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        focusDay(addDaysISO(focusedDate, -1))
        break
      case 'ArrowRight':
        event.preventDefault()
        focusDay(addDaysISO(focusedDate, 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        focusDay(addDaysISO(focusedDate, -7))
        break
      case 'ArrowDown':
        event.preventDefault()
        focusDay(addDaysISO(focusedDate, 7))
        break
      case 'Home': {
        event.preventDefault()
        const date = parseISO(focusedDate)
        focusDay(addDaysISO(focusedDate, -date.getDay()))
        break
      }
      case 'End': {
        event.preventDefault()
        const date = parseISO(focusedDate)
        focusDay(addDaysISO(focusedDate, 6 - date.getDay()))
        break
      }
      case 'PageUp':
        event.preventDefault()
        focusDay(addMonthsISO(focusedDate, -1))
        break
      case 'PageDown':
        event.preventDefault()
        focusDay(addMonthsISO(focusedDate, 1))
        break
      case 'Escape':
        event.preventDefault()
        closeMenu(true)
        break
      case 'Tab':
        setOpen(false)
        break
      default:
        break
    }
  }

  const selectDay = (iso) => {
    if (isDisabled(iso)) return
    onChange(iso)
    closeMenu(true)
  }

  const focusDate = parseISO(focusedDate)
  const viewYear = focusDate.getFullYear()
  const viewMonth = focusDate.getMonth()
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const today = todayISO()

  const cells = []
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push(null)
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(isoOf(viewYear, viewMonth, day))
  }
  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {label ? (
        <label htmlFor={pickerId} className="text-sm font-semibold text-ink">
          {label}
        </label>
      ) : null}

      <button
        ref={triggerRef}
        id={pickerId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogRef : undefined}
        aria-label={label ? undefined : ariaLabel}
        disabled={disabled}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            openMenu()
          } else if (event.key === 'Escape' && open) {
            closeMenu()
          }
        }}
        className={`${inputClasses} mt-1.5 flex w-full cursor-pointer items-center justify-between gap-2 text-left ${
          error ? 'border-red-600' : ''
        } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
      >
        <span className={selected ? 'text-ink' : 'text-muted'}>
          {selected ? formatDate(selected) : placeholder}
        </span>
        <CalendarDays className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
      </button>

      {open ? (
        <div
          id={dialogRef}
          role="dialog"
          aria-modal="false"
          aria-label={label ?? ariaLabel ?? 'Choose a date'}
          tabIndex={-1}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              closeMenu(true)
            }
          }}
          className="absolute left-0 right-0 top-full z-40 mt-1 w-72 max-w-full rounded-xl border border-border bg-surface p-3 shadow-card focus:outline-none sm:left-auto sm:right-0 sm:w-72"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => setFocusedDate((prev) => addMonthsISO(prev, -1))}
              className="rounded-lg p-1.5 text-muted hover:bg-background hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-sm font-bold text-ink" aria-live="polite">
              {MONTHS[viewMonth]} {viewYear}
            </p>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setFocusedDate((prev) => addMonthsISO(prev, 1))}
              className="rounded-lg p-1.5 text-muted hover:bg-background hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mt-2 grid grid-cols-7 gap-0.5"
            role="grid"
            onKeyDown={handleGridKeyDown}
          >
            {WEEKDAYS.map((weekday) => (
              <div
                key={weekday}
                role="columnheader"
                aria-label={weekday}
                className="py-1 text-center text-[11px] font-bold uppercase text-muted"
              >
                {weekday.slice(0, 2)}
              </div>
            ))}

            {cells.map((iso, index) => {
              if (!iso) {
                return <div key={`blank-${index}`} role="presentation" aria-hidden="true" />
              }
              const isToday = iso === today
              const isSelected = iso === selected
              const dayDisabled = isDisabled(iso)
              return (
                <button
                  key={iso}
                  type="button"
                  role="gridcell"
                  data-day={iso}
                  aria-selected={isSelected}
                  aria-disabled={dayDisabled || undefined}
                  aria-current={isToday ? 'date' : undefined}
                  tabIndex={iso === focusedDate ? 0 : -1}
                  onClick={() => selectDay(iso)}
                  className={`rounded-lg py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                    isSelected
                      ? 'bg-primary font-semibold text-white'
                      : dayDisabled
                        ? 'cursor-not-allowed text-muted/50'
                        : isToday
                          ? 'font-bold text-primary hover:bg-primary/10'
                          : 'text-ink hover:bg-primary/10'
                  }`}
                >
                  {Number(iso.slice(8, 10))}
                </button>
              )
            })}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
            <button
              type="button"
              onClick={() => {
                const todayClamped = clampISO(today, min, max)
                selectDay(todayClamped)
              }}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              Today
            </button>
            {selected ? (
              <button
                type="button"
                onClick={() => {
                  onChange('')
                  closeMenu(true)
                }}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-muted hover:bg-background hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
