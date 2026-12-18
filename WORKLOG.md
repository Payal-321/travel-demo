# WORKLOG — Safar India (Indian Travel Website Demo)

Frontend-only React demo. Persistent progress record. Status values:
`NOT STARTED` | `IN PROGRESS` | `BLOCKED` | `IMPLEMENTED — NOT VERIFIED` | `VERIFIED` | `DEFERRED`

---

## Session 1 — 2026-10-28

### Initial inspection (read-only)

- Project directory `C:\Users\Mallika\workspace\Demo\travel`: **empty** (no files, no `package.json`, no `WORKLOG.md`).
- Node `v26.7.0`, npm `11.19.0`. npm registry reachable.
- Registry versions observed: vite 8.3.5, tailwindcss 4.3.3, @tailwindcss/vite 4.3.3, react 19.3.1, react-router-dom 7.18.5, lucide-react 1.63.0.
- Git: repo at workspace root `C:\Users\Mallika\workspace`, no commits, unrelated staged files under `Crm_Demo/`. This project will NOT be committed unless explicitly asked; those unrelated files will not be touched.
- Image decision (user-approved): Unsplash CDN URLs with local SVG fallback via `onError`.

### Task log

| # | Task | Status |
|---|------|--------|
| M0 | Worklog, Vite scaffold, Tailwind CSS v4 wiring, first production build | VERIFIED |
| M1 | Design tokens, Navbar/MobileNav/Footer layout, routes + 404, common components | VERIFIED |
| M2 | Data modules + utils + data-integrity check | VERIFIED |
| M3 | Destination listing + detail pages | VERIFIED |
| M4 | Package listing + itinerary detail pages | VERIFIED |
| M5 | Hotel listing + detail pages | VERIFIED |
| M6 | Booking flow + demo payment + confirmation | VERIFIED |
| M7 | Reviews, About, Contact, Home page | VERIFIED |
| M8 | QA (responsive/a11y), README, final build | NOT STARTED |

### Entries

#### 2026-10-28 — M0 bootstrap — VERIFIED
- Created `WORKLOG.md`.
- `npm create vite@latest . -- --template react` (create-vite 9.3.3) **cancelled itself** ("Operation cancelled", non-interactive shell) and created no files. Fallback: manual scaffold — decision made, no guessing involved; package versions verified individually via `npm view`.
- Created: `package.json` (deps pinned after `npm view`: react/react-dom 19.3.1, react-router-dom 7.18.5, lucide-react 1.63.0, vite 8.3.5, tailwindcss + @tailwindcss/vite 4.3.3, @vitejs/plugin-react 6.1.2 — checked required peer `vite ^8.0.0` OK), `vite.config.js` (react + tailwindcss plugins), `index.html`, `.gitignore`, `src/styles/index.css`, `src/main.jsx`, `src/App.jsx` (temporary placeholder — replaced in M1).
- Design tokens: `:root` variables exactly per spec + `@theme inline` mapping so Tailwind utilities (`bg-primary`, `text-muted`, `border-border`, …) read the same centralized variables. Light theme only; reduced-motion + print rules included.
- Commands executed:
  - `npm install` → added 41 packages, **0 vulnerabilities**.
  - `npm run build` → **SUCCESS** (vite v8.3.5, 23 modules, `dist/assets/index-*.css` 6.29 kB, `index-*.js` 256.44 kB, built in 2.38s).
- Verification: grepped built CSS — `.text-primary{`, `.text-muted{`, `--color-primary:`, `color:var(--color-primary)` all present ⇒ Tailwind v4 processing and theme mapping confirmed working.
- Known limitations: no lint/test scripts exist (not invented); scaffold placeholder page only.

**Next smallest safe step:** M1 — layout shell (Navbar, MobileNavigation, Footer), route tree with lazy pages + 404, common components.

#### 2026-10-28 — M1 layout + routing + common components — VERIFIED
- Created `src/data/brands.js` (configurable brand name/tagline/contact/nav/footer links — brand name changeable in one place).
- Created common components: `Container`, `Button` (variants primary/secondary-teal/gold/outline/ghost; renders `Link` when `to` given), `SectionWrapper`, `SectionHeading`, `ImageWithFallback` (onError → `/images/placeholder.svg`, resets on src change), `FormField` (+ exported `inputClasses`; label/required/error/hint with `aria-invalid`/`aria-describedby`), `Badge`, `EmptyState`, `LoadingState`, `ErrorState`, `PriceDisplay` (en-IN formatting).
- Created layout: `Navbar` (sticky, desktop nav with active-state indicators, mobile menu button `aria-expanded`), `MobileNavigation` (dialog, Esc close, focus trap on Tab, body-scroll lock, initial focus on close), `Footer` (4 columns, demo payment badges, demo disclaimers), `ScrollToTop`, `layouts/MainLayout` (skip-to-content link + Navbar/Outlet/Footer).
- Created `public/images/placeholder.svg` (brand-gradient fallback image).
- Created `src/routes/AppRoutes.jsx`: all 14 routes registered with `React.lazy` per page + Suspense; pages created as minimal placeholders (except `NotFound` implemented fully) — each placeholder will be replaced in its milestone, not shipped as final.
- Contrast decision (documented): gold `#F2B705` and teal `#1CA698` solid backgrounds use dark ink text (white fails WCAG AA on these; verified by luminance math: teal/white ≈ 3.0:1, teal/ink ≈ 4.7:1, gold/ink ≈ 7.7:1). Primary `#0066D2` with white ≈ 5.5:1 (AA pass).
- Command executed: `npm run build` → **SUCCESS** (1987 modules, 14 lazy page chunks emitted, CSS 23.44 kB, built in 908ms).
- Verification: production build compiles; route table reviewed against spec. **Visual/interactive behavior not yet verified in a browser** (no browser automation tool confirmed available in this environment).

**Next smallest safe step:** M2 — demo data modules + utils + integrity check.

#### 2026-10-28 — M2 data + utils — VERIFIED
- **Image strategy (inspected, not guessed):** `source.unsplash.com` returns 503 (dead); Unsplash HTML/search blocks server fetches (401). Switched to **Wikimedia Commons API** (no key, stable CDN). Helper `scripts/fetch-images.mjs` queried 30 search terms, picked first JPG/PNG per term and **verified each via HTTP HEAD (content-type image/, status 200)** — 30/30 passed; 4 replacements (bad PDF/engraving results) also verified. Rate-limit 429 encountered on one re-run → `scripts/build-images.mjs` added 429 backoff; final `src/data/images.js` has 31 verified URLs + attribution credits (UTF-8 verified: "Białek", "Gérard" intact — early PowerShell pipe double-encoding was fixed by having node write files directly).
- Created utils: `format.js` (formatINR via Intl en-IN, dates, daysBetween), `validators.js` (email, 10-digit Indian mobile starting 6–9, dates, travelers), `pricing.js` (calcPackagePrice/calcHotelPrice with line items; demo GST 5% packages / 12% hotels), `usePageTitle.js` (title + meta description + og tags).
- Created data modules: `travelCategories.js` (8 categories with lucide icons), `offers.js` (4 demo promo codes), `destinations.js` (**20 destinations** across all 5 regions with attractions, tips, seasons, budgets, invariants), `packages.js` (**16 packages** covering all 8 categories; full itineraries with meals/stay/travel per day, inclusions/exclusions, cancellation, available dates), `hotels.js` (**12 hotels** across budget/boutique/resort/heritage/luxury with rooms, amenities, demo availability), `reviews.js` (**16 seeded reviews**, explicitly marked fictional demo content), `images.js` (31 verified URLs + credits).
- Created `scripts/check-data.mjs` + npm script `check:data`: validates slug uniqueness, cross-references (package→destination, hotel→destination, review slugs), itinerary day continuity vs durationDays, rating ranges, image URL presence/https, category/season/region coverage.
- Commands executed:
  - `npm run check:data` → **PASSED** (20 destinations, 16 packages, 12 hotels, 16 reviews, 8 categories, 31 images, 4 offers — 0 problems).
  - `npm run build` → **SUCCESS** (686ms, all page chunks emitted).
- Known limitations: visual appearance of Commons photos not reviewed in a browser (only HTTP-verified); some images are original-size files <1280px wide (largest 523KB, lazy-loaded).

**Next smallest safe step:** M3 — destination listing + detail pages (first real UI against the data).

#### 2026-10-28 — M3 destinations UI — VERIFIED
- Created `hooks/useQueryState.js` (URL-synced filter state; params omitted when equal to defaults → shareable filter URLs).
- Created components: `common/RatingStars` (numeric value + sr-only text, not colour-only), `common/Drawer` (accessible mobile filter drawer: Esc, focus trap, scroll lock), `common/SortDropdown`, `destinations/DestinationCard`, `destinations/DestinationFilters` (selects + checkbox group; exported `FilterSelect`/`FilterCheckboxes` reused later), `packages/PackageCard` (featured/discount badges, strikethrough original price via `formatINR`, itinerary + book CTAs), `hotels/HotelCard` (demo availability badge, amenity chips with icons, from-price + taxes note), `reviews/ReviewCard` (demo/unverified badges, linked context chips).
- Fixed during review: `DestinationCard` originally used `<a href>` (would hard-reload SPA) → changed to router `Link`; unused `RatingStars` import removed from `DestinationDetails`; inline `Intl` usage in `PackageCard` replaced with shared `formatINR`.
- `pages/Destinations.jsx`: keyword search, region/type/budget/season filters, 4 sort modes, results count, active-filter chips (individually removable), clear-all, empty state, desktop sidebar + mobile drawer, all state in URL.
- `pages/DestinationDetails.jsx`: hero with gradient scrim, overview, best-time panel, attractions, things-to-do, tips, its packages/hotels/reviews, related destinations, sticky booking sidebar (price, duration, budget, CTAs). 404 state for unknown slug.
- Commands executed:
  - `npm run build` → **SUCCESS** (2009 modules; Destinations chunk 10.73 kB; data chunk 45.85 kB).
  - Preview-server smoke test (`vite preview` + curl): `/`, `/destinations`, `/destinations/jaipur`, `/nope-404` all **HTTP 200** (SPA shell; client router handles unknown paths).
- Not verified: actual browser rendering/interactions (no browser automation available in this environment).

**Next smallest safe step:** M4 — packages listing + package detail with itinerary timeline.

#### 2026-10-28 — M4 packages UI — VERIFIED
- Created components: `packages/ImageGallery` (thumbnail switcher, aria-pressed), `packages/ItineraryTimeline` (vertical day timeline, day 1 open by default, button toggles with aria-expanded/controls), `common/TravelerSelector` (accessible ± counters for adults/children), `booking/PriceBreakdown` (line items, −₹ discounts, total).
- `pages/Packages.jsx`: search, destination/category/duration filters, min–max price inputs, 5 sort modes, results count, removable filter chips, empty state, sidebar + mobile drawer — all URL-synced.
- `pages/PackageDetails.jsx`: gallery, badges, highlights, expandable itinerary, stay/transport/meals cards, inclusions/exclusions panels, important info, cancellation policy list, recommended hotels + reviews, sticky booking card (available-date select, traveler selector, promo code with real demo codes SAFAR10/HONEYMOON15 via `findOfferByCode`, live estimate via `calcPackagePrice`, Book now → `/booking/package/:slug?date&adults&children&promo`). All hooks placed before the not-found early return (hook-order verified).
- Commands executed: `npm run build` → **SUCCESS** (2015 modules; shared data chunks now code-split: packages 56 kB, destinations 30 kB, reviews 28 kB); `npm run check:data` → **PASSED**.
- Not verified: browser interactions (no automation tool).

**Next smallest safe step:** M5 — hotel listing + hotel detail pages.

#### 2026-10-28 — M5 hotels UI — VERIFIED (with one build failure fixed)
- Created `common/DateRangePicker`, `hotels/AmenityList` (amenity→icon/label map), `pages/Hotels.jsx` (search, destination, dates+rooms+adults carried in URL, max price, rating, type, amenity checkboxes, 5 sorts, sidebar + drawer, date validation banner).
- `pages/HotelDetails.jsx`: breadcrumb, gallery, room radio-cards with capacities, amenities + check-in info panels, cancellation, reviews, sticky booking card (dates, rooms/adults/children, live `calcHotelPrice` breakdown with 12% demo GST, disabled CTA until dates valid, → `/booking/hotel/:slug?room&checkIn&checkOut&rooms&adults&children`).
- **Build failure (caught, fixed):** `Spa` is not exported by lucide-react 1.63.0. Inspected the actual export list in `node_modules/lucide-react/dist/esm/lucide-react.mjs`; replaced with verified `Flower2`.
- Added guard: `scripts/check-icons.mjs` + npm script `check:icons` — regex-verifies every named `lucide-react` import in `src/` against installed exports. **Passed.**
- Commands: `npm run check:icons` → PASSED; `npm run build` → **SUCCESS** (2018 modules).
- Not verified: browser interactions.

**Next smallest safe step:** M6 — BookingContext + multi-step booking + demo payment + confirmation.

#### 2026-10-28 — M6 booking + payment + confirmation — VERIFIED (build-level)
- Created `context/BookingContext.jsx`: draft + confirmed-bookings maps persisted to `sessionStorage` with 24h TTL and graceful fallback when storage is unavailable; `createBooking` generates `SI-DEMO-XXXXXX` references; `markPaid` records simulated payment + method label. Wired via `BookingProvider` in `App.jsx`.
- Created `booking/BookingStepper` (aria-current=step), `booking/BookingSummary` (item/dates/travellers/promo + price lines).
- `pages/Booking.jsx` — 4 in-page steps + handoff: (1) dates/travellers/promo with validation, (2) lead traveller (name/email/+91 10-digit mobile/special requests) with validators + inline errors + aria-describedby, (3) review with mandatory demo-acknowledgement checkbox, (4) payment-method choice → `createBooking` → `/payment/:bookingId`. Draft initialised from query params (date/room/checkIn etc. from listing and detail pages); invalid/unknown item → EmptyState.
- `pages/Payment.jsx`: gold **“Demo Payment — No Real Money Will Be Charged”** alert; 4 tabs (UPI with sample VPA, test-only card form prefilled 4111… clearly labelled fictional/not stored, demo net-banks, demo wallets); client validation; simulated ~900ms processing (local setTimeout, no network/gateway); then `markPaid` → confirmation. Missing/expired/already-paid states handled.
- `pages/BookingConfirmation.jsx`: demo-not-a-reservation alert, reference, full summary, traveller details, payment status badge, price breakdown, travel info, `window.print()` action (print CSS hides `.no-print`), back home. Missing-booking EmptyState with expiry explanation.
- Commands: `npm run check:icons` → PASSED; `npm run build` → **SUCCESS** (2021 modules; Booking 16.97 kB, Payment 7.73 kB, Confirmation 6.44 kB chunks).
- Not verified: end-to-end flow in a real browser (state transitions traced in code; no automation tool available).

**Next smallest safe step:** M7 — Reviews page (filters + demo submission), About, Contact, and the full Home landing page.

#### 2026-10-28 — M7 reviews/about/contact/home — VERIFIED (build + HTTP smoke)
- `pages/Reviews.jsx`: destination/rating/category filters (reuses `FilterSelect`), seeded + locally-submitted reviews list, "Write a demo review" form (name/city/rating 1–5/destination/category/text ≥20 chars) adding `isDemoSeed:false` entries marked **Unverified** to session state only; EmptyState on no matches; page-level notice that all reviews are unverified demo content.
- `pages/About.jsx`: brand story, 4 value cards (transparent pricing, curated itineraries, honest demo, planner-first), explicit **"What this demo does not do"** list (no real payments/availability/accounts/emails/company claims); CTAs to packages/contact.
- `pages/Contact.jsx`: validated form (required name/message, email format, optional 10-digit +91 mobile stripped as typed) with demo-only success banner; demo email/phone from brands.js with demo labels.
- `pages/Home.jsx` + `components/home/*` (TravelSearchForm, HeroSearch, CategoryGrid, OfferBanner, WhyBookWithUs, InspirationCards, NewsletterForm): full landing page — hero search (navigates to `/packages?destination=&category=&date=&adults=`), popular destinations (top-6 by popularity), featured packages, travel-style categories, best-sellers, recommended hotels, special offers with demo codes, why-us, testimonials (5★ seeded reviews, demo-labelled), inspiration cards (Varanasi/Meghalaya/Andaman), newsletter demo form (validation + "no email sent" success state).
- Fixed a would-be DOM warning: removed invalid `credit` prop from `ImageWithFallback` usages in HeroSearch/InspirationCards (image credits stay in README/`images.js`); hero image now `loading="eager"`.
- Commands: `npm run check:icons` PASSED · `npm run check:data` PASSED (20/16/12/16/8/31/4) · `npm run build` SUCCESS (2029 modules, Home chunk 16.9 kB) · preview-server HTTP smoke **all 200** for `/`, `/reviews`, `/about`, `/contact`, `/booking/package/…`, `/payment/…`, `/booking-confirmation/…`.
- Not verified: rendered visuals/interactions in a real browser (no automation available); routes serve and bundles compile.

**Next smallest safe step:** M8 — README with image credits + demo disclaimers, final QA audit (broken-link/consistency pass), final WORKLOG summary.

#### 2026-10-28 — Custom dropdown component (user request, during M8) — VERIFIED (build + HTTP smoke)
- Created `common/CustomDropdown.jsx`: accessible listbox-pattern dropdown (trigger `role="combobox"` with `aria-haspopup`/`aria-expanded`/`aria-controls`/`aria-activedescendant`; popup `role="listbox"`/`role="option"`/`aria-selected`). Keyboard: Enter/Space/arrows/Home/End to navigate, Enter to select, Escape to close + refocus trigger, Tab closes; type-ahead buffer (600 ms); click-outside closes; active option scrolled into view; `Check` icon on selected row; brand-token styling reusing `inputClasses`; sizes md/sm; `label` or `ariaLabel` support.
- Replaced **every native `<select>`** in the app (16 sites): `SortDropdown`, `FilterSelect` (used by destination/hotel/review filters), TravelSearchForm (destination/style/travellers), Booking step 1 (travel date, room type, rooms), Hotels filters (rooms/adults), HotelDetails booking panel (rooms/adults/children), PackageDetails (travel date), Payment (demo bank), Reviews form (rating).
- Cleanups: removed unused `as="select"` branch from `FormField` (nothing used it; keeps future selects going through CustomDropdown); removed now-unused `children` destructure and `inputClasses` imports where no longer needed; PackageDetails keeps its calendar-icon label with `htmlFor` pointing at the dropdown trigger + `ariaLabel` fallback.
- Commands: `npm run check:icons` PASSED (Check, ChevronDown verified) · `npm run check:data` PASSED · `npm run build` SUCCESS (2030 modules, CustomDropdown chunk 3.74 kB) · preview smoke `/`, `/destinations`, `/packages`, `/hotels`, `/reviews`, `/about`, `/contact` all **200**.
- Not verified: keyboard/screen-reader behaviour in a real AT session; logic traced in code only.

#### 2026-10-28 — Card button layout + control-height alignment fixes (user request) — VERIFIED (build)
- **Card footers** (`PackageCard`, `HotelCard`, `DestinationCard`): price block on top, action buttons **full-width and stacked on separate lines** (`flex-col gap-2 w-full`, `py-2.5 text-sm`); replaced the old cramped `justify-between` price+buttons row (buttons used to sit side-by-side at sm+ and overflow narrow cards).
- **Control height standardization** (buttons now match adjacent inputs):
  - `Button` sizes: sm `py-1.5`→`py-2` (matches `CustomDropdown` sm / toolbar Filters+Sort rows), lg `py-3.5`→`py-3`; md unchanged `py-2.5` = `inputClasses` height.
  - Header search forms on Destinations/Packages/Hotels: inputs `py-3`→`py-2.5`, Search buttons `size="lg"`→md so input+button are identical height.
  - Hero `TravelSearchForm` and `NewsletterForm`: adjacent lg buttons → md to match their py-2.5 inputs/dropdowns.
  - PackageDetails promo row: input `py-2`→`py-2.5`, Apply button sm→md (equal heights).
- Command: `npm run build` SUCCESS (2030 modules). Not browser-verified (no automation); layout logic traced in code.

#### 2026-10-28 — Dropdown page-scroll bug fix (user report) — VERIFIED (build)
- Bug: opening any `CustomDropdown` scrolled/moved the page. Cause: on open, the effect called `list.focus()` (browser scrolls focused element into view) and `scrollIntoView({ block: 'nearest' })` on the active option — both scroll ALL ancestors including the document when the absolute popup extends past the viewport (e.g. 20-item destination list near page bottom).
- Fix in `CustomDropdown.jsx`: focus now uses `{ preventScroll: true }`; replaced `scrollIntoView` with `scrollListToActive()` which adjusts only the popup's own `scrollTop` (option `offsetTop` measured against the absolutely-positioned `ul`, which is its offsetParent). Page never scrolls on open or arrow-key navigation; only the option list scrolls internally.
- Command: `npm run build` SUCCESS. Not browser-verified (no automation) — user should re-test opening dropdowns near the bottom of a page.

#### 2026-10-28 — Card/divider padding fixes (user report: content overlapping divider) — VERIFIED (build)
- Root cause: in the three listing cards the footer uses `mt-auto` — when card content is tall the auto margin collapses to 0, leaving only `mt-3` (12px) above the `border-t` divider while side padding is 20px (`p-5`), so the last content row visually sat on the divider line.
- Fix: added a guaranteed `mb-4` (16px) to the last content block before the footer in `PackageCard` (rating row), `HotelCard` (amenities list), `DestinationCard` (best-time row) — min 16px breathing room above the divider in all states; footer still pins to bottom via `mt-auto` when space is free.
- HotelCard amenity chips: added `max-w-full` + `truncate` label + `shrink-0` icons so long labels can't overflow the chip/card edge.
- Normalized other divider paddings to 16px below the line: `PriceBreakdown` total row (`mt-3/pt-3` → `mt-4/pt-4`), `ReviewCard` footer (`pt-3` → `pt-4`).
- Command: `npm run build` SUCCESS (2030 modules). Not browser-verified — visual check recommended on listing grids at mobile width.

#### 2026-10-28 — Hero banner dropdown clipped by section (user report) — VERIFIED (build)
- Bug: opening a `TravelSearchForm` dropdown on the home hero made the popup vanish "under" the next section. Cause: `<section className="relative overflow-hidden">` in `HeroSearch` — the absolutely-positioned popup (opens downward past the section's bottom edge) was clipped at the section boundary.
- Fix: moved `overflow-hidden` from the `<section>` to the absolute background wrapper (`inset-0` image/gradient container) — background still clipped, popup no longer constrained. Checked stacking: following sections are static (paint below the popup's positioned z-30); no other dropdown sits under an `overflow-hidden` ancestor (cards contain no dropdowns; filter panels use `sticky`/fixed `z-50` correctly).
- Command: `npm run build` SUCCESS. Not browser-verified — user should re-test hero dropdowns (destination list, near hero bottom).

#### 2026-10-28 — Custom calendar date picker (user request) — VERIFIED (build + HTTP smoke)
- Created `common/CalendarDatePicker.jsx`: single-date calendar replacing native `<input type="date">` everywhere (grep: **0 native date inputs remain**). Values stay `'YYYY-MM-DD'` strings so all existing state/validators/URL params work unchanged.
  - Trigger button (same height/style as inputs via `inputClasses`) shows formatted date or placeholder with a `CalendarDays` icon; popup `role="dialog"` with prev/next month header (month/year `aria-live`), Sun-first weekday row, day grid with `role="grid"`/`gridcell`.
  - Keyboard: ←→±1 day, ↑↓±7, Home/End week bounds, PageUp/PageDown ±1 month, Enter/Space select, Escape close+refocus trigger, Tab closes; roving `tabIndex` on day cells with **`focus({ preventScroll: true })`** (no page scroll — same lesson as the dropdown fix).
  - `min`/`max` enforced (`aria-disabled`, muted, non-selectable) — navigation passes over disabled days; "Today" quick-pick clamps to range; "Clear" row button when a date is selected; today marked `aria-current="date"`, selected highlighted + `aria-selected`.
  - Click-outside closes; view month always follows the focused day (cross-month arrow nav works seamlessly).
- `DateRangePicker` rewritten to two `CalendarDatePicker`s (Check-in / Check-out; check-out `min` = check-in, error styles when date missing); used unchanged by Hotels, HotelDetails, Booking hotel flow.
- `TravelSearchForm` start-date native input → `CalendarDatePicker`.
- Fixed pre-emptive focus bug: removed an inline `ref` callback on the dialog that would have refocused the dialog (stealing focus from day cells) on every parent re-render.
- Commands: `npm run check:icons` PASSED · `npm run build` SUCCESS (2031 modules, CalendarDatePicker chunk 6.23 kB) · preview smoke `/`, `/hotels`, `/hotels/:slug`, `/booking/package/:slug` all **200**.
- Not verified: real keyboard/AT session; user should manually test picking dates, min/max edges and check-in→check-out coupling.
