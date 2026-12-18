// Rebuilds src/data/images.js using previously verified URLs (scripts/images-result.json
// and scripts/images-extra.json) and re-fetches credit metadata from the Commons API
// with 429 backoff. Node writes the file directly (no shell redirection, preserves UTF-8).
import fs from 'node:fs'

const main = JSON.parse(fs.readFileSync('scripts/images-result.json', 'utf8'))
const extra = JSON.parse(fs.readFileSync('scripts/images-extra.json', 'utf8'))
main['hotel-heritage'] = extra['hotel-heritage2']
main['hotel-city'] = extra['hotel-city2']
main['hotel-mountain'] = extra['hotel-mountain2']
main['hotel-room'] = extra['hotel-room']

const searchTerms = {
  jaipur: 'Hawa Mahal Jaipur',
  udaipur: 'Lake Pichola Udaipur',
  jaisalmer: 'Jaisalmer Fort',
  manali: 'Solang Valley Manali',
  shimla: 'Shimla Himachal',
  kashmir: 'Dal Lake Srinagar shikara',
  rishikesh: 'Laxman Jhula Rishikesh',
  varanasi: 'Dashashwamedh Ghat Varanasi',
  goa: 'Palolem beach Goa',
  kerala: 'Kerala backwaters houseboat',
  munnar: 'Munnar tea plantation',
  ooty: 'Ooty Nilgiri railway',
  coorg: 'Coorg coffee plantation Karnataka',
  darjeeling: 'Darjeeling Himalayan railway',
  meghalaya: 'Double Decker Living Root Bridge Meghalaya',
  sikkim: 'Gurudongmar Lake Sikkim',
  andaman: 'Radhanagar beach Andaman',
  hampi: 'Hampi Virupaksha temple',
  agra: 'Taj Mahal Agra',
  'rann-of-kutch': 'Rann of Kutch white desert',
  'hotel-heritage': 'Rambagh Palace Jaipur interior',
  'hotel-beach': 'Taj Fort Aguada Beach Resort Hotel Goa',
  'hotel-luxury': 'India Udaipur central courtyard hotel',
  'hotel-houseboat': 'Kerala Houseboat Breakfast',
  'hotel-mountain': 'Manali hotel snow mountains',
  'hotel-city': 'Taj Mahal Palace Hotel Mumbai',
  'hotel-room': 'hotel bedroom interior bed',
  'package-honeymoon': 'Kumarakom Kerala',
  'package-wildlife': 'tiger Ranthambore',
  'package-adventure': 'rafting Ganga Rishikesh',
  'package-spiritual': 'Golden Temple Amritsar',
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function fetchJson(url, attempts = 5) {
  for (let i = 0; i < attempts; i += 1) {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'SafarIndiaDemoDemo/1.0 (demo project)' },
    })
    if (res.status === 429) {
      await sleep(6000 * (i + 1))
      continue
    }
    if (!res.ok) return null
    return res.json()
  }
  return null
}

function pickCredit(data, targetUrl) {
  const pages = data?.query?.pages ? Object.values(data.query.pages) : []
  for (const page of pages) {
    const info = page.imageinfo?.[0]
    if (!info) continue
    const url = (info.thumburl || info.url).split('?')[0]
    if (url !== targetUrl) continue
    const meta = info.extmetadata || {}
    const strip = (h) =>
      String(h || '')
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    const title = page.title.replace(/^File:/, '')
    return [title, strip(meta.Artist?.value).slice(0, 80), strip(meta.LicenseShortName?.value)]
      .filter(Boolean)
      .join(' — ')
  }
  return null
}

const lines = [
  '// Verified image URLs (Wikimedia Commons). Fetched and HTTP-checked via scripts/fetch-images.mjs.',
  '// Attribution and licenses are listed in README.md (Image credits).',
  '',
  'export const images = {',
]
let failures = 0

for (const [key, entry] of Object.entries(main)) {
  const url = entry?.url ? entry.url.split('?')[0] : null
  if (!url) {
    console.error(`MISSING URL: ${key}`)
    failures += 1
    continue
  }
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: searchTerms[key] || key,
    gsrlimit: '8',
    gsrnamespace: '6',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '1200',
    format: 'json',
  })
  const data = await fetchJson(`https://commons.wikimedia.org/w/api.php?${params}`)
  await sleep(1500)
  const credit = pickCredit(data, url)
  if (!credit) {
    console.error(`NO CREDIT MATCH: ${key}`)
    failures += 1
  }
  lines.push(
    `  ${JSON.stringify(key)}: {`,
    `    url: ${JSON.stringify(url)},`,
    `    credit: ${JSON.stringify(credit || 'Wikimedia Commons contributor')},`,
    '  },',
  )
  process.stderr.write(`${key}: ${credit ? 'ok' : 'credit missing'}\n`)
}

lines.push('}', '', 'export default images')
fs.writeFileSync('src/data/images.js', lines.join('\n') + '\n')
console.log(`written: ${Object.keys(main).length} entries, ${failures} problems`)
