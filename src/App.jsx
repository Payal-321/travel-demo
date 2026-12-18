import AppRoutes from './routes/AppRoutes.jsx'
import { BookingProvider } from './context/BookingContext.jsx'

export default function App() {
  return (
    <BookingProvider>
      <AppRoutes />
    </BookingProvider>
  )
}
