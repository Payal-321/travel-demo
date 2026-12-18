import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

// Syncs listing-page filter state with URL query params so filters are shareable.
export default function useQueryState(defaults) {
  const [searchParams, setSearchParams] = useSearchParams()

  const state = useMemo(() => {
    const result = { ...defaults }
    for (const key of Object.keys(defaults)) {
      const value = searchParams.get(key)
      if (value !== null && value !== '') result[key] = value
    }
    return result
  }, [searchParams, defaults])

  const setParams = useCallback(
    (updates, { replace = false } = {}) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [key, value] of Object.entries(updates)) {
            if (value === undefined || value === null || value === '' || value === defaults[key]) {
              next.delete(key)
            } else {
              next.set(key, String(value))
            }
          }
          return next
        },
        { replace },
      )
    },
    [setSearchParams, defaults],
  )

  const setParam = useCallback(
    (key, value, options) => setParams({ [key]: value }, options),
    [setParams],
  )

  const reset = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: false })
  }, [setSearchParams])

  return { state, setParam, setParams, reset }
}
