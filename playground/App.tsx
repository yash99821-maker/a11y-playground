import { useState } from 'react'
import Modal from './Modal'
import Tabs from './Tabs'
import Disclosure from './Disclosure'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main className="wrap">
      <h1>Accessible components playground</h1>

      <section>
        <h2>Modal dialog</h2>
        <button type="button" onClick={() => setOpen(true)}>Open modal</button>
        <Modal open={open} onClose={() => setOpen(false)} title="Delete recipe?">
          <p>Tab cycles inside this dialog. Escape closes it and focus returns to the button.</p>
          <input aria-label="Reason (optional)" placeholder="Reason (optional)" />
        </Modal>
      </section>

      <section>
        <h2>Tabs</h2>
        <Tabs
          label="Recipe details"
          tabs={[
            { id: 'ingredients', label: 'Ingredients', content: <p>Pasta, tomato, basil.</p> },
            { id: 'steps', label: 'Steps', content: <p>Boil, mix, serve.</p> },
            { id: 'notes', label: 'Notes', content: <p>Use fresh basil.</p> },
          ]}
        />
      </section>

      <section>
        <h2>Disclosure</h2>
        <Disclosure summary="Show nutrition info">
          <p>About 420 kcal per serving.</p>
        </Disclosure>
      </section>
    </main>
  )
}
