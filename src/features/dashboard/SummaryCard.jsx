import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import { createSummary } from '@/services/dashboardService'
import { getErrorMessage } from '@/services/errors'

/**
 * Purpose: ringkasan insight untuk periode yang sedang tampil di dashboard (`from` dan `to` wajib).
 * Gunakan `key` yang berubah saat periode berubah agar hasil lama dibuang.
 * Contract: openapi `POST /summary`, skema `Summary`; api-notes §6.
 */
export default function SummaryCard({ period }) {
  const [state, setState] = useState({ status: 'idle', result: null, error: '' })

  async function handleCreate() {
    setState({ status: 'loading', result: null, error: '' })
    try {
      setState({ status: 'success', result: await createSummary(period), error: '' })
    } catch (error) {
      setState({ status: 'error', result: null, error: getErrorMessage(error) })
    }
  }

  const { status, result, error } = state

  return (
    <section className="card" data-reveal>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Ringkasan insight</h2>
          <p className="mt-1 text-sm text-muted">Ringkasan singkat dari angka dashboard dan hasil prediksi.</p>
        </div>
        <Button icon={Sparkles} loading={status === 'loading'} disabled={!period} onClick={handleCreate}>
          {status === 'loading' ? 'Membuat ringkasan...' : 'Buat ringkasan'}
        </Button>
      </div>

      {status === 'error' && (
        <div className="mt-4">
          <Alert>{error}</Alert>
        </div>
      )}

      {status === 'success' && (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-glacier-100 px-3 py-1 font-medium text-waters-800">dibuat otomatis</span>
            <span className="text-muted">Periode {result.period.label}</span>
          </div>
          <p className="leading-relaxed">{result.text}</p>
          {result.source === 'template' && (
            <p className="text-xs font-medium text-waters-700">Ringkasan cadangan: dibuat dari template, bukan model generatif.</p>
          )}
          {result.recommendations.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold">Rekomendasi</h3>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                {result.recommendations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h3 className="text-lg font-semibold">Angka sumber</h3>
            <dl className="mt-2 grid gap-2 sm:grid-cols-2">
              {result.figures.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4 rounded-xl bg-glacier-50 px-3.5 py-2.5 text-sm">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </section>
  )
}
