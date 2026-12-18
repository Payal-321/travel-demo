# Safar India — Demo Travel Booking Website

A **frontend-only demonstration** of an Indian travel booking platform: curated destinations, day-by-day tour packages, hotel stays, and a fully simulated booking → payment → confirmation flow. Built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **React Router DOM 7** and **lucide-react**.

## ⚠️ Honest demo notice

This project intentionally **does not** behave like a real travel business:

- **No real payments.** There is no payment gateway (Razorpay, PayU, Cashfree, Stripe, etc.). The payment page simulates success locally in your browser and warns you on-screen.
- **No real bookings.** Bookings are stored in `sessionStorage` for up to 24 hours and never sent to any supplier. A confirmation is **not a reservation**.
- **No live availability.** Hotels, packages and prices come from static sample data seeded in this repository.
- **No accounts or servers.** There is no backend, database, login, or email. Contact and newsletter forms confirm inside the page only.
- **Reviews are not verified.** Seeded reviews are fictional and labelled "Demo review"; locally submitted ones are labelled "Unverified".
- **No company claims.** No registration, awards, offices, partners or real contact details are implied anywhere.

Demo promo codes you can try at checkout: `SAFAR10` (10%), `HONEYMOON15` (15%), `MONSOON25` (25%), `WEEKENDFLAT` (flat ₹2,000).

## Getting started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

Requires Node.js 18+ (developed on Node 26).

## Verification scripts

Run these after any change — they are the project's quality gates:

```bash
npm run check:data   # integrity of seeded data (destinations, packages, hotels, reviews, images…)
npm run check:icons  # verifies every lucide-react icon name exists in the installed version
```

There is no test suite or linter configured; the two scripts above plus a successful `npm run build` are the verification baseline. Verification is build/HTTP-level only — there is no browser-automation tooling in this environment.

## Project structure

```
src/
  components/
    booking/       # BookingStepper, BookingSummary, PriceBreakdown
    common/        # Button, FormField, Card bits, EmptyState, Drawer, DateRangePicker…
    destinations/  # DestinationCard, DestinationFilters
    home/          # HeroSearch, TravelSearchForm, CategoryGrid, OfferBanner…
    hotels/        # HotelCard, AmenityList
    layout/        # Navbar, MobileNavigation, Footer, ScrollToTop, MainLayout
    packages/      # PackageCard, ImageGallery, ItineraryTimeline
    reviews/       # ReviewCard
  context/         # BookingContext (demo bookings in sessionStorage, 24h TTL)
  data/            # destinations, packages, hotels, reviews, offers, images, categories, brands
  pages/           # 14 route pages (Home, Destinations, Packages, Hotels, Booking, Payment…)
  routes/          # AppRoutes (React.lazy per route, 404 page)
  styles/          # Tailwind v4 theme tokens (brand palette), utilities, print styles
  utils/           # format (₹ / dates), validators, pricing (incl. GST), usePageTitle
scripts/
  check-data.mjs   # npm run check:data
  check-icons.mjs  # npm run check:icons
```

## Routes

`/` · `/destinations` · `/destinations/:slug` · `/packages` · `/packages/:slug` · `/hotels` · `/hotels/:slug` · `/booking/:type/:itemId` · `/payment/:bookingId` · `/booking-confirmation/:bookingId` · `/reviews` · `/about` · `/contact` · `*` (404)

## Design system

Brand palette: primary `#0066D2`, teal `#1CA698`, aqua `#6CD9CE`, gold `#F2B705`, sand `#BFA393`, ink `#172B4D`. One light theme only. Teal/gold solid surfaces use dark ink text to meet WCAG AA contrast; primary blue uses white. Focus styles, skip-link, labelled forms and `aria-*` attributes are wired throughout; the mobile navigation traps focus and closes on Escape.

Demo taxes: packages GST 5%, hotels GST 12% (`src/utils/pricing.js`).

## Image credits

All photographs are from **Wikimedia Commons** (hotlinked via `thumb.wikimedia.org` / `upload.wikimedia.org`) and fall back to `public/images/placeholder.svg` if a URL ever fails. Licenses (CC BY / CC BY-SA / public domain) require attribution, which is listed here and in `src/data/images.js`. If you fork this project for anything beyond local demo use, download the images locally and keep the attribution.

| Key | Credit |
| --- | --- |
| jaipur | Hawa Mahal 2011.jpg — Marcin Białek — CC BY-SA 4.0 |
| udaipur | Pichola lake sunset.JPG — Arjuncm3 — CC BY-SA 3.0 |
| jaisalmer | Jaisalmer forteresse.jpg — Gérard Janot — CC BY-SA 3.0 |
| manali | Bouldering in Solang Valley - Manali, India.jpg — Ryan Weller — CC BY 2.0 |
| shimla | Shimla night.jpg — KennyOMG — CC BY-SA 4.0 |
| kashmir | Dal Lake, Srinagar, July 2012.jpg — Vineetmbbs — CC BY-SA 3.0 |
| rishikesh | Laxman Jhula, Rishikesh, Uttarkhand, India.jpg — Deepanshu Mittall — CC BY-SA 4.0 |
| varanasi | Dashashwamedh Ghat, Varanasi (8717529602).jpg — Matt Stabile — CC BY 2.0 |
| goa | Palolem beach.jpg — Satyajit Nayak — CC BY-SA 4.0 |
| kerala | Kerala backwater scene.jpg — flickr.com/photos/thursdaynext/ — CC BY 2.0 |
| munnar | Munnar tea gardens.jpg — Public domain |
| ooty | Nilgiri Mountain Train.jpg — Enchant_me — CC BY 2.0 |
| coorg | Coffee Coconuts Pepper Estate Coorg Feb24 A7C 09365.jpg — Timothy A. Gonsalves — CC BY-SA 4.0 |
| darjeeling | Darjeeling Himalayan Railway, toy train (1).jpg — Syed Sajidul Islam — CC BY-SA 4.0 |
| meghalaya | A double decker living bridge in Meghalaya, December 2011.jpg — Vinayak Hegde — CC BY 2.0 |
| sikkim | Gurudongmar Lake, North Sikkim, India 2010-05-08.jpg — Schwiki — CC BY-SA 3.0 |
| andaman | Havelock Island, Radhanagar Beach, tropical bliss, Andaman Islands.jpg — Vyacheslav Argenberg — CC BY 4.0 |
| hampi | Virupaksha Temple - Gopuram - Detail - 1.jpg — Ingo Mehling — CC BY-SA 4.0 |
| agra | Taj Mahal in March 2004.jpg — Dhirad, picture edited by J. A. Knudsen — CC BY-SA 3.0 |
| rann-of-kutch | Rann of Kutch - White Desert 2.jpg — Superfast1111 — CC BY-SA 4.0 |
| hotel-heritage | Rambagh Palace Jaipur interior, July 2016.jpg — Sunnya343 — CC BY-SA 4.0 |
| hotel-beach | Taj Fort Aguada Beach Resort Hotel Goa 1.JPG — Drmarathe — CC BY-SA 3.0 |
| hotel-luxury | India - Udaipur - 045 - The central courtyard of the Udaivilas Oberoi Resort (1060223032).jpg — McKay Savage — CC BY 2.0 |
| hotel-houseboat | Kerala Houseboat Breakfast.JPG — P.K.Niyogi — Public domain |
| hotel-mountain | Manali 1.JPG — Iramuthusamy — CC BY-SA 3.0 |
| hotel-city | Taj Mahal Palace Hotel.jpg — Joe Ravi — CC BY-SA 3.0 |
| package-honeymoon | Kumarakom.JPG — Sulfis — CC BY-SA 3.0 |
| package-wildlife | Reclining Tiger, Ranthambore National Park.JPG — LuisVilla — CC BY 3.0 |
| package-adventure | Rafting in the Ganga, Rishikesh.jpg — Daniel Echeverri — CC BY 2.0 |
| package-spiritual | Sikh pilgrim at the Golden Temple (Harmandir Sahib) in Amritsar, India.jpg — Paulrudd — CC BY-SA 4.0 |
| hotel-room | Bed Making Ergonomics.jpg — HarvardOcDoc — CC BY-SA 4.0 |

## License

Demo/educational project. Photographs remain under their respective licenses listed above.
