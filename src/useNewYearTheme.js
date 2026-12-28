import { useEffect, useState } from 'react'

// Midnight in New York, when January 1 ends.
const end = Date.parse('2027-01-02T00:00:00-05:00')
const isActive = () => Date.now() < end

export default function useNewYearTheme() {
  const [active, setActive] = useState(isActive)
  useEffect(() => {
    let timer
    function sync() {
      clearTimeout(timer)
      const remaining = end - Date.now()
      setActive(remaining > 0)
      if (remaining > 0) timer = setTimeout(sync, Math.min(remaining, 86400000))
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [])
  return active
}
