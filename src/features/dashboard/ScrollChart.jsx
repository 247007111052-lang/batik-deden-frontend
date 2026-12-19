// Lebar minimal tiap titik data; cukup untuk satu label sumbu (mis. "Jan 26") tanpa terlewat.
const POINT_WIDTH = 56

/**
 * Purpose: membungkus grafik supaya di layar sempit tidak terpotong: grafik tetap utuh dan bisa digeser ke samping.
 * Di layar lebar grafik memenuhi kartu seperti biasa.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function ScrollChart({ points, children }) {
  return (
    <div className="overflow-x-auto">
      <div style={{ minWidth: points * POINT_WIDTH }}>{children}</div>
    </div>
  )
}
