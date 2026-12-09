import { useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'

// Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ (automatic activation)
export interface TabItem {
  id: string
  label: string
  content: ReactNode
}

interface TabsProps {
  tabs: TabItem[]
  label: string
}

export default function Tabs({ tabs, label }: TabsProps) {
  const [selected, setSelected] = useState(0)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()

  function select(index: number) {
    setSelected(index)
    refs.current[index]?.focus()
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = tabs.length - 1
    if (e.key === 'ArrowRight') select(selected === last ? 0 : selected + 1)
    else if (e.key === 'ArrowLeft') select(selected === 0 ? last : selected - 1)
    else if (e.key === 'Home') select(0)
    else if (e.key === 'End') select(last)
    else return
    e.preventDefault()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={handleKeyDown} className="tablist">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el }}
            role="tab"
            type="button"
            id={`${base}-tab-${t.id}`}
            aria-selected={selected === i}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={selected === i ? 0 : -1} // roving tabindex
            onClick={() => setSelected(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={selected !== i}
          tabIndex={0}
        >
          {t.content}
        </div>
      ))}
    </div>
  )
}
