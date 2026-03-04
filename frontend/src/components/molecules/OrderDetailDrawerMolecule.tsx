import { useEffect, useState } from 'react'
import { SheetAtom, ButtonAtom, InputAtom, SelectAtom, SeparatorAtom } from '@/components/atoms'
import { ORDER_STATUSES } from '@/types'
import type { Order, OrderStatus } from '@/types'

interface Props {
  order: Order | null
  onClose: () => void
  onSave: (id: string, title: string, status: OrderStatus) => Promise<void>
  isSaving: boolean
}

export function OrderDetailDrawerMolecule({ order, onClose, onSave, isSaving }: Props) {
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState<OrderStatus>('Active')

  useEffect(() => {
    if (order) {
      setTitle(order.title)
      setStatus(order.status)
    }
  }, [order])

  async function handleSave() {
    if (!order) return
    await onSave(order.id, title, status)
    onClose()
  }

  const isDirty = order && (title !== order.title || status !== order.status)

  return (
    <SheetAtom
      open={!!order}
      onOpenChange={(open) => !open && onClose()}
      title="Order details"
      className="sm:max-w-md flex flex-col"
      footer={
        <>
          <ButtonAtom variant="outline" onClick={onClose}>
            Cancel
          </ButtonAtom>
          <ButtonAtom onClick={handleSave} disabled={!isDirty || isSaving || !title.trim()}>
            {isSaving ? 'Saving...' : 'Save changes'}
          </ButtonAtom>
        </>
      }
    >
      {order && (
        <div className="flex-1 flex flex-col gap-5 p-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">ID</label>
            <p className="text-sm text-muted-foreground font-mono">{order.id}</p>
          </div>

          <SeparatorAtom />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="order-title" className="text-sm font-medium">
              Title
            </label>
            <InputAtom
              id="order-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Status</label>
            <SelectAtom
              value={status}
              onValueChange={(v) => setStatus(v as OrderStatus)}
              options={ORDER_STATUSES.map((s) => ({ label: s, value: s }))}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Created</label>
            <p className="text-sm text-muted-foreground">
              {new Date(order.createdAt).toLocaleString('sv-SE')}
            </p>
          </div>
        </div>
      )}
    </SheetAtom>
  )
}
