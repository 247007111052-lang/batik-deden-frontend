const numberFormat = new Intl.NumberFormat('id-ID')
const monthFormat = new Intl.DateTimeFormat('id-ID', { month: 'short', year: '2-digit' })

/** Purpose: angka format Indonesia (2140 -> 2.140). Contract: tidak diatur kontrak (khusus tampilan). */
export const formatNumber = (value) => numberFormat.format(value)

/** Purpose: `share` dari API (0 sampai 1) -> '16,8%'. Contract: api-notes §1 (`share`). */
export const formatPercent = (share) => `${(share * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%`

/**
 * Purpose: '2026-06-08' -> '08/06/2026' (tanpa Date agar tidak terpengaruh zona waktu).
 * Contract: api-notes §1 (tanggal YYYY-MM-DD).
 */
export const formatDate = (iso) => iso.split('-').reverse().join('/')

/** Purpose: '2026-06' -> 'Jun 26'. Contract: api-notes §1 (bulan YYYY-MM). */
export const formatMonth = (yearMonth) => monthFormat.format(new Date(`${yearMonth}-01T00:00:00`))

/**
 * Purpose: 'garis besar' -> 'Garis Besar', untuk tampilan dan ejaan motif baru.
 * Contract: api-notes §2: server juga menormalisasi motif dan asal menjadi Title Case.
 */
export const titleCase = (text = '') => text.replace(/(^|\s)\p{L}/gu, (match) => match.toUpperCase())

/**
 * Purpose: tanggal hari ini menurut Asia/Jakarta, untuk batas tanggal pesanan.
 * Contract: api-notes §1 (zona Asia/Jakarta) dan §2 (tanggal tidak boleh melewati hari ini).
 */
export const todayISO = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
