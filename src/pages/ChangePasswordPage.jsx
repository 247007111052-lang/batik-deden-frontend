import WordReveal from '@/components/WordReveal'
import PasswordForm from '@/features/auth/PasswordForm'

/** Purpose: menu ganti password setelah login. Contract: openapi `PUT /auth/password`; api-notes §1. */
export default function ChangePasswordPage() {
  return (
    <div className="mx-auto max-w-md space-y-6">
      <div className="text-center">
        <WordReveal text="Ganti password" as="h1" className="text-4xl font-semibold" />
        <p className="mt-1 text-sm text-muted">Ganti password akun admin. Password baru minimal 8 karakter.</p>
      </div>

      <div className="card">
        <PasswordForm currentLabel="Kata sandi lama" />
      </div>
    </div>
  )
}
