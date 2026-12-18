import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Compass, Menu, Phone } from 'lucide-react'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import MobileNavigation from './MobileNavigation.jsx'
import { brand, navLinks } from '../../data/brands.js'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          <Link to="/" className="flex shrink-0 items-center gap-2" aria-label={`${brand.name} home`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-teal">
              <Compass className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold text-ink">
              {brand.logoText} <span className="text-primary">{brand.logoAccent}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-ink hover:border-aqua hover:text-primary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:${brand.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {brand.phone}
            </a>
            <Button to="/packages" size="sm">
              Plan My Trip
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-ink hover:bg-background md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </Container>

      <div id="mobile-navigation-menu">
        <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  )
}
