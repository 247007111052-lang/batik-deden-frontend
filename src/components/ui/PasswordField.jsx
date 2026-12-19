import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Field from '@/components/ui/Field'

/**
 * Purpose: kolom kata sandi dengan ikon mata untuk melihat atau menyembunyikan isinya.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function PasswordField({ label, ...props }) {
  const [visible, setVisible] = useState(false)
  return (
    <div className="relative">
      <Field
        {...props}
        label={label}
        type={visible ? 'text' : 'password'}
        spellCheck={false}
        className="[&_input]:pr-12"
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={`${visible ? 'Sembunyikan' : 'Tampilkan'} ${label.toLowerCase()}`}
        className="absolute right-1 top-7 flex size-11 items-center justify-center rounded-full text-muted hover:text-waters-800"
      >
        {/* Ikon menunjukkan keadaan sekarang: dicoret = tersembunyi (keadaan awal). */}
        {visible ? <Eye className="size-4" aria-hidden /> : <EyeOff className="size-4" aria-hidden />}
      </button>
    </div>
  )
}
