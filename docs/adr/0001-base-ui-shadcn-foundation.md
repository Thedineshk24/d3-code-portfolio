# Base UI shadcn/ui Foundation

- **Status:** superseded by [0004](0004-daybreak-scroll-staged-site.md)

We will build interactive UI primitives (dialogs/drawers, popovers, selects, tooltips, switches) using `shadcn/ui` backed by Base UI (`@base-ui/react`) rather than Radix UI primitives. Base UI aligns with the Portfolio Owner's production migration experience at Docthub, exposes origin-aware CSS variables (`--transform-origin`) required for crisp popover scaling, and avoids mixing two headless primitive ecosystems later.
