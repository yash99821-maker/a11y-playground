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
shadcn's `dialog.tsx` and `tabs.tsx` wrap a headless library (`@base-ui/react`) and only add styling and structure. Gaps in my version:
1. **Title and description parts.** shadcn exports `DialogTitle` and `DialogDescription` as separate components. I wire `aria-labelledby` by hand and have no `aria-describedby` at all.
2. **Behaviour is delegated to a library.** `dialog.tsx` has no focus-trap or Escape code, it imports it from `@base-ui/react/dialog`. I wrote my own Tab trap and focus return in about 30 lines using a keydown handler, and I rely on `aria-modal` to hide the rest of the page instead of making it inert.
3. **Enter/exit animation.** shadcn uses `data-open:animate-in` and `data-closed:animate-out` classes. My modal appears and disappears instantly.
4. **Composable layout parts.** `DialogHeader`, `DialogFooter` and a `showCloseButton` prop make the dialog reusable. Mine is one fixed component.
5. **Tabs are split into parts, with orientation and variants.** shadcn's `tabs.tsx` wraps `@base-ui/react/tabs` and exports `Tabs`, `TabsList`, `TabsTrigger` and `TabsContent` as separate components. `Tabs` takes an `orientation` prop (horizontal or vertical) and `TabsList` has a `variant` (default or line) built with `cva`. My version is one `Tabs` component that takes an array of tabs, only works horizontally, and has no variants.

## One gap I noticed myself
shadcn's dialog has a built-in close button with an icon and a hidden "Close" label using the `sr-only` class, so screen readers announce it. My modal only has a visible "Close" text button.
