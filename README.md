# Pilipinas Interface

[![CI](https://github.com/haroldjeshua/pilipinas-interface/actions/workflows/ci.yml/badge.svg)](https://github.com/haroldjeshua/pilipinas-interface/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

An open-source design engineering initiative exploring and enhancing the state
of design in the Philippines — and an open-source design and frontend
foundation for people building software in the Philippines.

Pilipinas Interface (PH-INT) provides design foundations, a React UI component
library, reusable interface patterns, interactive documentation, and
agent-native workflows for Filipino designers, frontend developers, independent
builders, and product teams. Philippines-first in audience and context,
globally expandable in architecture. Its flagship demonstration, PH.GOV
(pilipinas.gov), is an independent, unofficial public-service portal concept —
a future phase, not this repository.

The current artifact is `@pilipinas/themes`, a pre-release package of semantic
CSS tokens with Tailwind v4 bindings and an optional React provider. It is not
published to npm yet.

## Direction

The project follows a phased roadmap (see [phases and status][phases]):
strategic realignment → design-system architecture → foundations and components
→ patterns and documentation → agent-native workflows and distribution → PH.GOV
→ case study and publication. Phases 01–03 are complete; Phase 04 (foundations
and component library implementation) is in progress — `@pilipinas/themes` now
ships a single token source, a dark-mode brand remap, and a regenerated
Tailwind v4 binding.

[phases]: .agents/docs/PHASES.md

## Run the repository

```bash
git clone https://github.com/haroldjeshua/pilipinas-interface.git
cd pilipinas-interface
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the documentation
site.

## Verify the package

```bash
pnpm test:package
```

This builds a tarball and installs it in a clean temporary project. It verifies
the artifact rather than relying only on workspace links.

## Project structure

```text
pilipinas-interface/
├── apps/
│   └── site/              → Public documentation site and content source
├── packages/
│   └── themes/            → @pilipinas/themes
├── .agents/docs/          → Authoritative project docs (identity, roadmap, decisions)
└── plans/                 → Bounded implementation plans
```

## Current scope

### @pilipinas/themes

The package provides primitive and semantic tokens, light and dark mode, a
Tailwind v4 entry point, and React theme preference handling.

Research, experiments, patterns, registries, templates, and additional packages
are not public artifacts yet. Their source may exist in the repository while it
is reviewed or deferred. Publication resumes incrementally, one mature artifact
at a time, under the Phase 05 gates (see `DECISIONS.md` D-015).

Read the [documentation](https://pilipinas-interface.vercel.app/docs) and
[project status](https://pilipinas-interface.vercel.app/docs/project).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions and coding
conventions.

## License

[MIT](LICENSE)
