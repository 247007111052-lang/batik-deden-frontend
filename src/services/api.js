import axios from 'axios'
import { endpoints } from './endpoints'
import { ApiError, PendingIntegrationError } from './errors'
import { readSession } from './session'

export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const BASE_URL = import.meta.env.VITE_API_BASE_URL

// Contract: api-notes §1 (Auth): token dikirim lewat header Authorization (Bearer), bukan cookie.
const http = axios.create({ baseURL: BASE_URL })

// 401 pada endpoint ini berarti isian salah (INVALID_CREDENTIALS), bukan sesi habis.
const PUBLIC_KEYS = ['login']
let onSessionExpired = () => {}
/**
 * Purpose: mendaftarkan aksi saat sesi habis.
 * Contract: api-notes §1: 401 (UNAUTHORIZED, TOKEN_EXPIRED) menghapus token lalu kembali ke login.
 */
export const setSessionExpiredHandler = (handler) => {
  onSessionExpired = handler
}
let onPasswordChangeRequired = () => {}
/**
 * Purpose: mendaftarkan aksi saat password sementara wajib diganti.
 * Contract: api-notes §1 (Akun admin dan password): 403 PASSWORD_CHANGE_REQUIRED membuka halaman buat password, bukan logout.
 */
export const setPasswordChangeRequiredHandler = (handler) => {
  onPasswordChangeRequired = handler
}

/**
 * Purpose: mengubah error Axios menjadi ApiError yang dipakai halaman.
 * Contract: openapi skema `ErrorEnvelope` dan `FieldError`; api-notes §1 (logika memakai `error.code`).
 */
function toApiError(error) {
  if (!error.response) return new ApiError('Tidak dapat terhubung ke server.', 0)
  const { status, data } = error.response
  const details = data?.error?.details
  return new ApiError(
    data?.error?.message || `Permintaan gagal (kode ${status}).`,
    status,
    details && Object.fromEntries(details.map(({ field, message }) => [field, message])),
    data?.error?.code,
  )
}

/**
 * Purpose: satu-satunya pintu ke back-end; `key` mengacu ke daftar di endpoints.js. Mode dev memakai mock.
 * Contract: openapi 0.2.0 (alamat tiap `key` ada di endpoints.js); api-notes §1 (Auth Bearer) dan §8 (VITE_API_BASE_URL).
 */
export async function callApi(key, payload = {}) {
  if (import.meta.env.VITE_USE_MOCK === 'true') {
    const { mockHandlers } = await import('./mock/handlers')
    return mockHandlers[key](payload)
  }

  const endpoint = endpoints[key]
  if (!endpoint || !BASE_URL) throw new PendingIntegrationError()

  // `id` dipakai di alamat, tidak ikut di body. Filter yang kosong tidak ikut dikirim.
  const { id, ...rest } = payload
  const values = Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== ''))
  const method = endpoint.method.toLowerCase()
  const token = readSession()?.token
  try {
    const { data } = await http.request({
      url: typeof endpoint.url === 'function' ? endpoint.url({ id }) : endpoint.url,
      method,
      ...(endpoint.blob && { responseType: 'blob' }),
      [method === 'get' ? 'params' : 'data']: Object.keys(rest).length ? values : undefined,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(endpoint.multipart && { 'Content-Type': 'multipart/form-data' }),
      },
    })
    return data
  } catch (error) {
    // Unduhan file menerima error sebagai Blob; ubah dulu ke JSON.
    if (error.response?.data instanceof Blob) {
      error.response.data = await error.response.data.text().then(JSON.parse).catch(() => null)
    }
    const apiError = toApiError(error)
    if (apiError.status === 401 && !PUBLIC_KEYS.includes(key)) onSessionExpired()
    if (apiError.code === 'PASSWORD_CHANGE_REQUIRED') onPasswordChangeRequired()
    throw apiError
  }
}
