import { CheckboxAtom } from '@/components/atoms'

interface Props {
  id: string
  checked: boolean
  onChange: (id: string) => void
}

export function RowCheckboxMolecule({ id, checked, onChange }: Props) {
  return (
    <CheckboxAtom
      checked={checked}
      onCheckedChange={() => onChange(id)}
      aria-label={`Select row ${id}`}
    />
  )
}
