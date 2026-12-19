// Tiga warna pastel dari palet untuk avatar, chip, dan ikon.
export const TONES = [
  'bg-meadow-200 text-waters-800',
  'bg-glacier-200 text-waters-800',
  'bg-morning-200 text-waters-800',
]

/**
 * Purpose: warna yang selalu sama untuk teks yang sama (mis. nama motif).
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export const toneFor = (text) => TONES[[...text].reduce((sum, char) => sum + char.charCodeAt(0), 0) % TONES.length]
