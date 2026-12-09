import { useId, useState } from 'react'
import type { ReactNode } from 'react'

// Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
interface DisclosureProps {
  summary: string
  children: ReactNode
}

export default function Disclosure({ summary, children }: DisclosureProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div>
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        {summary}
      </button>
      <div id={panelId} hidden={!open}>
        {children}
      </div>
    </div>
  )
}
