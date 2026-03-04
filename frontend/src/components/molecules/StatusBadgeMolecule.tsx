import { BadgeAtom } from '@/components/atoms'
import type { OrderStatus } from '@/types'

const statusConfig: Record<OrderStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  Active: { label: 'Active', variant: 'default' },
  Inactive: { label: 'Inactive', variant: 'secondary' },
  Archived: { label: 'Archived', variant: 'outline' },
}

interface Props {
  status: OrderStatus
}

export function StatusBadgeMolecule({ status }: Props) {
  const config = statusConfig[status]
  return <BadgeAtom variant={config.variant}>{config.label}</BadgeAtom>
}
