import { useState } from 'react'
import { ChevronDown, Coffee, BedDouble, Bus } from 'lucide-react'

export default function ItineraryTimeline({ itinerary }) {
  const [openDays, setOpenDays] = useState(() => new Set([1]))

  const toggle = (day) => {
    setOpenDays((prev) => {
      const next = new Set(prev)
      if (next.has(day)) next.delete(day)
      else next.add(day)
      return next
    })
  }

  return (
    <ol className="relative space-y-4 border-l-2 border-aqua/60 pl-6 sm:pl-8">
      {itinerary.map((day) => {
        const open = openDays.has(day.day)
        return (
          <li key={day.day} className="relative">
            <span
              className="absolute -left-[1.95rem] flex h-9 w-9 items-center justify-center rounded-full border-2 border-aqua bg-surface text-xs font-bold text-primary sm:-left-[2.45rem]"
              aria-hidden="true"
            >
              {day.day}
            </span>
            <div className="rounded-xl border border-border bg-surface p-4 shadow-sm">
              <h4>
                <button
                  type="button"
                  onClick={() => toggle(day.day)}
                  aria-expanded={open}
                  aria-controls={`itinerary-day-${day.day}`}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <span>
                    <span className="text-xs font-bold uppercase tracking-wide text-teal">
                      Day {day.day}
                    </span>
                    <span className="mt-0.5 block font-bold text-ink">{day.title}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </h4>

              <div id={`itinerary-day-${day.day}`} hidden={!open} className="mt-3">
                <p className="text-sm leading-relaxed text-muted">{day.description}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
                  {day.travel ? (
                    <li className="flex items-center gap-1.5">
                      <Bus className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                      {day.travel}
                    </li>
                  ) : null}
                  {day.stay && day.stay !== '—' ? (
                    <li className="flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                      Stay: {day.stay}
                    </li>
                  ) : null}
                  {day.meals?.length ? (
                    <li className="flex items-center gap-1.5">
                      <Coffee className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                      Meals: {day.meals.join(', ')}
                    </li>
                  ) : null}
                </ul>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
