import { todayISO } from './format'

export const MIN_PASSWORD_LENGTH = 8

/**
 * Purpose: validasi form pesanan sebelum dikirim.
 * Pesan untuk tanggal kosong dan batas maksimum adalah teks FE.
 * Contract: openapi skema `OrderInput` (batas) dan api-notes §2 (pesan).
 */
export function validateOrder({ orderDate, motif, quantity, customerCity }) {
  const errors = {}
  if (!orderDate) errors.orderDate = 'Tanggal wajib diisi.'
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(orderDate)) errors.orderDate = 'Format tanggal harus YYYY-MM-DD.'
  else if (orderDate > todayISO()) errors.orderDate = 'Tanggal pesanan tidak boleh melewati hari ini.'

  if (!motif.trim()) errors.motif = 'Motif wajib diisi.'
  else if (motif.trim().length > 60) errors.motif = 'Motif maksimal 60 karakter.'

  const total = Number(quantity)
  if (String(quantity).trim() === '') errors.quantity = 'Jumlah wajib diisi.'
  else if (!Number.isInteger(total) || total <= 0) errors.quantity = 'Jumlah harus bilangan bulat lebih dari 0.'
  else if (total > 100000) errors.quantity = 'Jumlah maksimal 100.000 potong.'

  const city = customerCity.trim()
  if (!city) errors.customerCity = 'Asal pelanggan wajib diisi.'
  else if (city.length > 60) errors.customerCity = 'Asal pelanggan maksimal 60 karakter.'
  return errors
}

/** Purpose: validasi form login. Contract: api-notes §2 (pesan username/password kosong). */
export function validateLogin({ username, password }) {
  const errors = {}
  if (!username.trim()) errors.username = 'Username wajib diisi.'
  if (!password) errors.password = 'Password wajib diisi.'
  return errors
}

/**
 * Purpose: validasi form ganti password. Cek `confirmation` hanya ada di FE.
 * Contract: openapi `PUT /auth/password`, skema `ChangePasswordRequest`; api-notes §1 (nama field dan pesan).
 */
export function validatePasswordChange({ currentPassword, newPassword, confirmation }) {
  const errors = {}
  if (!currentPassword) errors.currentPassword = 'Password wajib diisi.'

  if (newPassword.length < MIN_PASSWORD_LENGTH) errors.newPassword = `Password baru minimal ${MIN_PASSWORD_LENGTH} karakter.`
  else if (newPassword.length > 72) errors.newPassword = 'Password baru maksimal 72 karakter.'
  else if (newPassword === currentPassword) errors.newPassword = 'Password baru harus berbeda dari password lama.'

  if (confirmation !== newPassword) errors.confirmation = 'Konfirmasi password tidak sama.'
  return errors
}

export const ALLOWED_IMPORT_EXTENSIONS = ['csv', 'xlsx']
const MAX_IMPORT_BYTES = 2 * 1024 * 1024

/** Purpose: cek ekstensi dan ukuran file sebelum diunggah. Contract: api-notes §3 (CSV/Excel, maksimal 2 MB). */
export function validateImportFile(file) {
  if (!file) return 'Pilih file terlebih dahulu.'
  const extension = file.name.split('.').pop().toLowerCase()
  if (!ALLOWED_IMPORT_EXTENSIONS.includes(extension)) return 'Format file tidak didukung. Gunakan .csv atau .xlsx.'
  return file.size > MAX_IMPORT_BYTES ? 'Ukuran file maksimal 2 MB.' : ''
}
