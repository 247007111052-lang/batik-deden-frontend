import { ReferenceArea, ReferenceDot } from 'recharts'
import { formatPeriod } from '@/utils/period'
import { seasonsIn as allSeasonsIn } from '@/utils/seasons'
import { CHART_COLORS } from './chartTheme'

// Kalender musim dimatikan atas keputusan ketua tim. Ubah ke true untuk menampilkannya lagi (data DS tetap tersimpan).
const SHOW_SEASONS = false
const seasonsIn = (period) => (SHOW_SEASONS ? allSeasonsIn(period) : [])

// Nama di atas kolom hijau, satu isi = satu baris, supaya muat di layar HP. Nama lain dipecah per kata.
const LABEL_LINES = {
  'Ramadan & Idul Fitri': ['Ramadan &', 'Idul Fitri'],
  'Tahun Ajaran Baru': ['Masuk', 'sekolah'],
  'Hari Batik Nasional': ['Hari', 'Batik'],
}
// api-notes §5 menghitung Ramadan dan Idul Fitri sebagai satu musim; kalau dipisah, nama Idul Fitri tertutup.
const columnName = (name) => (name === 'Ramadan' || name === 'Idul Fitri' ? 'Ramadan & Idul Fitri' : name)

/** Ruang di atas grafik untuk nama musim, dan di dalam grafik untuk tulisan "Paling ramai". */
export const MARK_MARGIN = { left: 0, right: 24, top: SHOW_SEASONS ? 32 : 8 }
export const MARK_PADDING = { top: 20 }

/**
 * Purpose: menggabungkan periode berurutan dengan musim yang sama menjadi satu kolom.
 * Contract: api-notes §5 (Kalender musiman).
 */
function seasonRuns(data) {
  const runs = []
  let previous
  for (const { period } of data) {
    const [name] = seasonsIn(period).map(columnName)
    if (name && name === previous) runs.at(-1).end = period
    else if (name) runs.push({ name, start: period, end: period })
    previous = name
  }
  return runs
}

const seasonLabel =
  (name) =>
  ({ viewBox: { x, y, width } }) => {
    const lines = LABEL_LINES[name] ?? name.split(' ')
    return (
      <text textAnchor="middle" fontSize={11} fill={CHART_COLORS.text}>
        {lines.map((line, index) => (
          <tspan key={line} x={x + width / 2} y={y - MARK_PADDING.top - 6 - (lines.length - 1 - index) * 12}>
            {line}
          </tspan>
        ))}
      </text>
    )
  }

/**
 * Purpose: kolom hijau untuk musim dan penanda periode dengan nilai aktual tertinggi. `data` = [{ period, [key] }].
 * Contract: api-notes §5 (Kalender musiman).
 */
export function chartMarks(data, key) {
  const peak = data.reduce((best, item) => (item[key] > (best?.[key] ?? 0) ? item : best), null)
  return [
    ...seasonRuns(data).map(({ name, start, end }) => (
      <ReferenceArea key={start} x1={start} x2={end} ifOverflow="visible" fill={CHART_COLORS.accent} fillOpacity={0.35} label={seasonLabel(name)} />
    )),
    peak && (
      <ReferenceDot
        key="peak"
        x={peak.period}
        y={peak[key]}
        r={5}
        fill={CHART_COLORS.primary}
        stroke="#fff"
        label={{ value: 'Paling ramai', position: 'top', fontSize: 11, fill: CHART_COLORS.text }}
      />
    ),
  ]
}

/** Purpose: judul tooltip: nama periode beserta nama musimnya. Contract: api-notes §5 (Kalender musiman). */
export const periodLabel = (period) => [formatPeriod(period), ...seasonsIn(period)].join(' · ')

/** Purpose: keterangan arti kolom hijau untuk orang awam. Contract: api-notes §5 (Kalender musiman). */
export function SeasonNote({ data }) {
  if (!data.some((item) => seasonsIn(item.period).length)) return null
  return (
    <p className="mt-2 flex items-start gap-2 text-sm text-muted">
      <span aria-hidden className="mt-1 size-3 shrink-0 rounded-sm" style={{ background: CHART_COLORS.accent, opacity: 0.5 }} />
      Kolom hijau = momen musiman.
    </p>
  )
}
