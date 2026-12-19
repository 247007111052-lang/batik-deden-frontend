/**
 * Purpose: membaca, menyimpan, dan menghapus sesi admin di browser: { token, expiresAt, user: { name, mustChangePassword } }.
 * Contract: openapi skema `LoginResult` (accessToken, expiresAt) dan `User` (displayName, mustChangePassword).
 */
const STORAGE_KEY = 'deden-admin-session'

export function readSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}
export const saveSession = (session) => localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
export const removeSession = () => localStorage.removeItem(STORAGE_KEY)
