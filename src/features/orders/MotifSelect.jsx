import { useState } from 'react'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import { titleCase } from '@/utils/format'

const ADD_NEW = '__add_new__'

/**
 * Purpose: pilihan motif, plus isian motif baru.
 * Contract: openapi `GET /orders/options` (`motifs`); api-notes §2: tidak ada endpoint motif.
 */
export default function MotifSelect({ value, motifs, error, onChange }) {
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [addError, setAddError] = useState('')

  function handleAdd() {
    const cleaned = name.trim().replace(/\s+/g, ' ')
    if (!cleaned) return setAddError('Motif wajib diisi.')
    if (cleaned.length > 60) return setAddError('Motif maksimal 60 karakter.')
    // Ejaan yang sudah ada dipakai lagi agar tidak jadi motif ganda.
    const existing = motifs.find((motif) => motif.toLowerCase() === cleaned.toLowerCase())
    onChange(existing ?? titleCase(cleaned.toLowerCase()))
    setAdding(false)
    setName('')
    setAddError('')
  }

  if (adding) {
    const message = addError || error
    return (
      <div>
        <label htmlFor="new-motif" className="field-label">
          Motif baru
        </label>
        <div className="flex flex-wrap gap-2">
          <input
            id="new-motif"
            autoFocus
            value={name}
            aria-invalid={Boolean(message)}
            className={`input min-w-0 flex-1 ${message ? 'input-error' : ''}`}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return
              event.preventDefault()
              handleAdd()
            }}
          />
          <Button onClick={handleAdd}>Pakai</Button>
          <Button variant="ghost" onClick={() => setAdding(false)}>
            Batal
          </Button>
        </div>
        {message ? (
          <p role="alert" className="field-error">
            {message}
          </p>
        ) : (
          <p className="field-hint">Motif baru masuk daftar setelah pesanan disimpan.</p>
        )}
      </div>
    )
  }

  const names = value && !motifs.includes(value) ? [...motifs, value] : motifs

  return (
    <Field
      label="Motif"
      name="motif"
      as="select"
      value={value}
      error={error}
      onChange={(event) => (event.target.value === ADD_NEW ? setAdding(true) : onChange(event.target.value))}
    >
      <option value="">Pilih motif</option>
      {names.map((motif) => (
        <option key={motif} value={motif}>
          {titleCase(motif)}
        </option>
      ))}
      {/* <option value={ADD_NEW}>+ Tambah motif baru</option> */}
    </Field>
  )
}
