import { Loader2 } from 'lucide-react'
import { motion } from 'motion/react'

/**
 * Purpose: tombol dengan ikon dan status memuat. variant: primary | accent | soft | ghost | danger.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function Button({
  variant = 'primary',
  icon: Icon,
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      type="button"
      className={`btn btn-${variant} ${className}`}
      disabled={loading || disabled}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : Icon && <Icon className="size-4" aria-hidden />}
      {children}
    </motion.button>
  )
}
