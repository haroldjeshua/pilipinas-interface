# Design Studio experiment — OP exploration record (2026-12-14)

Branch: `experiment/design-studio-op`. This branch holds only this record.
The experiment itself lives outside this repository and must stay there.

## Isolation

- Design Studio v0.6.1 installed at `C:\code\openideas\design-studio-op`
  (local commit `e8ad0e4`, not pushed).
- Required Node 24 + pnpm 12 supplied by a portable mise binary inside the
  experiment folder (`.tools/`). No global toolchain or Pilipinas-Interface
  dependency was changed.
- Pilipinas-Interface `main` was not modified by the experiment.

## What was built there

- Registered contributor `harold`.
- New `op` system: archive theme tokens, institution and interface context
  docs separating verified facts, decisions, assumptions, and open questions.
- `harold/op-website` prototype: home, news, communications, issuances
  register, document detail, IA diagram, project brief, experiment notes.
- Fonts via Fontsource in the OP system workspace (Cormorant Garamond,
  Inter, JetBrains Mono). Redaction, Paper Mono, and Allo fall back; real
  font files are a transfer requirement.

## Platform finding (Windows)

Design Studio v0.6.1 has a Windows bug in its import guard:
`packageName()` exempts POSIX-absolute imports but not drive-letter paths,
so Vite's HMR self-import trips the guard in dev and in `pnpm build`.
Verified pre-existing on a pristine worktree (stock Echo sample fails
identically). The experiment copy carries a one-line local patch
(exempt `[a-zA-Z]:[\\/]` paths), marked as an upstream fix candidate.
With it, `pnpm check` and `pnpm build` pass. Without it on Windows,
treat builds as blocked upstream.

## Evaluation

Useful: context, decisions, diagrams, and screens in one owned folder;
scripted prototype creation; explicit system assignment; declared-token
inventory enforced by the checker (50 missing tokens caught and declared
deliberately); contributor scope prevents accidental edits to samples.

Limits: fonts and components do not transfer directly (rebuild against
Pilipinas-Interface primitives, bundle real font files); token values are
copied by role so drift is a known cost; Paper remains faster for pure
visual direction posters; the Windows guard bug blocks unpatched builds.

## Recommendation

Keep Design Studio as the exploration layer for Systems work: explore
identity, hierarchy, and patterns there with decisions recorded beside
screens, then promote approved decisions into Pilipinas-Interface through
the normal spec and implementation path. Do not adopt it as a production
toolchain until the Windows guard fix lands upstream. OP implementation
on `main` is unchanged by this experiment.
