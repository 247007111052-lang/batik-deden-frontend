import { useEffect, useState } from 'react'

/** Purpose: menunda perubahan nilai agar server tidak dipanggil di setiap ketikan. Contract: tidak diatur kontrak. */
export default function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
