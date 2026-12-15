# Sheet: interaction and motion contract

Status: **decided, implemented.** This was the gate recorded in the master context before a Sheet component could ship.

## Purpose

A Sheet is an edge-anchored panel for contextual detail, navigation or a mobile flow. Dialog remains the centered, focused interruption for one decision. The two keep distinct public APIs even though both are overlays.

## Contract

| Concern | Decision |
|---|---|
| Sides | `bottom` default, `top`, `left`, `right`. Positioning is CSS; Base UI Drawer supplies swipe direction and state attributes |
| Inset | `container` scopes the panel and backdrop to a bounded region instead of the viewport edge |
| Sizing | `sm`, `md`, `lg` presets per side, or a custom length. The panel never shrinks its hit areas |
| Modal | Pass through Base UI Drawer: `true`, `false`, or `trap-focus`. Default `true` |
| Backdrop | `scrim`, `blur`, `transparent`, `none`; same vocabulary as Dialog but rendered inside Sheet, not shared |
| Dismissal | Backdrop, Escape, close button, and swipe on the matching side. `dismissible={false}` disables pointer dismissal |
| Snap points | Bottom side only, passed through to Drawer. Other sides omit them |
| Motion | CSS transform on `data-starting-style` / `data-ending-style` using the project's drawer easing; reduced motion removes movement and keeps opacity. Base UI's swipe variables stay in the transform so a drag follows the pointer |
| Composition | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetFooter`, `SheetClose` |

## Boundaries

- No GSAP. Motion already covers springs, and Drawer covers gestures.
- No universal overlay abstraction. Shared primitives already exist in `springs`, `popup`, `elevated`, surface/shape contexts, z-index tokens and the root `MotionConfig`.
- Dialog and Sheet share one backdrop vocabulary and one class resolver in `lib/overlay-backdrop.ts`. Each component still renders its own backdrop element, because dismissal and swipe semantics differ.
- No native `<dialog>` rewrite. Base UI Drawer extends Dialog with gestures, snap points and non-modal behavior.
- Do not invent snap points or swipe directions without a real panel that needs them.
