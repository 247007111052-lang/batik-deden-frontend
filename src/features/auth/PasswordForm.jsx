import { useState } from 'react'
import { KeyRound } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import PasswordField from '@/components/ui/PasswordField'
import { useToast } from '@/components/ui/Toast'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/services/errors'
import { validatePasswordChange } from '@/utils/validators'

const EMPTY = { currentPassword: '', newPassword: '', confirmation: '' }

/**
 * Purpose: form password untuk halaman "Buat password baru" dan "Ganti password".
 * Contract: openapi `PUT /auth/password`; api-notes §1.
 */
export default function PasswordForm({ currentLabel, children }) {
  const { updatePassword } = useAuth()
  const toast = useToast()

  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value })

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validatePasswordChange(values)
    setErrors(found)
    setFormError('')
    if (Object.keys(found).length) return

    setSubmitting(true)
    try {
      const { currentPassword, newPassword } = values
      await updatePassword({ currentPassword, newPassword })
      setValues(EMPTY)
      toast.success('Password berhasil diganti.')
    } catch (error) {
      setErrors(error.errors ?? {})
      setFormError(getErrorMessage(error))
    }
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {formError && <Alert>{formError}</Alert>}

      <PasswordField
        label={currentLabel}
        name="currentPassword"
        autoComplete="current-password"
        value={values.currentPassword}
        onChange={handleChange}
        error={errors.currentPassword}
      />
      <PasswordField
        label="Kata sandi baru"
        name="newPassword"
        autoComplete="new-password"
        value={values.newPassword}
        onChange={handleChange}
        error={errors.newPassword}
      />
      <PasswordField
        label="Ulangi kata sandi baru"
        name="confirmation"
        autoComplete="new-password"
        value={values.confirmation}
        onChange={handleChange}
        error={errors.confirmation}
      />

      <Button type="submit" icon={KeyRound} loading={submitting} className="w-full">
        Simpan
      </Button>
      {children}
    </form>
  )
}
