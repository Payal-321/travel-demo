import { useMemo, useState } from 'react'
import { PenLine, Star } from 'lucide-react'
import usePageTitle from '../utils/usePageTitle.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import FormField from '../components/common/FormField.jsx'
import CustomDropdown from '../components/common/CustomDropdown.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ReviewCard from '../components/reviews/ReviewCard.jsx'
import { FilterSelect } from '../components/destinations/DestinationFilters.jsx'
import { seededReviews } from '../data/reviews.js'
import { destinations } from '../data/destinations.js'
import { travelCategories, travelTypeOptions } from '../data/travelCategories.js'
import { validateRequired } from '../utils/validators.js'
import { todayISO } from '../utils/format.js'

const destinationOptions = [
  { value: 'all', label: 'All destinations' },
  ...destinations.map((d) => ({ value: d.slug, label: d.name })),
]

const ratingOptions = [
  { value: 'all', label: 'Any rating' },
  { value: '5', label: '5 stars' },
  { value: '4', label: '4 stars & up' },
  { value: '3', label: '3 stars & up' },
]

const categoryOptions = [
  { value: 'all', label: 'All categories' },
  ...travelTypeOptions,
]

export default function Reviews() {
  usePageTitle(
    'Customer Reviews',
    'Read demo traveller reviews from across India and submit your own — all reviews here are unverified demonstration content.',
  )

  const [extraReviews, setExtraReviews] = useState([])
  const [filters, setFilters] = useState({ destination: 'all', rating: 'all', category: 'all' })
  const [form, setForm] = useState({
    name: '',
    city: '',
    rating: '5',
    text: '',
    destination: destinations[0].slug,
    category: travelCategories[0].slug,
    month: todayISO().slice(0, 7),
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const allReviews = useMemo(() => [...extraReviews, ...seededReviews], [extraReviews])

  const results = useMemo(
    () =>
      allReviews.filter((review) => {
        if (filters.destination !== 'all' && review.destinationSlug !== filters.destination) return false
        if (filters.category !== 'all' && review.travelCategory !== filters.category) return false
        if (filters.rating === '5' && review.rating !== 5) return false
        if (filters.rating === '4' && review.rating < 4) return false
        if (filters.rating === '3' && review.rating < 3) return false
        return true
      }),
    [allReviews, filters],
  )

  const submitReview = (event) => {
    event.preventDefault()
    const nextErrors = {}
    const nameError = validateRequired(form.name, 'Your name')
    if (nameError) nextErrors.name = nameError
    const cityError = validateRequired(form.city, 'City')
    if (cityError) nextErrors.city = cityError
    const textError = validateRequired(form.text, 'Review text')
    if (textError) nextErrors.text = textError
    else if (form.text.trim().length < 20) nextErrors.text = 'Please write at least 20 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setExtraReviews((prev) => [
      {
        id: `rev-user-${Date.now()}`,
        customerName: form.name.trim(),
        city: form.city.trim(),
        rating: Number(form.rating),
        text: form.text.trim(),
        destinationSlug: form.destination,
        packageSlug: null,
        hotelSlug: null,
        travelCategory: form.category,
        travelDate: form.month,
        isDemoSeed: false,
      },
      ...prev,
    ])
    setSubmitted(true)
    setForm((prev) => ({ ...prev, name: '', city: '', text: '' }))
  }

  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container className="py-10">
          <h1 className="text-3xl font-bold text-ink">Customer Reviews</h1>
          <p className="mt-2 max-w-2xl text-muted">
            Traveller stories from across India. All reviews on this page — seeded or submitted — are{' '}
            <strong className="text-ink">unverified demonstration content</strong> for this demo site.
          </p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <aside className="lg:col-span-2">
            <div className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-border bg-surface p-5">
              <div className="min-w-44 flex-1">
                <FilterSelect
                  id="rev-destination"
                  label="Destination"
                  value={filters.destination}
                  options={destinationOptions}
                  onChange={(value) => setFilters((prev) => ({ ...prev, destination: value }))}
                />
              </div>
              <div className="min-w-40 flex-1">
                <FilterSelect
                  id="rev-rating"
                  label="Rating"
                  value={filters.rating}
                  options={ratingOptions}
                  onChange={(value) => setFilters((prev) => ({ ...prev, rating: value }))}
                />
              </div>
              <div className="min-w-44 flex-1">
                <FilterSelect
                  id="rev-category"
                  label="Travel category"
                  value={filters.category}
                  options={categoryOptions}
                  onChange={(value) => setFilters((prev) => ({ ...prev, category: value }))}
                />
              </div>
            </div>

            <p className="mb-4 text-sm text-muted" role="status">
              <span className="font-bold text-ink">{results.length}</span> review{results.length === 1 ? '' : 's'}
            </p>

            {results.length === 0 ? (
              <EmptyState
                title="No reviews match these filters"
                message="Try another destination or rating."
                actionLabel="Clear filters"
                onAction={() => setFilters({ destination: 'all', rating: 'all', category: 'all' })}
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {results.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </aside>

          <aside>
            <form onSubmit={submitReview} noValidate className="sticky top-24 rounded-xl border border-border bg-surface p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
                <PenLine className="h-5 w-5 text-teal" aria-hidden="true" />
                Write a demo review
              </h2>
              <p className="mt-1 text-xs text-muted">
                Submits to your browser session only. Reviews are shown as unverified — nothing is
                published or sent anywhere.
              </p>

              {submitted ? (
                <p role="status" className="mt-4 rounded-lg border border-teal/40 bg-teal/10 px-4 py-3 text-sm text-ink">
                  Thanks! Your demo review was added locally and appears at the top of the list.
                </p>
              ) : null}

              <div className="mt-4 space-y-4">
                <FormField
                  id="rev-form-name"
                  label="Your name"
                  required
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  error={errors.name}
                  placeholder="e.g. Priya Desai"
                />
                <FormField
                  id="rev-form-city"
                  label="City"
                  required
                  value={form.city}
                  onChange={(event) => setForm((prev) => ({ ...prev, city: event.target.value }))}
                  error={errors.city}
                  placeholder="e.g. Ahmedabad, Gujarat"
                />
                <CustomDropdown
                  id="rev-form-rating"
                  label="Rating"
                  value={form.rating}
                  options={[5, 4, 3, 2, 1].map((n) => ({
                    value: String(n),
                    label: `${n} star${n === 1 ? '' : 's'}`,
                  }))}
                  onChange={(value) => setForm((prev) => ({ ...prev, rating: value }))}
                />
                <FilterSelect
                  id="rev-form-destination"
                  label="Destination"
                  value={form.destination}
                  options={destinationOptions.filter((o) => o.value !== 'all')}
                  onChange={(value) => setForm((prev) => ({ ...prev, destination: value }))}
                />
                <FilterSelect
                  id="rev-form-category"
                  label="Travel category"
                  value={form.category}
                  options={categoryOptions.filter((o) => o.value !== 'all')}
                  onChange={(value) => setForm((prev) => ({ ...prev, category: value }))}
                />
                <FormField
                  id="rev-form-text"
                  label="Your review"
                  as="textarea"
                  rows={4}
                  required
                  value={form.text}
                  onChange={(event) => setForm((prev) => ({ ...prev, text: event.target.value }))}
                  error={errors.text}
                  placeholder="Share what you enjoyed…"
                />
                <Button type="submit" fullWidth>
                  <Star className="h-4 w-4" aria-hidden="true" />
                  Submit demo review
                </Button>
              </div>
            </form>
          </aside>
        </div>
      </Container>
    </>
  )
}
