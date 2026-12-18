export const brand = {
  name: 'Safar India',
  logoText: 'Safar',
  logoAccent: 'India',
  tagline: 'Discover India, One Journey at a Time',
  description:
    'A demo travel booking platform for exploring Indian destinations, curated tour packages and hotels with transparent pricing.',
  email: 'hello@safarindia.demo',
  phone: '+91 98765 43210',
  phoneNote: 'Demo number',
  established: 'Demo project',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Packages', to: '/packages' },
  { label: 'Hotels', to: '/hotels' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const footerColumns = [
  {
    title: 'Explore',
    links: [
      { label: 'Destinations', to: '/destinations' },
      { label: 'Tour Packages', to: '/packages' },
      { label: 'Hotels', to: '/hotels' },
      { label: 'Customer Reviews', to: '/reviews' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export const paymentMethodLabels = ['UPI', 'Cards', 'Net Banking', 'Wallets']

export default brand
