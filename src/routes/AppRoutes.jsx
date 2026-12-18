import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import LoadingState from '../components/common/LoadingState.jsx'

const Home = lazy(() => import('../pages/Home.jsx'))
const Destinations = lazy(() => import('../pages/Destinations.jsx'))
const DestinationDetails = lazy(() => import('../pages/DestinationDetails.jsx'))
const Packages = lazy(() => import('../pages/Packages.jsx'))
const PackageDetails = lazy(() => import('../pages/PackageDetails.jsx'))
const Hotels = lazy(() => import('../pages/Hotels.jsx'))
const HotelDetails = lazy(() => import('../pages/HotelDetails.jsx'))
const Booking = lazy(() => import('../pages/Booking.jsx'))
const Payment = lazy(() => import('../pages/Payment.jsx'))
const BookingConfirmation = lazy(() => import('../pages/BookingConfirmation.jsx'))
const Reviews = lazy(() => import('../pages/Reviews.jsx'))
const About = lazy(() => import('../pages/About.jsx'))
const Contact = lazy(() => import('../pages/Contact.jsx'))
const NotFound = lazy(() => import('../pages/NotFound.jsx'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingState full label="Loading page…" />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="destinations/:slug" element={<DestinationDetails />} />
          <Route path="packages" element={<Packages />} />
          <Route path="packages/:slug" element={<PackageDetails />} />
          <Route path="hotels" element={<Hotels />} />
          <Route path="hotels/:slug" element={<HotelDetails />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="booking/:type/:id" element={<Booking />} />
          <Route path="payment/:bookingId" element={<Payment />} />
          <Route path="booking-confirmation/:bookingId" element={<BookingConfirmation />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
