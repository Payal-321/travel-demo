// Helper script (not part of the app bundle).
// Queries Wikimedia Commons API for representative photos, picks the first
// JPG/PNG file result, and prints a JSON map with verified thumbnail URLs.
// Usage: node scripts/fetch-images.mjs

const queries = {
  'jaipur': 'Hawa Mahal Jaipur',
  'udaipur': 'Lake Pichola Udaipur',
  'jaisalmer': 'Jaisalmer Fort',
  'manali': 'Solang Valley Manali',
  'shimla': 'Shimla Himachal',
  'kashmir': 'Dal Lake Srinagar shikara',
  'rishikesh': 'Laxman Jhula Rishikesh',
  'varanasi': 'Dashashwamedh Ghat Varanasi',
  'goa': 'Palolem beach Goa',
  'kerala': 'Kerala backwaters houseboat',
  'munnar': 'Munnar tea plantation',
  'ooty': 'Ooty Nilgiri railway',
  'coorg': 'Coorg coffee plantation Karnataka',
  'darjeeling': 'Darjeeling Himalayan railway',
  'meghalaya': 'Double Decker Living Root Bridge Meghalaya',
  'sikkim': 'Gurudongmar Lake Sikkim',
  'andaman': 'Radhanagar beach Andaman',
  'hampi': 'Hampi Virupaksha temple',
  'agra': 'Taj Mahal Agra',
  'rann-of-kutch': 'Rann of Kutch white desert',
  'hotel-heritage': 'heritage hotel Rajasthan courtyard',
  'hotel-beach': 'beach resort Goa',
  'hotel-luxury': 'luxury hotel lobby India',
  'hotel-houseboat': 'Kerala houseboat interior',
  'hotel-mountain': 'mountain resort Himachal',
  'hotel-city': 'hotel room interior India',
  'package-honeymoon': 'couple boat backwaters Kerala',
  'package-wildlife': 'tiger Ranthambore',
  'package-adventure': 'river rafting Rishikesh',
  'package-spiritual': 'Golden Temple Amritsar',
}

async function fetchImage(term) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: term,
    gsrlimit: '8',
    gsrnamespace: '6',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '1200',
    format: 'json',
    origin: '*',
  })
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': 'SafarIndiaDemo/1.0 (demo project; contact: demo@example.com)' },
  })
  if (!res.ok) return { error: `HTTP ${res.status}` }
  const data = await res.json()
  const pages = data.query?.pages ? Object.values(data.query.pages) : []
  for (const page of pages) {
    const info = page.imageinfo?.[0]
    if (!info) continue
    const url = info.thumburl || info.url
    if (!/\.(jpe?g|png)(\?|$)/i.test(url)) continue
    // Verify the thumbnail actually serves an image.
    try {
      const head = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': 'SafarIndiaDemo/1.0' } })
      if (!head.ok) continue
      const type = head.headers.get('content-type') || ''
      if (!type.startsWith('image/')) continue
    } catch {
      continue
    }
    const meta = info.extmetadata || {}
    const strip = (html) => String(html || '').replace(/<[^>]*>/g, '').trim()
    return {
      url,
      title: page.title,
      artist: strip(meta.Artist?.value).slice(0, 80),
      license: strip(meta.LicenseShortName?.value),
      page: info.descriptionurl,
    }
  }
  return { error: 'no usable image found' }
}

const out = {}
for (const [key, term] of Object.entries(queries)) {
  out[key] = await fetchImage(term)
  process.stderr.write(`${key}: ${out[key].error || 'ok'}\n`)
  await new Promise((r) => setTimeout(r, 250))
}
console.log(JSON.stringify(out, null, 2))
