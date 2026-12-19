import csv from './seasonal_events.csv?raw'
import { periodRange } from './period'

// Contract: api-notes §5 (Kalender musiman). `seasonal_events.csv` di folder ini adalah salinan FE dari
// `data-science/data/processed/seasonal_events.csv` (kolom start_date,end_date,name). Kalau DS mengubahnya, ganti file itu.
export const SEASONAL_EVENTS = csv
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) => {
    const [start_date, end_date, name] = line.split(',')
    return { start_date, end_date, name }
  })

/**
 * Purpose: nama musim yang beririsan dengan sebuah periode (bulan atau minggu).
 * Contract: api-notes §5 (Kalender musiman).
 */
export function seasonsIn(period) {
  const [start, end] = periodRange(period)
  return SEASONAL_EVENTS.filter((event) => event.start_date <= end && event.end_date >= start).map((event) => event.name)
}
