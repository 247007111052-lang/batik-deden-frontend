import { Suspense, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { ClipboardList, KeyRound, LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import Brand from '@/components/Brand'
import Button from '@/components/ui/Button'
import { PageSkeleton } from '@/components/ui/Skeleton'
import { useAuth } from '@/hooks/useAuth'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/pesanan', label: 'Data Pesanan', icon: ClipboardList },
]

const navLinkClass = ({ isActive }) =>
  `flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
    isActive ? 'bg-meadow-200 text-waters-800' : 'text-muted hover:bg-glacier-50 hover:text-waters-800'
  }`

/**
 * Purpose: kerangka halaman admin: navbar, menu HP, dan isi halaman.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function AdminLayout() {
  const { signOut } = useAuth()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = NAV_ITEMS.map(({ to, label, icon: Icon }) => (
    <NavLink key={to} to={to} end className={navLinkClass} onClick={() => setMenuOpen(false)}>
      <Icon className="size-4" aria-hidden />
      {label}
    </NavLink>
  ))

  return (
    <div className="min-h-svh">
      <header className="glass sticky top-0 z-30 border-x-0 border-t-0 shadow-[0_6px_16px_-8px_rgb(0_0_0/0.14)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Brand />

          <nav aria-label="Menu utama" className="hidden items-center gap-1 md:flex">
            {links}
          </nav>

          <div className="flex items-center gap-1">
            {/* Di layar sedang hanya ikon agar navbar tidak sesak. */}
            <div className="hidden md:block">
              <NavLink to="/ganti-password" className={navLinkClass} aria-label="Ganti password" title="Ganti password">
                <KeyRound className="size-4" aria-hidden />
                <span className="hidden lg:inline">Ganti password</span>
              </NavLink>
            </div>
            <Button variant="ghost" icon={LogOut} onClick={signOut} className="hidden md:inline-flex">
              Keluar
            </Button>
            <button
              type="button"
              className="btn btn-ghost btn-icon rounded-full md:hidden"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <motion.nav
            aria-label="Menu utama"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-1 border-t border-morning-200 px-4 pb-4 pt-2 md:hidden"
          >
            {links}
            <NavLink to="/ganti-password" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              <KeyRound className="size-4" aria-hidden />
              Ganti password
            </NavLink>
            <Button variant="soft" icon={LogOut} onClick={signOut} className="mt-2">
              Keluar
            </Button>
          </motion.nav>
        )}
      </header>

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-6xl px-4 py-8"
      >
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </motion.main>
    </div>
  )
}
