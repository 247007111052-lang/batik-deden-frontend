// Purpose: daftar alamat API. Alamat dasar (termasuk /api/v1) diisi lewat VITE_API_BASE_URL.
// Contract: backend.openapi.yaml versi 0.2.0; komentar di kanan tiap baris adalah operationId-nya.
export const endpoints = {
  login: { method: 'POST', url: '/auth/login' }, // login
  getMe: { method: 'GET', url: '/auth/me' }, // getMe
  changePassword: { method: 'PUT', url: '/auth/password' }, // changePassword
  listOrders: { method: 'GET', url: '/orders' }, // listOrders
  createOrder: { method: 'POST', url: '/orders' }, // createOrder
  updateOrder: { method: 'PUT', url: ({ id }) => `/orders/${id}` }, // updateOrder
  deleteOrder: { method: 'DELETE', url: ({ id }) => `/orders/${id}` }, // deleteOrder
  getOrderOptions: { method: 'GET', url: '/orders/options' }, // getOrderOptions
  importOrders: { method: 'POST', url: '/orders/import', multipart: true }, // importOrders
  getImportTemplate: { method: 'GET', url: '/orders/import/template', blob: true }, // downloadImportTemplate
  getDashboard: { method: 'GET', url: '/dashboard' }, // getDashboard
  getForecast: { method: 'GET', url: '/forecast' }, // getForecast
  createSummary: { method: 'POST', url: '/summary' }, // createSummary
}
