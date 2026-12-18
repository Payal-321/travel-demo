import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { travelCategories } from '../../data/travelCategories.js'

const accentStyles = {
  primary: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
  teal: 'bg-teal/15 text-ink group-hover:bg-teal',
  gold: 'bg-gold/15 text-ink group-hover:bg-gold',
}

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {travelCategories.map((category) => {
        const Icon = category.icon
        return (
          <Link
            key={category.slug}
            to={`/packages?category=${category.slug}`}
            className="card group flex flex-col gap-3 p-5 transition-transform hover:-translate-y-1"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                accentStyles[category.accent] ?? accentStyles.primary
              }`}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-bold text-ink">{category.label}</h3>
            <p className="flex-1 text-sm text-muted">{category.description}</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        )
      })}
    </div>
  )
}
