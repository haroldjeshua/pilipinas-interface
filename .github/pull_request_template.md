## What changed

<!-- One paragraph. Link the issue or decision note if there is one. -->

## Admission sentence

<!-- For a component, pattern or expression, quote the sentence from CONTRIBUTING.md. -->

## Verification

Run from `apps/site` unless the command says repo root:

- [ ] `npm run check:drift`
- [ ] `npx tsc --noEmit`
- [ ] `pnpm lint` (repo root)
- [ ] `npx vitest run`
- [ ] `npx next build`

If registry source changed:

- [ ] `node scripts/build-registry.mjs`
- [ ] `node scripts/smoke-install.mjs <item> --from <local-registry-url>`
- [ ] Generated `public/r/*.json` committed, not hand-edited

## Checklist

- [ ] Docs page, catalog, guidance, contract and `SKILL.md` inventory updated if the public surface changed
- [ ] Semantic tokens and supported variants used; no new icon library
- [ ] Accessibility and keyboard behaviour preserved
- [ ] Stale decisions and intentional exceptions recorded in the relevant backlog
