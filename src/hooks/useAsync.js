import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '@/services/errors'

/**
 * Purpose: menjalankan fungsi async saat `deps` berubah (status memuat, data, error, dan muat ulang).
 * `data` tetap menampilkan hasil lama selama memuat ulang; `error` berisi pesan siap tampil.
 * Contract: tidak diatur kontrak.
 */
export default function useAsync(load, deps) {
  const [state, setState] = useState({ data: null, loading: true, error: '' })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let ignore = false
    setState((current) => ({ ...current, loading: true, error: '' }))
    load()
      .then((data) => !ignore && setState({ data, loading: false, error: '' }))
      .catch((error) => !ignore && setState({ data: null, loading: false, error: getErrorMessage(error) }))
    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, version])

  const reload = useCallback(() => setVersion((current) => current + 1), [])
  return { ...state, reload }
}
