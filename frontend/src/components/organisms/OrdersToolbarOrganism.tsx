import { BulkActionBarMolecule, TableFiltersMolecule } from '@/components/molecules'
import type { FilterParams, OrderStatus } from '@/types'

interface Props {
  filters: FilterParams
  onFiltersChange: (updated: Partial<FilterParams>) => void
  selectedCount: number
  onBulkUpdate: (status: OrderStatus) => void
  onClearSelection: () => void
  isBulkLoading: boolean
}

export function OrdersToolbarOrganism({
  filters,
  onFiltersChange,
  selectedCount,
  onBulkUpdate,
  onClearSelection,
  isBulkLoading,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      <TableFiltersMolecule filters={filters} onChange={onFiltersChange} />
      <BulkActionBarMolecule
        selectedCount={selectedCount}
        onBulkUpdate={onBulkUpdate}
        onClearSelection={onClearSelection}
        isLoading={isBulkLoading}
      />
    </div>
  )
}
