import { createContext, useContext, useEffect, useState } from 'react'
import { setPasswordChangeRequiredHandler, setSessionExpiredHandler } from '@/services/api'
import { changePassword, getMe, login } from '@/services/authService'
import { readSession, removeSession, saveSession } from '@/services/session'

const AuthContext = createContext(null)

/**
 * Purpose: mengambil data admin yang perlu disimpan.
 * Contract: openapi skema `User` (displayName, mustChangePassword).
 */
const toSessionUser = (user) => ({ name: user?.displayName ?? '', mustChangePassword: Boolean(user?.mustChangePassword) })

/**
 * Purpose: menyimpan status login untuk seluruh aplikasi.
 * Contract: openapi skema `LoginResult` dan `User`; api-notes §1.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession)
  const [expired, setExpired] = useState(false)

  function clearSession() {
    removeSession()
    setSession(null)
  }

  /** Purpose: keluar karena sesi habis, lalu halaman login menampilkan pemberitahuan. Contract: api-notes §1 (401). */
  function expireSession() {
    clearSession()
    setExpired(true)
  }

  // Keluar saat token habis (`expiresAt` dari server), termasuk bila sudah habis ketika web dibuka.
  useEffect(() => {
    if (!session?.expiresAt) return
    const timer = setTimeout(expireSession, Math.max(0, Date.parse(session.expiresAt) - Date.now()))
    return () => clearTimeout(timer)
  }, [session?.expiresAt])

  function storeSession(next) {
    saveSession(next)
    setSession(next)
  }

  function updateUser(changes) {
    const current = readSession()
    if (!current) return // sudah keluar saat menunggu jawaban
    storeSession({ ...current, user: { ...current.user, ...changes } })
  }

  useEffect(() => {
    setSessionExpiredHandler(expireSession)
    setPasswordChangeRequiredHandler(() => updateUser({ mustChangePassword: true }))

    if (!readSession()) return
    getMe()
      .then((user) => updateUser(toSessionUser(user)))
      .catch(() => {}) // 401 dan 403 sudah ditangani di atas; gangguan lain tidak mengeluarkan admin
  }, [])

  function startSession({ token, expiresAt, user }) {
    storeSession({ token, expiresAt, user: toSessionUser(user) })
    setExpired(false)
  }

  /**
   * Purpose: `signIn` untuk login, `updatePassword` untuk ganti password; keduanya memulai sesi baru.
   * Contract: openapi `POST /auth/login` dan `PUT /auth/password`.
   */
  const signIn = async (credentials) => startSession(await login(credentials))
  const updatePassword = async (passwords) => startSession(await changePassword(passwords))

  function signOut() {
    // Contract: openapi 0.2.0 tidak punya endpoint logout, jadi cukup hapus token di browser.
    clearSession()
    setExpired(false)
  }

  return (
    <AuthContext.Provider value={{ session, expired, signIn, signOut, updatePassword }}>{children}</AuthContext.Provider>
  )
}

/** Purpose: akses status login dari komponen mana pun. Contract: tidak diatur kontrak. */
export const useAuth = () => useContext(AuthContext)
