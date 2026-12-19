import { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

const ToastContext = createContext(null)
const DURATION_MS = 4000

/** Purpose: notifikasi singkat di sudut layar. Contract: tidak diatur kontrak (khusus tampilan). */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const show = useCallback((type, message) => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, type, message }])
    setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), DURATION_MS)
  }, [])

  const toast = {
    success: (message) => show('success', message),
    error: (message) => show('error', message),
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div aria-live="polite" className="fixed inset-x-4 bottom-4 z-50 flex flex-col items-center gap-2 sm:items-end">
        <AnimatePresence>
          {toasts.map(({ id, type, message }) => {
            const Icon = type === 'success' ? CheckCircle2 : AlertCircle
            return (
              <motion.div
                key={id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex w-full max-w-sm items-start gap-3 rounded-xl border border-morning-200 bg-white px-4 py-3 text-sm shadow-lg"
              >
                <Icon className={`mt-0.5 size-5 shrink-0 ${type === 'success' ? 'text-waters-700' : 'text-danger'}`} aria-hidden />
                <p>{message}</p>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
