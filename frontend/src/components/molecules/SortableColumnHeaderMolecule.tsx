import { TableAtom } from '@/components/atoms'
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'
import type { SortField, SortParams } from '@/types'

interface Props {
  label: string
  field: SortField
  sort: SortParams
  onSort: (params: SortParams) => void
}

export function SortableColumnHeaderMolecule({ label, field, sort, onSort }: Props) {
  const isActive = sort.field === field

  function handleClick() {
    if (!isActive) {
      onSort({ field, direction: 'asc' })
    } else {
      onSort({ field, direction: sort.direction === 'asc' ? 'desc' : 'asc' })
    }
  }

  return (
    <TableAtom.Head
      onClick={handleClick}
      className="cursor-pointer select-none hover:bg-muted/50 transition-colors"
    >
      <div className="flex items-center gap-1">
        {label}
        {isActive ? (
          sort.direction === 'asc' ? (
            <ArrowUp className="h-3.5 w-3.5" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5" />
          )
        ) : (
          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
        )}
      </div>
    </TableAtom.Head>
  )
}
