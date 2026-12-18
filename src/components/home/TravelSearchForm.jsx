import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import Button from '../common/Button.jsx'
import CustomDropdown from '../common/CustomDropdown.jsx'
import CalendarDatePicker from '../common/CalendarDatePicker.jsx'
import { destinations } from '../../data/destinations.js'
import { travelTypeOptions } from '../../data/travelCategories.js'
import { todayISO } from '../../utils/format.js'

export default function TravelSearchForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    destination: 'all',
    category: 'all',
    startDate: '',
    adults: 2,
  })

  const submit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (form.destination !== 'all') params.set('destination', form.destination)
    if (form.category !== 'all') params.set('category', form.category)
    if (form.startDate) params.set('date', form.startDate)
    params.set('adults', String(form.adults))
    navigate(`/packages?${params.toString()}`)
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-4 rounded-2xl bg-surface/95 p-5 shadow-card backdrop-blur sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_1fr_0.8fr_auto] lg:items-end"
      aria-label="Search trips"
    >
      <CustomDropdown
        id="search-destination"
        label="Destination"
        value={form.destination}
        options={[
          { value: 'all', label: 'Anywhere in India' },
          ...destinations.map((destination) => ({
            value: destination.slug,
            label: `${destination.name}, ${destination.state}`,
          })),
        ]}
        onChange={(value) => setForm((prev) => ({ ...prev, destination: value }))}
      />

      <CustomDropdown
        id="search-category"
        label="Travel style"
        value={form.category}
        options={[{ value: 'all', label: 'All travel styles' }, ...travelTypeOptions]}
        onChange={(value) => setForm((prev) => ({ ...prev, category: value }))}
      />

      <CalendarDatePicker
        id="search-date"
        label="Start date"
        value={form.startDate}
        min={todayISO()}
        onChange={(value) => setForm((prev) => ({ ...prev, startDate: value }))}
      />

      <CustomDropdown
        id="search-adults"
        label="Travellers"
        value={String(form.adults)}
        options={[1, 2, 3, 4, 5, 6].map((n) => ({
          value: String(n),
          label: `${n} traveller${n === 1 ? '' : 's'}`,
        }))}
        onChange={(value) => setForm((prev) => ({ ...prev, adults: Number(value) }))}
      />

      <Button type="submit" className="lg:mb-0">
        <Search className="h-4 w-4" aria-hidden="true" />
        Search trips
      </Button>
    </form>
  )
}
