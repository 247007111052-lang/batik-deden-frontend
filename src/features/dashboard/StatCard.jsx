import { motion } from 'motion/react'

/**
 * Purpose: kartu satu angka ringkas. `tone` = kelas warna pastel (lihat utils/tone.js).
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function StatCard({ icon: Icon, label, value, detail, tone, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -3 }}
      className="card relative flex items-start gap-4 overflow-hidden"
    >
      <span aria-hidden className={`absolute -right-5 -top-5 size-20 rounded-full opacity-50 ${tone}`} />
      <span className={`relative flex size-11 shrink-0 items-center justify-center rounded-full ${tone}`}>
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="relative min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="truncate text-2xl font-semibold text-waters-800">{value}</p>
        {detail && <p className="text-sm text-muted">{detail}</p>}
      </div>
    </motion.div>
  )
}
