import { AlertCircle, CheckCircle2 } from 'lucide-react'

/** Purpose: kotak pesan. tone: error | success | info. Contract: tidak diatur kontrak (khusus tampilan). */
export default function Alert({ tone = 'error', children }) {
  const Icon = tone === 'success' ? CheckCircle2 : AlertCircle
  const color = tone === 'error' ? 'border-danger/30 bg-red-50 text-danger' : 'border-waters-600/20 bg-glacier-50 text-waters-800'
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`flex items-start gap-2 rounded-xl border px-3.5 py-3 text-sm ${color}`}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  )
}
