import WordReveal from './WordReveal'

/** Purpose: judul halaman, deskripsi, dan tombol aksi. Contract: tidak diatur kontrak (khusus tampilan). */
export default function PageHeader({ title, description, children }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <WordReveal text={title} as="h1" className="text-4xl font-semibold" />
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  )
}
