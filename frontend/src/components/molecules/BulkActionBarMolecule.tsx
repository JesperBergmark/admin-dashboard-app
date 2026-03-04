import { ButtonAtom, DropdownMenuAtom } from '@/components/atoms'
import { ChevronDown, X } from 'lucide-react'
import { ORDER_STATUSES } from '@/types'
import type { OrderStatus } from '@/types'

interface Props {
  selectedCount: number
  onBulkUpdate: (status: OrderStatus) => void
  onClearSelection: () => void
  isLoading: boolean
}

export function BulkActionBarMolecule({ selectedCount, onBulkUpdate, onClearSelection, isLoading }: Props) {
  if (selectedCount === 0) return null

  return (
    <div className="flex items-center gap-3 px-4 h-9 flex-1 bg-primary text-primary-foreground rounded-lg">
      <span className="text-sm font-medium">
        {selectedCount} {selectedCount === 1 ? 'row' : 'rows'} selected
      </span>
      <div className="flex items-center gap-2 ml-auto">
        <DropdownMenuAtom
          disabled={isLoading}
          trigger={
            <ButtonAtom variant="secondary" size="sm" disabled={isLoading} className="gap-1">
              Set status <ChevronDown className="h-3.5 w-3.5" />
            </ButtonAtom>
          }
          items={ORDER_STATUSES.map((status) => ({
            label: status,
            onSelect: () => onBulkUpdate(status),
          }))}
        />
        <ButtonAtom variant="ghost" size="icon" onClick={onClearSelection} className="h-8 w-8 text-primary-foreground hover:bg-primary/80">
          <X className="h-4 w-4" />
        </ButtonAtom>
      </div>
    </div>
  )
}
