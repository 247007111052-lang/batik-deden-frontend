import { Pencil, Trash2 } from 'lucide-react'
import { Skeleton } from '@/components/ui/Skeleton'
import { formatDate, formatNumber, titleCase } from '@/utils/format'
import { toneFor } from '@/utils/tone'

const SKELETON_ROWS = 10 // sama dengan jumlah baris per halaman

/** Purpose: baris tiruan selama data dimuat; kolomnya sama dengan baris asli supaya tabel tidak melompat. */
function SkeletonRows() {
  return Array.from({ length: SKELETON_ROWS }, (_, index) => (
    <tr key={index}>
      <td data-label="No">
        <Skeleton className="h-4 w-6" />
      </td>
      <td data-label="Tanggal">
        <Skeleton className="h-4 w-24" />
      </td>
      <td data-label="Motif">
        <Skeleton className="h-6 w-24 rounded-full" />
      </td>
      <td data-label="Jumlah Potong" className="num">
        <Skeleton className="mx-auto h-4 w-10" />
      </td>
      <td data-label="Asal Pelanggan">
        <Skeleton className="h-4 w-28" />
      </td>
      <td data-label="Aksi">
        <div className="flex justify-end gap-1 md:justify-center">
          <Skeleton className="size-11 rounded-full" />
          <Skeleton className="size-11 rounded-full" />
        </div>
      </td>
    </tr>
  ))
}

/**
 * Purpose: tabel riwayat pesanan. `startNumber` = nomor urut baris pertama pada halaman ini; `loading` menampilkan baris skeleton.
 * Contract: openapi skema `Order`.
 */
export default function OrderTable({ orders = [], loading = false, startNumber = 1, onEdit, onDelete }) {
  return (
    <table className="data-table" aria-busy={loading}>
      {loading && <caption className="sr-only">Memuat data...</caption>}
      <thead>
        <tr>
          <th className="fit lg:w-[11%]">No</th>
          <th className="fit lg:w-[17.5%]">Tanggal</th>
          <th className="fit lg:w-[13%]">Motif</th>
          <th className="fit num lg:w-[23%]">Jumlah Potong</th>
          <th className="whitespace-nowrap lg:w-[15%]">Asal Pelanggan</th>
          <th className="fit lg:w-[20.5%]">
            <span className="sr-only">Aksi</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {loading && <SkeletonRows />}
        {!loading && orders.map((order, index) => {
          const motif = titleCase(order.motif)
          return (
            <tr key={order.id}>
              <td data-label="No">{startNumber + index}</td>
              <td data-label="Tanggal">{formatDate(order.orderDate)}</td>
              <td data-label="Motif">
                <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${toneFor(motif)}`}>{motif}</span>
              </td>
              <td data-label="Jumlah Potong" className="num">
                {formatNumber(order.quantity)}
              </td>
              <td data-label="Asal Pelanggan">{order.customerCity}</td>
              <td data-label="Aksi">
                <div className="flex justify-end gap-1 md:justify-center">
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon rounded-full"
                    aria-label={`Ubah pesanan ${motif} tanggal ${formatDate(order.orderDate)}`}
                    onClick={() => onEdit(order)}
                  >
                    <Pencil className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon rounded-full text-danger hover:bg-red-50"
                    aria-label={`Hapus pesanan ${motif} tanggal ${formatDate(order.orderDate)}`}
                    onClick={() => onDelete(order)}
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                </div>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
