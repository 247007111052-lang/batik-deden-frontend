import { formatMonth } from './format'

// Contract: api-notes §1: periode berupa bulan `YYYY-MM` atau minggu ISO `YYYY-Www` (Senin sampai Minggu).
const MONTH_NAME = new Intl.DateTimeFormat('id-ID', { month: 'short', timeZone: 'UTC' })
const toDate = (iso) => new Date(`${iso}T00:00:00Z`)
const toIso = (date) => date.toISOString().slice(0, 10)
/**
 * Purpose: menggeser tanggal 'YYYY-MM-DD' sebanyak `count` hari.
 * Contract: tidak diatur kontrak (bantu hitung periode).
 */
export const addDays = (iso, count) => toIso(new Date(toDate(iso).getTime() + count * 864e5))
const weekday = (iso) => (toDate(iso).getUTCDay() + 6) % 7 // 0 = Senin

/**
 * Purpose: tanggal Senin dari minggu ISO. 4 Januari selalu berada di minggu ke-1.
 * Contract: api-notes §1 (minggu ISO).
 */
function mondayOf(week) {
  const [year, number] = week.split('-W').map(Number)
  const jan4 = `${year}-01-04`
  return addDays(jan4, (number - 1) * 7 - weekday(jan4))
}

/** Purpose: tanggal -> minggu ISO 'YYYY-Www' (dipakai mock). Contract: api-notes §1 (minggu ISO). */
export function toIsoWeek(iso) {
  const thursday = addDays(iso, 3 - weekday(iso))
  const year = thursday.slice(0, 4)
  const week = Math.floor((toDate(thursday) - toDate(`${year}-01-01`)) / (7 * 864e5)) + 1
  return `${year}-W${String(week).padStart(2, '0')}`
}

/** Purpose: [tanggal awal, tanggal akhir] sebuah periode. Contract: api-notes §1 (bulan dan minggu ISO). */
export function periodRange(period) {
  if (period.includes('W')) {
    const monday = mondayOf(period)
    return [monday, addDays(monday, 6)]
  }
  const [year, month] = period.split('-').map(Number)
  return [`${period}-01`, toIso(new Date(Date.UTC(year, month, 0)))]
}

/**
 * Purpose: '2026-06' -> 'Jun 26'; '2026-W24' -> 'Minggu 8 Jun 2026'.
 * Contract: api-notes §5 (Tampilan FE): minggu ditulis dengan tanggal Seninnya.
 */
export function formatPeriod(period) {
  if (!period.includes('W')) return formatMonth(period)
  const monday = toDate(mondayOf(period))
  return `Minggu ${monday.getUTCDate()} ${MONTH_NAME.format(monday)} ${monday.getUTCFullYear()}`
}
