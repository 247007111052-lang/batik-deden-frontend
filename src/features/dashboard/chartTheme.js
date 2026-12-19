// Contract: api-notes §5 (Gaya grafik): warna utama, aksen hanya untuk
// highlight musim, abu-abu untuk grid dan teks. Recharts butuh nilai langsung.
export const CHART_COLORS = {
  primary: '#204654',
  soft: '#3d9bbd',
  accent: '#a6ec7a',
  grid: '#e5e7eb',
  text: '#587079',
}

export const AXIS_TICK = { fontSize: 12, fill: CHART_COLORS.text }
export const CHART_HEIGHT = 260
