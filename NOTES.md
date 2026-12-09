# NOTES: my components vs shadcn/ui

## What I built (`playground/`)
- `Modal.tsx`: `role="dialog"`, `aria-modal`, `aria-labelledby`, focus moves in on open, Tab/Shift+Tab trapped, Escape closes, focus returns to the trigger.
- `Tabs.tsx`: `tablist/tab/tabpanel`, roving `tabIndex`, Arrow keys (wrap), Home/End, automatic activation.
- `Disclosure.tsx`: button with `aria-expanded` + `aria-controls`, panel toggled with `hidden`.

## Keyboard-only test results
<!-- Fill in after you really test with the keyboard. Example: "Modal: Tab cycles inside, Escape closes, focus returns to Open button. OK." -->

## What shadcn handles that I missed
shadcn's dialog and tabs are wrappers around Radix UI primitives. Gaps in my version:
1. **Background stays reachable for screen readers.** My modal relies on `aria-modal` only. Radix hides the rest of the page from assistive tech while the dialog is open.
2. **Focus trap is hand-written.** Mine only looks at a fixed list of selectors. Radix uses a dedicated focus-scope that also handles elements added later and clicks outside.
3. **No scroll lock handling beyond `overflow: hidden`.** Mine can cause layout shift (scrollbar disappears). Radix compensates for it.
4. **Title and description wiring.** I wire `aria-labelledby` but no `aria-describedby`. Radix has Dialog Title and Description parts and warns when they are missing.
5. **Tabs:** mine lacks vertical orientation, RTL direction and manual activation mode. Radix Tabs supports `orientation`, `dir` and `activationMode`.
6. **Animations and unmount:** shadcn adds enter/exit animation via data-state attributes. Mine just mounts/unmounts instantly.

## One gap I noticed myself
<!-- Open src/components/ui/dialog.tsx and tabs.tsx after running the shadcn commands. Write one thing you found there that is not listed above. -->
