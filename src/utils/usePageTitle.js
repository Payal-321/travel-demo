import { useEffect } from 'react'

function setMetaContent(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const match = selector.match(/meta\[name="(.+)"\]|meta\[property="(.+)"\]/)
    if (match) el.setAttribute(match[1] ? 'name' : 'property', match[1] || match[2])
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export default function usePageTitle(title, description) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title ? `${title} | Safar India` : 'Safar India — Demo Travel Booking'
    if (description) {
      setMetaContent('meta[name="description"]', 'content', description)
      setMetaContent('meta[property="og:title"]', 'content', document.title)
      setMetaContent('meta[property="og:description"]', 'content', description)
    }
    return () => {
      document.title = previousTitle
    }
  }, [title, description])
}
