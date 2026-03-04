import { TableAtom, CheckboxAtom } from '@/components/atoms'
import { OrderTableRowMolecule, SortableColumnHeaderMolecule } from '@/components/molecules'
import type { Order, SortParams } from '@/types'

interface Props {
  orders: Order[]
  selectedIds: string[]
  sort: SortParams
  onSort: (params: SortParams) => void
  onToggleRow: (id: string) => void
  onSelectAll: (ids: string[]) => void
  onRowClick: (order: Order) => void
  isLoading: boolean
  isError: boolean
}

export function OrdersTableOrganism({
  orders,
  selectedIds,
  sort,
  onSort,
  onToggleRow,
  onSelectAll,
  onRowClick,
  isLoading,
  isError,
}: Props) {
  const allSelected = orders.length > 0 && orders.every((o) => selectedIds.includes(o.id))
  const someSelected = orders.some((o) => selectedIds.includes(o.id)) && !allSelected

  function handleSelectAll() {
    if (allSelected) {
      onSelectAll([])
    } else {
      onSelectAll(orders.map((o) => o.id))
    }
  }

  return (
    <TableAtom>
      <TableAtom.Header>
        <TableAtom.Row>
          <TableAtom.Head className="w-10">
            <CheckboxAtom
              checked={allSelected}
              data-state={someSelected ? 'indeterminate' : undefined}
              onCheckedChange={handleSelectAll}
              aria-label="Select all rows"
            />
          </TableAtom.Head>
          <SortableColumnHeaderMolecule
            label="Title"
            field="title"
            sort={sort}
            onSort={onSort}
          />
          <SortableColumnHeaderMolecule
            label="Status"
            field="status"
            sort={sort}
            onSort={onSort}
          />
          <SortableColumnHeaderMolecule
            label="Created"
            field="createdAt"
            sort={sort}
            onSort={onSort}
          />
        </TableAtom.Row>
      </TableAtom.Header>
      <TableAtom.Body>
        {isLoading && (
          <TableAtom.Row>
            <TableAtom.Cell colSpan={4} className="text-center py-12 text-muted-foreground">
              Loading...
            </TableAtom.Cell>
          </TableAtom.Row>
        )}
        {isError && !isLoading && (
          <TableAtom.Row>
            <TableAtom.Cell colSpan={4} className="text-center py-12 text-destructive">
              Failed to load orders. Please try again.
            </TableAtom.Cell>
          </TableAtom.Row>
        )}
        {!isLoading && !isError && orders.length === 0 && (
          <TableAtom.Row>
            <TableAtom.Cell colSpan={4} className="text-center py-12 text-muted-foreground">
              No orders found.
            </TableAtom.Cell>
          </TableAtom.Row>
        )}
        {!isLoading &&
          !isError &&
          orders.map((order) => (
            <OrderTableRowMolecule
              key={order.id}
              order={order}
              isSelected={selectedIds.includes(order.id)}
              onSelect={onToggleRow}
              onRowClick={onRowClick}
            />
          ))}
      </TableAtom.Body>
    </TableAtom>
  )
}
