import * as React from "react"
import {
  SheetRootParticle,
  SheetContentParticle,
  SheetHeaderParticle,
  SheetTitleParticle,
  SheetFooterParticle,
} from '@/components/particles/SheetParticles'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  children: React.ReactNode
  footer?: React.ReactNode
  side?: 'top' | 'right' | 'bottom' | 'left'
  className?: string
}

export function SheetAtom({ open, onOpenChange, title, children, footer, side, className }: Props) {
  return (
    <SheetRootParticle open={open} onOpenChange={onOpenChange}>
      <SheetContentParticle side={side} className={className}>
        <SheetHeaderParticle>
          <SheetTitleParticle>{title}</SheetTitleParticle>
        </SheetHeaderParticle>
        {children}
        {footer && <SheetFooterParticle>{footer}</SheetFooterParticle>}
      </SheetContentParticle>
    </SheetRootParticle>
  )
}
