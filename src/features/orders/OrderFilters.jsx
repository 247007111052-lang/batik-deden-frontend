import { RotateCcw } from 'lucide-react'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import { titleCase } from '@/utils/format'

/**
 * Purpose: kolom pencarian dan filter pesanan.
 * Contract: openapi `GET /orders` (q, motif, customerCity, from, to); api-notes §2.
 */
export default function OrderFilters({ filters, motifs, cities, hasFilters, onChange, onReset }) {
  const handleChange = (event) => onChange({ ...filters, [event.target.name]: event.target.value })

  return (
    <div className="card space-y-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Field label="Cari" name="q" type="search" maxLength={100} placeholder="Motif atau asal" value={filters.q} onChange={handleChange} className="col-span-2 lg:col-span-1" />
        <Field label="Motif" id="filter-motif" name="motif" as="select" value={filters.motif} onChange={handleChange} className="col-span-2 sm:col-span-1">
          <option value="">Semua motif</option>
          {motifs.map((motif) => (
            <option key={motif} value={motif}>
              {titleCase(motif)}
            </option>
          ))}
        </Field>
        {/* Server mencocokkan persis, jadi filter baru berjalan setelah kota dipilih dari saran. */}
        <Field label="Daerah" id="filter-city" name="customerCity" list="filter-city-options" placeholder="Pilih kota dari saran" value={filters.customerCity} onChange={handleChange} className="col-span-2 sm:col-span-1" />
        <datalist id="filter-city-options">
          {cities.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
        <Field label="Dari tanggal" name="from" type="date" value={filters.from} onChange={handleChange} />
        <Field label="Sampai tanggal" name="to" type="date" value={filters.to} onChange={handleChange} />
      </div>
      {hasFilters && (
        <Button variant="ghost" icon={RotateCcw} onClick={onReset}>
          Atur ulang filter
        </Button>
      )}
    </div>
  )
}
