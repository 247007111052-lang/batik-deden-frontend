import { AlertCircle, Inbox } from 'lucide-react'
import Button from './Button'
import { BlockSkeleton } from './Skeleton'

/**
 * Purpose: menampilkan skeleton / error / kosong dari hasil useAsync, lalu `children(data)` bila ada data.
 * `isEmpty(data)` menentukan kondisi kosong; `empty` berisi { title, hint }; `skeleton` = kerangka saat memuat.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function DataState({
  state,
  isEmpty,
  empty,
  skeleton = <BlockSkeleton />,
  errorTitle = 'Data tidak dapat dimuat',
  children,
}) {
  const { data, loading, error, reload } = state

  if (error) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 px-4 py-10 text-center">
        <AlertCircle className="size-8 text-danger" aria-hidden />
        <div>
          <p className="font-medium">{errorTitle}</p>
          <p className="mt-1 text-sm text-muted">{error}</p>
        </div>
        <Button variant="soft" onClick={reload}>
          Coba lagi
        </Button>
      </div>
    )
  }

  if (!data) return skeleton

  if (isEmpty?.(data)) {
    return (
      <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-glacier-100">
          <Inbox className="size-7 text-waters-500" aria-hidden />
        </span>
        <p className="font-medium">{empty.title}</p>
        {empty.hint && <p className="text-sm text-muted">{empty.hint}</p>}
      </div>
    )
  }

  return <div className={loading ? 'opacity-60 transition-opacity' : 'transition-opacity'}>{children(data)}</div>
}
