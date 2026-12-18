// Data integrity check for local demo data. Run: npm run check:data
import { destinations, getDestinationBySlug } from '../src/data/destinations.js'
import { packages, getPackageBySlug } from '../src/data/packages.js'
import { hotels, getHotelBySlug } from '../src/data/hotels.js'
import { seededReviews } from '../src/data/reviews.js'
import { travelCategories } from '../src/data/travelCategories.js'
import { images } from '../src/data/images.js'
import { offers } from '../src/data/offers.js'

const problems = []
const fail = (msg) => problems.push(msg)

// --- uniqueness -----------------------------------------------------------
for (const [list, name, key] of [
  [destinations, 'destination', 'slug'],
  [packages, 'package', 'slug'],
  [hotels, 'hotel', 'slug'],
  [seededReviews, 'review', 'id'],
  [offers, 'offer', 'id'],
]) {
  const seen = new Set()
  for (const item of list) {
    const value = item[key]
    if (!value) fail(`${name} missing ${key}: ${JSON.stringify(item).slice(0, 60)}`)
    if (seen.has(value)) fail(`duplicate ${name} ${key}: ${value}`)
    seen.add(value)
  }
}

// --- image keys exist -----------------------------------------------------
const imageKeys = new Set(Object.keys(images))
const checkImage = (url, context) => {
  if (!url) fail(`missing image: ${context}`)
  else if (!url.startsWith('https://')) fail(`image not https: ${context} -> ${url}`)
}
for (const d of destinations) checkImage(d.image, `destination ${d.slug}`)
for (const p of packages) {
  checkImage(p.coverImage, `package ${p.slug} cover`)
  for (const g of p.gallery || []) checkImage(g.src, `package ${p.slug} gallery`)
}
for (const h of hotels) {
  checkImage(h.image, `hotel ${h.slug}`)
  for (const g of h.gallery || []) checkImage(g.src, `hotel ${h.slug} gallery`)
}

// --- cross references -----------------------------------------------------
const categorySlugs = new Set(travelCategories.map((c) => c.slug))
for (const p of packages) {
  if (!getDestinationBySlug(p.destinationSlug)) fail(`package ${p.slug}: unknown destination ${p.destinationSlug}`)
  if (!categorySlugs.has(p.category)) fail(`package ${p.slug}: unknown category ${p.category}`)
  for (const c of p.categories) {
    if (!categorySlugs.has(c)) fail(`package ${p.slug}: unknown category in list ${c}`)
  }
  if (!getPackageBySlug(p.slug)) fail(`package lookup broken: ${p.slug}`)
  // itinerary continuity
  p.itinerary.forEach((day, i) => {
    if (day.day !== i + 1) fail(`package ${p.slug}: itinerary day numbering broken at index ${i}`)
  })
  if (p.itinerary.length !== p.durationDays) {
    fail(`package ${p.slug}: ${p.itinerary.length} itinerary days but durationDays=${p.durationDays}`)
  }
  if (!p.availableDates?.length) fail(`package ${p.slug}: no available dates`)
  if (p.pricePerPerson <= 0) fail(`package ${p.slug}: invalid price`)
  if (p.rating < 1 || p.rating > 5) fail(`package ${p.slug}: rating out of range`)
}
for (const h of hotels) {
  if (!getDestinationBySlug(h.destinationSlug)) fail(`hotel ${h.slug}: unknown destination ${h.destinationSlug}`)
  if (!getHotelBySlug(h.slug)) fail(`hotel lookup broken: ${h.slug}`)
  if (!h.rooms?.length) fail(`hotel ${h.slug}: no rooms`)
  for (const room of h.rooms || []) {
    if (room.pricePerNight <= 0) fail(`hotel ${h.slug} room ${room.id}: invalid price`)
  }
  if (h.rating < 1 || h.rating > 5) fail(`hotel ${h.slug}: rating out of range`)
}
for (const d of destinations) {
  if (!['budget', 'moderate', 'premium'].includes(d.budgetLevel)) fail(`destination ${d.slug}: bad budgetLevel`)
  if (!d.travelTypes.every((t) => categorySlugs.has(t))) fail(`destination ${d.slug}: unknown travelType`)
}
for (const r of seededReviews) {
  if (r.destinationSlug && !getDestinationBySlug(r.destinationSlug)) fail(`review ${r.id}: unknown destination ${r.destinationSlug}`)
  if (r.packageSlug && !getPackageBySlug(r.packageSlug)) fail(`review ${r.id}: unknown package ${r.packageSlug}`)
  if (r.hotelSlug && !getHotelBySlug(r.hotelSlug)) fail(`review ${r.id}: unknown hotel ${r.hotelSlug}`)
  if (r.rating < 1 || r.rating > 5) fail(`review ${r.id}: rating out of range`)
}

// --- coverage sanity ------------------------------------------------------
const categoriesWithPackages = new Set(packages.flatMap((p) => p.categories))
for (const c of travelCategories) {
  if (!categoriesWithPackages.has(c.slug)) fail(`category without any package: ${c.slug}`)
}
for (const season of ['winter', 'summer', 'monsoon']) {
  if (!destinations.some((d) => d.seasons.includes(season))) fail(`no destination tagged for season ${season}`)
}
for (const region of ['North India', 'South India', 'East India', 'West India', 'Northeast India']) {
  if (!destinations.some((d) => d.region === region)) fail(`no destination in region ${region}`)
}

// --- report ---------------------------------------------------------------
console.log(`destinations: ${destinations.length}`)
console.log(`packages:     ${packages.length}`)
console.log(`hotels:       ${hotels.length}`)
console.log(`reviews:      ${seededReviews.length}`)
console.log(`categories:   ${travelCategories.length}`)
console.log(`images:       ${imageKeys.size}`)
console.log(`offers:       ${offers.length}`)
if (problems.length) {
  console.error(`\n${problems.length} PROBLEM(S):`)
  for (const p of problems) console.error(` - ${p}`)
  process.exit(1)
}
console.log('\nAll data integrity checks passed.')
