/** Purpose: error dari server: pesan, status, pesan per field, dan kode. Contract: openapi skema `ErrorEnvelope`. */
export class ApiError extends Error {
  constructor(message, status, errors, code) {
    super(message)
    this.status = status
    this.errors = errors ?? {} // pesan per field: { namaField: pesan }
    this.code = code // `error.code` dari kontrak, dipakai untuk logika
  }
}

/** Purpose: dipakai bila alamat API belum diatur. Contract: api-notes §8 (VITE_API_BASE_URL). */
export class PendingIntegrationError extends Error {
  constructor() {
    super('Fitur ini belum terhubung ke server: alamat API belum diatur.')
  }
}

/**
 * Purpose: mengambil pesan error yang siap ditampilkan.
 * Contract: api-notes §1: pesan error server berbahasa Indonesia dan boleh langsung ditampilkan.
 */
export const getErrorMessage = (error) =>
  error instanceof Error && error.message ? error.message : 'Terjadi kesalahan. Silakan coba lagi.'
