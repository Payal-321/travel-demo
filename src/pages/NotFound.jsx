import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-aqua/20">
        <Compass className="h-8 w-8 text-teal" aria-hidden="true" />
      </span>
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-teal">Error 404</p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you are looking for does not exist, or it may have been moved. Let's get you back on the journey.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/">Back to Home</Button>
        <Button variant="outline" to="/destinations">
          Browse Destinations
        </Button>
      </div>
    </Container>
  )
}
