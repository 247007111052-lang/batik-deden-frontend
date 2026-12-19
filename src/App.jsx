import { lazy, useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import AdminLayout from '@/layouts/AdminLayout'
import AuthLayout from '@/layouts/AuthLayout'
import { useAuth } from '@/hooks/useAuth'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import ChangePasswordPage from '@/pages/ChangePasswordPage'
import LoginPage from '@/pages/LoginPage'
import NewPasswordPage from '@/pages/NewPasswordPage'
import OrdersPage from '@/pages/OrdersPage'

// Halaman dashboard memuat library grafik yang besar, jadi dimuat saat dibutuhkan.
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))

/**
 * Purpose: menjaga halaman admin: wajib login, dan terkunci selama password masih sementara.
 * Contract: api-notes §1 (`user.mustChangePassword`).
 */
function RequireAuth() {
  const { session } = useAuth()
  if (!session) return <Navigate to="/login" replace />
  return session.user?.mustChangePassword ? <Navigate to="/buat-password" replace /> : <Outlet />
}

/** Purpose: daftar rute aplikasi. Contract: tidak diatur kontrak (routing FE). */
export default function App() {
  const { pathname } = useLocation()
  useSmoothScroll()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/buat-password" element={<NewPasswordPage />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="pesanan" element={<OrdersPage />} />
          <Route path="ganti-password" element={<ChangePasswordPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
