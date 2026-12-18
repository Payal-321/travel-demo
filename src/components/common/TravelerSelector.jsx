import { Minus, Plus, Users } from 'lucide-react'

function Counter({ label, value, min, max, onChange, id }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-3 py-2">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-ink hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <output id={id} className="w-6 text-center text-sm font-bold text-ink" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-ink hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default function TravelerSelector({
  adults,
  childrenCount,
  onAdultsChange,
  onChildrenChange,
  maxAdults = 10,
  maxChildren = 6,
  minAdults = 1,
}) {
  const total = adults + childrenCount
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
        <Users className="h-4 w-4 text-teal" aria-hidden="true" />
        Travellers
        <span className="font-normal text-muted">({total} total)</span>
      </p>
      <div className="space-y-2">
        <Counter
          id="adults-count"
          label="Adults (12+ yrs)"
          value={adults}
          min={minAdults}
          max={maxAdults}
          onChange={onAdultsChange}
        />
        <Counter
          id="children-count"
          label="Children (2–11 yrs)"
          value={childrenCount}
          min={0}
          max={maxChildren}
          onChange={onChildrenChange}
        />
      </div>
    </div>
  )
}
