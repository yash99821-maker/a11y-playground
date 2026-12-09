# NOTES: my components vs shadcn/ui

## What I built (`playground/`)
- `Modal.tsx`: `role="dialog"`, `aria-modal`, `aria-labelledby`, focus moves in on open, Tab/Shift+Tab trapped, Escape closes, focus returns to the trigger.
- `Tabs.tsx`: `tablist/tab/tabpanel`, roving `tabIndex`, Arrow keys (wrap), Home/End, automatic activation.
- `Disclosure.tsx`: button with `aria-expanded` + `aria-controls`, panel toggled with `hidden`.

## Keyboard-only test results
- **Modal:** Tab and Shift+Tab stay inside the dialog, Escape closes it, and focus returns to the "Open modal" button.
- **Tabs:** Left/Right arrows move between tabs (wrapping), Home and End jump to first and last tab, Tab moves into the panel.
- **Disclosure:** Enter and Space toggle the panel.
- `npm run typecheck` passes with no errors.

## What shadcn handles that I missed
shadcn's dialog and tabs are wrappers around Radix UI primitives. Gaps in my version:
1. **Background stays reachable for screen readers.** My modal relies on `aria-modal` only. Radix hides the rest of the page from assistive tech while the dialog is open.
2. **Focus trap is hand-written.** Mine only looks at a fixed list of selectors. Radix uses a dedicated focus scope.
3. **Scroll lock.** Mine only sets `overflow: hidden`, which can cause layout shift. Radix compensates for the scrollbar.
4. **Title and description wiring.** I wire `aria-labelledby` but no `aria-describedby`. shadcn has separate `DialogTitle` and `DialogDescription` parts.
5. **Tabs:** mine lacks vertical orientation, RTL direction and manual activation mode. Radix Tabs supports `orientation`, `dir` and `activationMode`.
6. **Animations:** shadcn adds enter/exit animation via `data-[state=...]` classes. Mine mounts and unmounts instantly.

## One gap I noticed myself
shadcn's dialog has a built-in close button with a hidden "Close" label using the `sr-only` class, so screen readers announce it. My modal only has a visible "Close" text button.
