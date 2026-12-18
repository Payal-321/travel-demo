import { Link } from 'react-router-dom'
import { Compass, Mail, Phone } from 'lucide-react'
import Container from '../common/Container.jsx'
import Badge from '../common/Badge.jsx'
import { brand, footerColumns, paymentMethodLabels } from '../../data/brands.js'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-teal">
                <Compass className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="text-xl font-bold text-ink">
                {brand.logoText} <span className="text-primary">{brand.logoAccent}</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted">{brand.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2 hover:text-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {brand.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${brand.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {brand.phone} <span className="text-xs">({brand.phoneNote})</span>
                </a>
              </li>
            </ul>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-ink">{column.title}</h3>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-muted hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink">Payments (demo)</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {paymentMethodLabels.map((method) => (
                <li key={method}>
                  <Badge variant="outline">{method}</Badge>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">
              Payment methods are shown for demonstration only. No real payments are processed on this website.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name} — demo project.
          </p>
          <p>This is a demo website. Bookings and payments are simulated and not real.</p>
        </div>
      </Container>
    </footer>
  )
}
