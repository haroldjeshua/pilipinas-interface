# On this page: registry promotion

Status: implemented.

## Change

The working `OnThisPage` module moved from `apps/site/components/on-this-page.tsx`
to `apps/site/components/ui/on-this-page.tsx` so it can ship as a
`registry:ui` item without a second implementation. The old path is now a thin
client wrapper that owns the site route gate: the rail renders only when the
caller supplies explicit items or the pathname starts with `/docs/components/`.
The registry module has no knowledge of our routes.

The two existing call sites, `components/docs-article.tsx` and
`components/systems/entry-system-shell.tsx`, were not changed. The wrapper
re-exports `TocItem` so the System shell's type import keeps resolving.

The item gained an optional `scope` selector (default `[data-toc-scope]`) so a
page with more than one candidate scope can target its own headings, and the
click scroll now uses instant scrolling under reduced motion.

## Why

This is an architectural change under the repository guidance: a source module
moved between directories and a site-only concern was split out of a registry
item. It is recorded here rather than in a rule file because it describes one
promotion, not a convention.

The route gate must stay in the site wrapper. A consumer installing
`@pilipinas/on-this-page` gets a contents rail, not an opinion about which of
our routes deserve one.

## Follow-ups

Changes to `data-toc-scope` or `data-toc-ignore` markup affect both the docs
shell and the System shells; review both consumers when editing `scanScope`.
