import { useState } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { useToast } from '@/components/ui/Toast'
import { getErrorMessage } from '@/services/errors'
import { deleteOrder } from '@/services/orderService'
import { formatDate, titleCase } from '@/utils/format'

function DeleteConfirmation({ order, onClose, onDeleted }) {
  const toast = useToast()
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  async function handleDelete() {
    setDeleting(true)
    setError('')
    try {
      await deleteOrder(order.id)
      toast.success('Pesanan berhasil dihapus.')
      onDeleted()
      onClose()
    } catch (err) {
      setError(getErrorMessage(err))
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-4">
      {error && <Alert>{error}</Alert>}
      <p className="text-sm">
        Pesanan motif <strong>{titleCase(order.motif)}</strong> sebanyak {order.quantity} potong dari {order.customerCity} tanggal{' '}
        {formatDate(order.orderDate)} akan dihapus. Tindakan ini tidak dapat dibatalkan.
      </p>
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Batal
        </Button>
        <Button variant="danger" loading={deleting} onClick={handleDelete}>
          Hapus
        </Button>
      </div>
    </div>
  )
}

/** Purpose: dialog konfirmasi hapus pesanan. Contract: openapi `DELETE /orders/{id}`. */
export default function DeleteOrderModal({ order, onClose, onDeleted }) {
  return (
    <Modal open={Boolean(order)} onClose={onClose} title="Hapus pesanan?">
      <DeleteConfirmation order={order} onClose={onClose} onDeleted={onDeleted} />
    </Modal>
  )
}
