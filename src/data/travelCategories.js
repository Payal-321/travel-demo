import { CalendarCheck, Crown, Heart, Landmark, Mountain, Palette, PawPrint, Users } from 'lucide-react'

export const travelCategories = [
  {
    slug: 'family',
    label: 'Family Holidays',
    description: 'Relaxed itineraries with kid-friendly stays, easy transfers and something for every age.',
    icon: Users,
    accent: 'primary',
  },
  {
    slug: 'honeymoon',
    label: 'Honeymoon Trips',
    description: 'Romantic escapes with private stays, scenic drives and candlelit experiences.',
    icon: Heart,
    accent: 'teal',
  },
  {
    slug: 'adventure',
    label: 'Adventure Travel',
    description: 'Trekking, rafting, camping and mountain trails led by experienced local operators.',
    icon: Mountain,
    accent: 'primary',
  },
  {
    slug: 'spiritual',
    label: 'Spiritual Journeys',
    description: 'Temple towns, ghats and sacred circuits with comfortable stays and guided darshan.',
    icon: Landmark,
    accent: 'teal',
  },
  {
    slug: 'weekend',
    label: 'Weekend Getaways',
    description: 'Short 2–3 night escapes from major Indian cities, quick to plan and easy to enjoy.',
    icon: CalendarCheck,
    accent: 'gold',
  },
  {
    slug: 'luxury',
    label: 'Luxury Holidays',
    description: 'Palace stays, private transfers and curated dining for a premium experience.',
    icon: Crown,
    accent: 'gold',
  },
  {
    slug: 'wildlife',
    label: 'Wildlife & Nature',
    description: 'Safaris, national parks and nature stays with responsible tourism practices.',
    icon: PawPrint,
    accent: 'teal',
  },
  {
    slug: 'cultural',
    label: 'Cultural Experiences',
    description: 'Forts, crafts, cuisine and heritage walks that bring local culture to life.',
    icon: Palette,
    accent: 'primary',
  },
]

export const travelTypeOptions = travelCategories.map(({ slug, label }) => ({ value: slug, label }))

export function getCategoryLabel(slug) {
  return travelCategories.find((c) => c.slug === slug)?.label ?? slug
}

export default travelCategories
