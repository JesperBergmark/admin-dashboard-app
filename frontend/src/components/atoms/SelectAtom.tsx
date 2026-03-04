import {
  SelectRootParticle,
  SelectTriggerParticle,
  SelectValueParticle,
  SelectContentParticle,
  SelectItemParticle,
} from '@/components/particles/SelectParticles'

type SelectOption = { label: string; value: string }

interface Props {
  value: string
  onValueChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  className?: string
  size?: 'sm' | 'default'
  disabled?: boolean
}

export function SelectAtom({ value, onValueChange, options, placeholder, className, size, disabled }: Props) {
  return (
    <SelectRootParticle value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTriggerParticle className={className} size={size}>
        <SelectValueParticle placeholder={placeholder} />
      </SelectTriggerParticle>
      <SelectContentParticle>
        {options.map((option) => (
          <SelectItemParticle key={option.value} value={option.value}>
            {option.label}
          </SelectItemParticle>
        ))}
      </SelectContentParticle>
    </SelectRootParticle>
  )
}
