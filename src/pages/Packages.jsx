import { useMemo, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import useQueryState from '../hooks/useQueryState.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import SortDropdown from '../components/common/SortDropdown.jsx'
import Drawer from '../components/common/Drawer.jsx'
import PackageCard from '../components/packages/PackageCard.jsx'
import { FilterSelect } from '../components/destinations/DestinationFilters.jsx'
import { packages, packageCategories, durationBuckets } from '../data/packages.js'
import { destinations } from '../data/destinations.js'

const defaults = {
  q: '',
  destination: 'all',
  category: 'all',
  duration: 'all',
  minPrice: '',
  maxPrice: '',
  sort: 'popularity',
}

const sortOptions = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Rating' },
  { value: 'name', label: 'Name (A–Z)' },
]

const destinationOptions = [
  { value: 'all', label: 'All destinations' },
  ...destinations.map((d) => ({ value: d.slug, label: d.name })),
]

function matchesDuration(pkg, bucket) {
  if (bucket === 'all') return true
  if (bucket === 'short') return pkg.durationNights <= 3
  if (bucket === 'medium') return pkg.durationNights >= 4 && pkg.durationNights <= 5
  return pkg.durationNights >= 6
}

function filterPackages(state) {
  const query = state.q.trim().toLowerCase()
  const min = state.minPrice === '' ? 0 : Number(state.minPrice)
  const max = state.maxPrice === '' ? Infinity : Number(state.maxPrice)

  const results = packages.filter((pkg) => {
    if (query) {
      const haystack = [pkg.name, pkg.destinationName, pkg.summary, ...pkg.highlights]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    if (state.destination !== 'all' && pkg.destinationSlug !== state.destination) return false
    if (state.category !== 'all' && !pkg.categories.includes(state.category)) return false
    if (!matchesDuration(pkg, state.duration)) return false
    if (pkg.pricePerPerson < min || pkg.pricePerPerson > max) return false
    return true
  })

  return results.sort((a, b) => {
    switch (state.sort) {
      case 'price-asc':
        return a.pricePerPerson - b.pricePerPerson
      case 'price-desc':
        return b.pricePerPerson - a.pricePerPerson
      case 'rating':
        return b.rating - a.rating
      case 'name':
        return a.name.localeCompare(b.name)
      case 'popularity':
      default:
        return b.popularity - a.popularity
    }
  })
}

function FilterFields({ state, setParam }) {
  return (
    <div className="space-y-5">
      <FilterSelect
        id="pkg-destination"
        label="Destination"
        value={state.destination}
        options={destinationOptions}
        onChange={(value) => setParam('destination', value)}
      />
      <FilterSelect
        id="pkg-category"
        label="Travel category"
        value={state.category}
        options={packageCategories}
        onChange={(value) => setParam('category', value)}
      />
      <FilterSelect
        id="pkg-duration"
        label="Duration"
        value={state.duration}
        options={durationBuckets}
        onChange={(value) => setParam('duration', value)}
      />
      <fieldset>
        <legend className="text-sm font-semibold text-ink">Price range (per person)</legend>
        <div className="mt-2 flex items-center gap-2">
          <label htmlFor="pkg-min-price" className="sr-only">
            Minimum price
          </label>
          <input
            id="pkg-min-price"
            type="number"
            min="0"
            step="500"
            placeholder="Min ₹"
            value={state.minPrice}
            onChange={(event) => setParam('minPrice', event.target.value)}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary"
          />
          <span aria-hidden="true" className="text-muted">
            –
          </span>
          <label htmlFor="pkg-max-price" className="sr-only">
            Maximum price
          </label>
          <input
            id="pkg-max-price"
            type="number"
            min="0"
            step="500"
            placeholder="Max ₹"
            value={state.maxPrice}
            onChange={(event) => setParam('maxPrice', event.target.value)}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary"
          />
        </div>
      </fieldset>
    </div>
  )
}

export default function Packages() {
  usePageTitle(
    'Tour Packages',
    'Browse demo tour packages across India — family holidays, honeymoons, adventure, spiritual journeys and more, with transparent per-person pricing.',
  )
  const { state, setParam, reset } = useQueryState(defaults)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const results = useMemo(() => filterPackages(state), [state])

  const activeFilterCount = [
    state.q,
    state.destination !== 'all' ? state.destination : '',
    state.category !== 'all' ? state.category : '',
    state.duration !== 'all' ? state.duration : '',
    state.minPrice,
    state.maxPrice,
  ].filter(Boolean).length

  const destinationLabel =
    state.destination === 'all'
      ? null
      : destinations.find((d) => d.slug === state.destination)?.name ?? state.destination
  const categoryLabel =
    state.category === 'all' ? null : packageCategories.find((c) => c.value === state.category)?.label

  const chips = [
    ...(state.q ? [{ key: 'q', label: `Search: “${state.q}”` }] : []),
    ...(destinationLabel ? [{ key: 'destination', label: destinationLabel }] : []),
    ...(categoryLabel ? [{ key: 'category', label: categoryLabel }] : []),
    ...(state.duration !== 'all'
      ? [{ key: 'duration', label: durationBuckets.find((d) => d.value === state.duration)?.label }]
      : []),
    ...(state.minPrice ? [{ key: 'minPrice', label: `Min ₹${state.minPrice}` }] : []),
    ...(state.maxPrice ? [{ key: 'maxPrice', label: `Max ₹${state.maxPrice}` }] : []),
  ]

  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container className="py-10">
          <h1 className="text-3xl font-bold text-ink">Tour Packages</h1>
          <p className="mt-2 max-w-2xl text-muted">
            Curated demo itineraries across India — every package shows duration, inclusions and
            per-person pricing in ₹.
          </p>

          <form
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              const formData = new FormData(event.currentTarget)
              setParam('q', String(formData.get('q') || '').trim())
            }}
          >
            <div className="flex-1">
              <label htmlFor="package-search" className="sr-only">
                Search packages
              </label>
              <input
                id="package-search"
                name="q"
                type="search"
                defaultValue={state.q}
                placeholder="Search packages, destinations or experiences…"
                className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary"
              />
            </div>
            <Button type="submit">
              Search
            </Button>
          </form>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="hidden w-64 shrink-0 lg:block" aria-label="Filter packages">
            <div className="sticky top-24 rounded-xl border border-border bg-surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-ink">Filters</h2>
                {activeFilterCount > 0 ? (
                  <button type="button" onClick={reset} className="text-sm font-medium text-primary hover:underline">
                    Clear all
                  </button>
                ) : null}
              </div>
              <FilterFields state={state} setParam={setParam} />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted" role="status">
                <span className="font-bold text-ink">{results.length}</span>{' '}
                {results.length === 1 ? 'package' : 'packages'} found
              </p>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setDrawerOpen(true)}>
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
                    key={chip.key}
                    type="button"
                    onClick={() => setParam(chip.key, defaults[chip.key])}
                    className="inline-flex items-center gap-1 rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-xs font-semibold text-ink hover:bg-teal/20"
                  >
                    {chip.label}
                    <X className="h-3 w-3" aria-hidden="true" />
                    <span className="sr-only">Remove filter</span>
                  </button>
                ))}
              </div>
            ) : null}

            {results.length === 0 ? (
              <EmptyState
                title="No packages match your filters"
                message="Try widening the price range or choosing a different category."
                actionLabel="Clear all filters"
                onAction={reset}
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((pkg) => (
                  <PackageCard key={pkg.slug} pkg={pkg} />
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
        <FilterFields state={state} setParam={setParam} />
      </Drawer>
    </>
  )
}
