import { callApi } from './api'

/**
 * Purpose: mengirim isian auth dan mengambil token baru (dipakai login dan ganti password).
 * Contract: openapi skema `LoginResult`.
 */
async function requestSession(key, payload) {
  const { data } = await callApi(key, payload)
  return { token: data?.accessToken, expiresAt: data?.expiresAt, user: data?.user }
}
/** Purpose: login admin. Contract: openapi `POST /auth/login` (operationId login). */
export const login = (credentials) => requestSession('login', credentials)
/**
 * Purpose: mengganti password; token lama tidak berlaku lagi.
 * Contract: openapi `PUT /auth/password` (changePassword); api-notes §1.
 */
export const changePassword = (passwords) => requestSession('changePassword', passwords)
/** Purpose: mengecek token saat halaman dimuat ulang. Contract: openapi `GET /auth/me` (getMe), skema `User`. */
export const getMe = async () => (await callApi('getMe')).data
