import { TableAtom } from '@/components/atoms'
import { RowCheckboxMolecule, StatusBadgeMolecule } from '@/components/molecules'
import type { Order } from '@/types'

interface Props {
  order: Order
  isSelected: boolean
  onSelect: (id: string) => void
  onRowClick: (order: Order) => void
}

export function OrderTableRowMolecule({ order, isSelected, onSelect, onRowClick }: Props) {
  const formattedDate = new Date(order.createdAt).toLocaleDateString('sv-SE')

  return (
    <TableAtom.Row
      className="cursor-pointer hover:bg-muted/50"
      data-selected={isSelected}
      onClick={() => onRowClick(order)}
    >
      <TableAtom.Cell onClick={(e) => e.stopPropagation()}>
        <RowCheckboxMolecule id={order.id} checked={isSelected} onChange={onSelect} />
      </TableAtom.Cell>
      <TableAtom.Cell className="font-medium">{order.title}</TableAtom.Cell>
      <TableAtom.Cell>
        <StatusBadgeMolecule status={order.status} />
      </TableAtom.Cell>
      <TableAtom.Cell className="text-muted-foreground">{formattedDate}</TableAtom.Cell>
    </TableAtom.Row>
  )
}
