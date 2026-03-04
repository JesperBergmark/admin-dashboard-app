import * as React from "react"
import {
  DropdownMenuRootParticle,
  DropdownMenuTriggerParticle,
  DropdownMenuContentParticle,
  DropdownMenuItemParticle,
} from '@/components/particles/DropdownMenuParticles'

type DropdownMenuItem = {
  label: string
  onSelect: () => void
  disabled?: boolean
  variant?: 'default' | 'destructive'
}

interface Props {
  trigger: React.ReactNode
  items: DropdownMenuItem[]
  align?: 'start' | 'center' | 'end'
  disabled?: boolean
}

export function DropdownMenuAtom({ trigger, items, align = 'end', disabled }: Props) {
  return (
    <DropdownMenuRootParticle>
      <DropdownMenuTriggerParticle asChild disabled={disabled}>
        {trigger}
      </DropdownMenuTriggerParticle>
      <DropdownMenuContentParticle align={align}>
        {items.map((item) => (
          <DropdownMenuItemParticle
            key={item.label}
            onSelect={item.onSelect}
            disabled={item.disabled}
            variant={item.variant}
          >
            {item.label}
          </DropdownMenuItemParticle>
        ))}
      </DropdownMenuContentParticle>
    </DropdownMenuRootParticle>
  )
}
