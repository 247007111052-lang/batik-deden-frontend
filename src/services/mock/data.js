// DATA TIRUAN (dummy) hanya untuk mode dev. Ini BUKAN data operasional Deden Batik.

const MOTIFS = [
  { name: 'Ondel', weight: 5 },
  { name: 'Garis Besar', weight: 4 },
  { name: 'Sasiko', weight: 3.5 },
  { name: 'Melati', weight: 3 },
  { name: 'Truntum', weight: 2.5 },
  { name: 'Bintik', weight: 2 },
  { name: 'Kawung', weight: 1.5 },
]
// Sengaja baru muncul 4 bulan terakhir, untuk menguji keterangan "data belum cukup".
const NEW_MOTIF = { name: 'Merak', weight: 1.5 }
const NEW_MOTIF_MONTHS = 4

const REGIONS = [
  { name: 'Jakarta', weight: 4 },
  { name: 'Bandung', weight: 3 },
  { name: 'Surabaya', weight: 2 },
  { name: 'Semarang', weight: 2 },
  { name: 'Yogyakarta', weight: 2 },
  { name: 'Medan', weight: 1 },
  { name: 'Makassar', weight: 1 },
]

const MONTHS = 36

function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pickWeighted(items, random) {
  let threshold = random() * items.reduce((sum, item) => sum + item.weight, 0)
  return items.find((item) => (threshold -= item.weight) < 0) ?? items[0]
}

/**
 * Purpose: membuat pesanan tiruan 36 bulan untuk mode dev.
 * Contract: tidak diatur kontrak (data uji; dummy dilarang di produksi, api-notes §2).
 */
export function createDummyOrders() {
  const random = seededRandom(7)
  const now = new Date()
  const orders = []

  for (let back = MONTHS - 1; back >= 0; back--) {
    const monthStart = new Date(now.getFullYear(), now.getMonth() - back, 1)
    const season = 1 + 0.4 * Math.sin((2 * Math.PI * monthStart.getMonth()) / 12)
    const motifs = back < NEW_MOTIF_MONTHS ? [...MOTIFS, NEW_MOTIF] : MOTIFS
    const count = 5 + Math.floor(random() * 5)

    for (let i = 0; i < count; i++) {
      const date = new Date(monthStart.getFullYear(), monthStart.getMonth(), 1 + Math.floor(random() * 28))
      if (date > now) continue
      orders.push({
        id: orders.length + 1,
        tanggal: date.toLocaleDateString('en-CA'),
        motif: pickWeighted(motifs, random).name,
        jumlah: Math.max(5, Math.round(((10 + random() * 90) * season) / 5) * 5),
        asal: pickWeighted(REGIONS, random).name,
      })
    }
  }
  return orders
}
