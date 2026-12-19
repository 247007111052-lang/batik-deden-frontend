import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from './Button'

/** Purpose: navigasi halaman daftar pesanan. Contract: openapi skema `PaginationMeta`. */
export default function Pager({ page, pageCount, total, perPage, onChange }) {
  const first = (page - 1) * perPage + 1
  const last = Math.min(page * perPage, total)

  return (
    <div className="flex flex-col items-center justify-between gap-3 px-4 py-3 text-sm text-muted sm:flex-row">
      <p>
        Menampilkan {first}-{last} dari {total} pesanan
      </p>
      <div className="flex items-center gap-2">
        <Button variant="soft" icon={ChevronLeft} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Halaman sebelumnya" className="btn-icon" />
        <span>
          Halaman {page} dari {pageCount}
        </span>
        <Button variant="soft" icon={ChevronRight} disabled={page >= pageCount} onClick={() => onChange(page + 1)} aria-label="Halaman berikutnya" className="btn-icon" />
      </div>
    </div>
  )
}
