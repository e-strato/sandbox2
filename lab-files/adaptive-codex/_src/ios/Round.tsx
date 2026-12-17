import { useId, useState, type ReactNode } from 'react'
import { Button } from '@/atoms/Button'

export function Round({ label, children }: { label: ReactNode, children: ReactNode }) {
  const [open, set] = useState(true)
  const id = useId()
  return <>
    <Button variant="ghost" size="m" className="bracket__rn" iconEnd={open ? 'chevron-up' : 'chevron-down'}
      aria-expanded={open} aria-controls={id} onClick={() => set(!open)}><span>{label}</span></Button>
    <div id={id} hidden={!open} className="bracket__ms">{children}</div>
  </>
}
