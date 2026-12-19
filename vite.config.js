import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig(({ mode }) => {
  // Hanya untuk `npm run dev`. Bila API_PROXY_TARGET diisi, /api diteruskan ke BE (mis. link tunnel),
  // sehingga browser menganggap FE dan BE satu alamat dan CORS tidak diperlukan.
  const { API_PROXY_TARGET } = loadEnv(mode, root, '')

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      // Izinkan alamat tunnel VS Code (port forwarding) supaya tim bisa membuka FE dari laptop ini.
      allowedHosts: ['.devtunnels.ms'],
      proxy: API_PROXY_TARGET ? { '/api': { target: API_PROXY_TARGET, changeOrigin: true } } : undefined,
    },
  }
})
