import { useMemo, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import useQueryState from '../hooks/useQueryState.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import Badge from '../components/common/Badge.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import SortDropdown from '../components/common/SortDropdown.jsx'
import Drawer from '../components/common/Drawer.jsx'
import DestinationCard from '../components/destinations/DestinationCard.jsx'
import DestinationFilterFields from '../components/destinations/DestinationFilters.jsx'
import { destinations, regions, budgetOptions, seasonOptions } from '../data/destinations.js'
import { travelTypeOptions } from '../data/travelCategories.js'

const defaults = {
  q: '',
  region: 'all',
  types: '',
  budget: 'all',
  season: 'all',
  sort: 'popularity',
}

const sortOptions = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name (A–Z)' },
]

function filterDestinations(state) {
  const query = state.q.trim().toLowerCase()
  const selectedTypes = state.types.split(',').filter(Boolean)

  let results = destinations.filter((destination) => {
    if (query) {
      const haystack = [
        destination.name,
        destination.state,
        destination.region,
        destination.tagline,
        destination.shortDescription,
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    if (state.region !== 'all' && destination.region !== state.region) return false
    if (state.budget !== 'all' && destination.budgetLevel !== state.budget) return false
    if (state.season !== 'all' && !destination.seasons.includes(state.season)) return false
    if (selectedTypes.length > 0 && !selectedTypes.some((t) => destination.travelTypes.includes(t))) {
      return false
    }
    return true
  })

  results = [...results].sort((a, b) => {
    switch (state.sort) {
      case 'price-asc':
        return a.startingPrice - b.startingPrice
      case 'price-desc':
        return b.startingPrice - a.startingPrice
      case 'name':
        return a.name.localeCompare(b.name)
      case 'popularity':
      default:
        return b.popularity - a.popularity
    }
  })

  return results
}

export default function Destinations() {
  usePageTitle(
    'Explore Destinations',
    'Browse 20 handpicked Indian destinations across North, South, East, West and Northeast India with filters for region, budget and season.',
  )
  const { state, setParam, reset } = useQueryState(defaults)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const results = useMemo(() => filterDestinations(state), [state])

  const toggleType = (value) => {
    const current = state.types ? state.types.split(',').filter(Boolean) : []
    const next = current.includes(value) ? current.filter((t) => t !== value) : [...current, value]
    setParam('types', next.join(','))
  }

  const activeFilterCount = [
    state.region !== 'all',
    state.budget !== 'all',
    state.season !== 'all',
    Boolean(state.types),
    Boolean(state.q),
  ].filter(Boolean).length

  const chips = [
    ...(state.q ? [{ key: 'q', label: `Search: “${state.q}”` }] : []),
    ...(state.region !== 'all'
      ? [{ key: 'region', label: regions.find((r) => r.value === state.region)?.label ?? state.region }]
      : []),
    ...state.types
      .split(',')
      .filter(Boolean)
      .map((type) => ({
        key: 'types',
        value: type,
        label: travelTypeOptions.find((t) => t.value === type)?.label ?? type,
      })),
    ...(state.budget !== 'all'
      ? [
          {
            key: 'budget',
            label: budgetOptions.find((b) => b.value === state.budget)?.label ?? state.budget,
          },
        ]
      : []),
    ...(state.season !== 'all'
      ? [
          {
            key: 'season',
            label: seasonOptions.find((s) => s.value === state.season)?.label ?? state.season,
          },
        ]
      : []),
  ]

  const removeChip = (chip) => {
    if (chip.key === 'types') {
      const current = state.types.split(',').filter(Boolean)
      setParam('types', current.filter((t) => t !== chip.value).join(','))
    } else {
      setParam(chip.key, defaults[chip.key])
    }
  }

  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container className="py-10">
          <h1 className="text-3xl font-bold text-ink">Explore Destinations</h1>
          <p className="mt-2 max-w-2xl text-muted">
            From Himalayan valleys to tropical islands — search and filter {destinations.length}{' '}
            Indian destinations to find your next trip.
          </p>

          <form
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault()
              const formData = new FormData(event.currentTarget)
              setParam('q', String(formData.get('q') || '').trim())
            }}
            role="search"
          >
            <div className="flex-1">
              <label htmlFor="destination-search" className="sr-only">
                Search destinations
              </label>
              <input
                id="destination-search"
                name="q"
                type="search"
                defaultValue={state.q}
                placeholder="Search by destination, state or theme…"
                className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary"
              />
            </div>
            <Button type="submit" className="sm:w-auto">
              Search
            </Button>
          </form>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="hidden w-64 shrink-0 lg:block" aria-label="Filter destinations">
            <div className="sticky top-24 rounded-xl border border-border bg-surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-ink">Filters</h2>
                {activeFilterCount > 0 ? (
                  <button
                    type="button"
                    onClick={reset}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Clear all
                  </button>
                ) : null}
              </div>
              <DestinationFilterFields state={state} setParam={setParam} toggleType={toggleType} />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted" role="status">
                <span className="font-bold text-ink">{results.length}</span>{' '}
                {results.length === 1 ? 'destination' : 'destinations'} found
                {activeFilterCount > 0 ? ` (${activeFilterCount} filter${activeFilterCount === 1 ? '' : 's'} active)` : ''}
              </p>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setDrawerOpen(true)}
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Filters
                  {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </Button>
                <SortDropdown value={state.sort} onChange={(value) => setParam('sort', value)} options={sortOptions} />
              </div>
            </div>

            {chips.length > 0 ? (
              <div className="mb-5 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <button
                    key={`${chip.key}-${chip.value ?? chip.label}`}
                    type="button"
                    onClick={() => removeChip(chip)}
                    className="inline-flex items-center gap-1 rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-xs font-semibold text-ink hover:bg-teal/20"
                  >
                    {chip.label}
                    <X className="h-3 w-3" aria-hidden="true" />
                    <span className="sr-only">Remove filter</span>
                  </button>
                ))}
                <Badge variant="outline" className="self-center">
                  Demo filters
                </Badge>
              </div>
            ) : null}

            {results.length === 0 ? (
              <EmptyState
                title="No destinations match these filters"
                message="Try a different region, budget or season — or clear all filters to see everything."
                actionLabel="Clear all filters"
                onAction={reset}
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((destination) => (
                  <DestinationCard key={destination.slug} destination={destination} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filters"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={reset}>
              Clear all
            </Button>
            <Button fullWidth onClick={() => setDrawerOpen(false)}>
              Show {results.length} results
            </Button>
          </div>
        }
      >
        <DestinationFilterFields state={state} setParam={setParam} toggleType={toggleType} />
      </Drawer>
    </>
  )
}
