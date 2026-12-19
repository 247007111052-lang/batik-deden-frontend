/**
 * Purpose: kartu berjudul untuk grafik dashboard. `action` = kontrol opsional di kanan judul.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function ChartCard({ title, action, children }) {
  return (
    <section className="card">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}
