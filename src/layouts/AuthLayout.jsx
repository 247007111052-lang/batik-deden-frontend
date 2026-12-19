import { Outlet } from 'react-router-dom'
import Brand from '@/components/Brand'
import WordReveal from '@/components/WordReveal'

/** Purpose: kerangka halaman login dan buat password. Contract: tidak diatur kontrak (khusus tampilan). */
export default function AuthLayout() {
  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-glacier-100/85 via-morning-50/80 to-meadow-100/80" aria-hidden />
      <div className="batik-bg absolute inset-0" aria-hidden />

      <main className="relative z-10 mx-auto grid w-full max-w-5xl flex-1 items-center gap-8 px-4 py-8 md:grid-cols-2 md:gap-14">
        <section className="md:-translate-y-8">
          <Brand />
          <WordReveal
            text="Pesanan tercatat rapi, pola permintaan terlihat jelas."
            className="mt-4 text-3xl font-semibold leading-tight md:mt-6 md:text-5xl"
          />
        </section>

        <section className="glass rounded-3xl p-6 shadow-lg sm:p-8">
          <Outlet />
        </section>
      </main>
    </div>
  )
}
