import { useState } from 'react'
import { Plus, Upload } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Button from '@/components/ui/Button'
import DataState from '@/components/ui/DataState'
import Pager from '@/components/ui/Pager'
import DeleteOrderModal from '@/features/orders/DeleteOrderModal'
import ImportModal from '@/features/orders/ImportModal'
import OrderFilters from '@/features/orders/OrderFilters'
import OrderFormModal from '@/features/orders/OrderFormModal'
import OrderTable from '@/features/orders/OrderTable'
import useAsync from '@/hooks/useAsync'
import useDebounce from '@/hooks/useDebounce'
import { getOrderOptions, listOrders } from '@/services/orderService'

const PER_PAGE = 10
const NO_FILTERS = { q: '', motif: '', customerCity: '', from: '', to: '' }

/**
 * Purpose: halaman data pesanan: cari, filter, tambah, ubah, hapus, dan impor.
 * Contract: openapi `GET /orders` dan `GET /orders/options`; api-notes §2.
 */
export default function OrdersPage() {
  const [filters, setFilters] = useState(NO_FILTERS)
  const [page, setPage] = useState(1)
  const [formOrder, setFormOrder] = useState(undefined) // undefined = tertutup, null = pesanan baru, objek = ubah
  const [deletingOrder, setDeletingOrder] = useState(null)
  const [importOpen, setImportOpen] = useState(false)

  const applied = useDebounce(filters)
  const hasFilters = Object.values(filters).some(Boolean)

  // Filter baru kembali ke halaman 1. Diatur saat render (bukan di effect) agar server hanya dipanggil sekali.
  const [pageFilters, setPageFilters] = useState(applied)
  if (pageFilters !== applied) {
    setPageFilters(applied)
    setPage(1)
  }

  const options = useAsync(getOrderOptions, [])
  const motifs = options.data?.motifs ?? []
  const cities = options.data?.customerCities ?? []

  // Contract: api-notes §2: `customerCity` cocok persis, jadi hanya kota dari saran yang dikirim, bukan teks setengah jadi.
  const typedCity = applied.customerCity.trim().toLowerCase()
  const customerCity = cities.find((city) => city.toLowerCase() === typedCity) ?? ''
  const query = JSON.stringify({ ...applied, customerCity })

  const orders = useAsync(() => {
    if (applied.from && applied.to && applied.from > applied.to) {
      return Promise.reject(new Error('Tanggal mulai tidak boleh setelah tanggal akhir.'))
    }
    return listOrders({ ...applied, customerCity, page, limit: PER_PAGE })
  }, [query, page])
  // Motif dan daerah baru ikut muncul di saran setelah data berubah.
  const refresh = () => {
    orders.reload()
    options.reload()
  }

  const emptyMessage = hasFilters
    ? { title: 'Tidak ada hasil', hint: 'Coba ubah kata kunci atau filter.' }
    : { title: 'Belum ada data pesanan', hint: 'Tambah pesanan atau impor dari file CSV/Excel.' }

  return (
    <div className="space-y-6">
      <PageHeader title="Data Pesanan" description="Riwayat pesanan batik. Cari dan filter untuk menemukan pesanan tertentu.">
        <Button variant="accent" icon={Plus} onClick={() => setFormOrder(null)}>
          Tambah pesanan
        </Button>
        <Button variant="soft" icon={Upload} onClick={() => setImportOpen(true)}>
          Impor CSV/Excel
        </Button>
      </PageHeader>

      <OrderFilters
        filters={filters}
        motifs={motifs}
        cities={cities}
        hasFilters={hasFilters}
        onChange={setFilters}
        onReset={() => setFilters(NO_FILTERS)}
      />

      <div className="card overflow-hidden p-0">
        {/* Skeleton tampil di setiap pemuatan (pindah halaman, filter), bukan hanya saat pertama; jadi redupnya DataState dimatikan. */}
        <DataState
          state={{ ...orders, loading: false }}
          skeleton={<OrderTable loading />}
          isEmpty={({ total }) => total === 0}
          empty={emptyMessage}
        >
          {({ items, total, page: current }) => (
            <>
              <div className="overflow-x-auto">
                <OrderTable
                  loading={orders.loading}
                  orders={items}
                  startNumber={(current - 1) * PER_PAGE + 1}
                  onEdit={setFormOrder}
                  onDelete={setDeletingOrder}
                />
              </div>
              <Pager page={current} pageCount={Math.ceil(total / PER_PAGE)} total={total} perPage={PER_PAGE} onChange={setPage} />
            </>
          )}
        </DataState>
      </div>

      <OrderFormModal
        open={formOrder !== undefined}
        order={formOrder ?? null}
        motifs={motifs}
        cities={cities}
        onClose={() => setFormOrder(undefined)}
        onSaved={refresh}
      />
      <DeleteOrderModal order={deletingOrder} onClose={() => setDeletingOrder(null)} onDeleted={refresh} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} onImported={refresh} />
    </div>
  )
}
