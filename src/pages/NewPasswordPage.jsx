import { Navigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import Button from '@/components/ui/Button'
import PasswordForm from '@/features/auth/PasswordForm'
import { useAuth } from '@/hooks/useAuth'

/**
 * Purpose: halaman wajib setelah login memakai password sementara.
 * Contract: api-notes §1 (`user.mustChangePassword`).
 */
export default function NewPasswordPage() {
  const { session, signOut } = useAuth()

  if (!session) return <Navigate to="/login" replace />
  if (!session.user?.mustChangePassword) return <Navigate to="/" replace />

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-3xl font-semibold">Buat password baru</h2>
        <p className="mt-1 text-sm text-muted">Password sementara harus diganti sebelum lanjut.</p>
      </div>

      <PasswordForm currentLabel="Kata sandi sementara">
        <Button variant="ghost" icon={LogOut} onClick={signOut} className="w-full">
          Keluar
        </Button>
      </PasswordForm>
    </div>
  )
}
