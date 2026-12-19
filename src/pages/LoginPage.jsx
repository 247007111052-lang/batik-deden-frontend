import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import PasswordField from '@/components/ui/PasswordField'
import { useAuth } from '@/hooks/useAuth'
import { USE_MOCK } from '@/services/api'
import { getErrorMessage } from '@/services/errors'
import { validateLogin } from '@/utils/validators'

/**
 * Purpose: halaman login admin.
 * Contract: openapi `POST /auth/login`; api-notes §1 (teks lupa password) dan §2 (pesan login).
 */
export default function LoginPage() {
  const { session, expired, signIn } = useAuth()

  const [values, setValues] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (session) return <Navigate to="/" replace />

  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value })

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validateLogin(values)
    setErrors(found)
    setFormError('')
    if (Object.keys(found).length) return

    setSubmitting(true)
    try {
      await signIn(values)
    } catch (error) {
      setErrors(error.errors ?? {})
      setFormError(getErrorMessage(error))
      setSubmitting(false)
    }
  }

  const alert = formError || (expired ? 'Sesi habis, silakan masuk lagi.' : '')

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h2 className="text-3xl font-semibold">Masuk</h2>
        <p className="mt-1 text-sm text-muted">Khusus admin Deden Batik.</p>
      </div>

      {alert && <Alert>{alert}</Alert>}

      <Field
        label="Nama pengguna"
        name="username"
        autoComplete="username"
        value={values.username}
        onChange={handleChange}
        error={errors.username}
      />

      <div>
        <PasswordField
          label="Kata sandi"
          name="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <p className="mt-2 text-sm text-muted">Lupa password? Hubungi pengelola teknis.</p>
      </div>

      <Button type="submit" icon={LogIn} loading={submitting} className="w-full">
        Masuk
      </Button>

      {USE_MOCK && (
        <p className="rounded-xl bg-morning-100 px-3.5 py-3 text-xs text-muted">
          Akun uji mode dev: lihat <code>.env.development</code> (VITE_DEV_USERNAME dan VITE_DEV_PASSWORD).
        </p>
      )}
    </form>
  )
}
