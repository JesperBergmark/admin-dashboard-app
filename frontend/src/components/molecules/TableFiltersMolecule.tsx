import { InputAtom, SelectAtom } from '@/components/atoms'
import { ORDER_STATUSES } from '@/types'
import type { FilterParams, OrderStatus } from '@/types'

const STATUS_OPTIONS: Array<OrderStatus | 'All'> = ['All', ...ORDER_STATUSES]

interface Props {
  filters: FilterParams
  onChange: (filters: Partial<FilterParams>) => void
}

export function TableFiltersMolecule({ filters, onChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      <InputAtom
        placeholder="Search orders..."
        value={filters.search}
        onChange={(e) => onChange({ search: e.target.value })}
        className="max-w-xs"
      />
      <SelectAtom
        value={filters.status}
        onValueChange={(value) => onChange({ status: value as FilterParams['status'] })}
        options={STATUS_OPTIONS.map((s) => ({ label: s, value: s }))}
        placeholder="Status"
        className="w-36"
      />
    </div>
  )
}
