# Security policy

Pilipinas Interface ships **source**, not a runtime package. Fixes land in
`apps/site/components`, `lib` and `hooks`, then in the generated registry JSON
under `apps/site/public/r/`. Consumers update by re-running
`npx shadcn@latest add @pilipinas/<item>`.

## Reporting a vulnerability

Please report privately through GitHub's security advisory form for this
repository: `https://github.com/haroldjeshua/pilipinas-interface/security/advisories/new`.
Do not open a public issue for an unfixed vulnerability.

Include the affected file or registry item, the impact, and a minimal
reproduction. You should receive an acknowledgement; fixes are published on
`main` and in regenerated registry artifacts.

## Supported versions

Only the latest commit on `main` and the registry artifacts generated from it
are supported. Older copy-in installs are owned by the consumer.

## Scope

- Registry source and generated `public/r/*.json`
- Documentation site dependencies and CI workflows

Third-party packages (Next.js, Base UI, Motion, Keyline, etc.) should be
reported to their own maintainers; we will upgrade our pins when an advisory
affects this repository.
