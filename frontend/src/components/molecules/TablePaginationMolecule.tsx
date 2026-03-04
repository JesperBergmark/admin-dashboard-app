import { ButtonAtom, SelectAtom } from '@/components/atoms'

const PAGE_SIZE_OPTIONS = [10, 25, 50]

interface Props {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

export function TablePaginationMolecule({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: Props) {
  const totalPages = Math.ceil(total / pageSize)
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        {total === 0 ? 'No results' : `${from}–${to} of ${total}`}
      </p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-muted-foreground">Rows per page</span>
          <SelectAtom
            value={String(pageSize)}
            onValueChange={(v) => onPageSizeChange(Number(v))}
            options={PAGE_SIZE_OPTIONS.map((s) => ({ label: String(s), value: String(s) }))}
            className="w-16"
            size="sm"
          />
        </div>
        <div className="flex items-center gap-1">
          <ButtonAtom
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
          >
            Previous
          </ButtonAtom>
          <span className="text-sm px-2">
            {page} / {totalPages || 1}
          </span>
          <ButtonAtom
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
          >
            Next
          </ButtonAtom>
        </div>
      </div>
    </div>
  )
}
