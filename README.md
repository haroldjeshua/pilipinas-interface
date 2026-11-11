# Pilipinas Interface

[![CI](https://github.com/haroldjeshua/pilipinas-interface/actions/workflows/ci.yml/badge.svg)](https://github.com/haroldjeshua/pilipinas-interface/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

An open-source design and frontend foundation for people building software in
the Philippines.

The current artifact is `@pilipinas/themes`, a pre-release package of semantic
CSS tokens with Tailwind v4 bindings and an optional React provider. It is not
published to npm yet.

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

```
pilipinas-interface/
├── apps/
│   └── site/              → Public documentation and internal source material
├── packages/
│   └── themes/            → @pilipinas/themes
└── plans/                 → Bounded implementation plans
```

## Current scope

### @pilipinas/themes

The package provides primitive and semantic tokens, light and dark mode, a
Tailwind v4 entry point, and React theme preference handling.

Research, experiments, patterns, registries, templates, and additional packages
are not public artifacts yet. Their source may exist in the repository while it
is reviewed or deferred.

Read the [documentation](https://pilipinas-interface.vercel.app/docs) and
[project status](https://pilipinas-interface.vercel.app/docs/project).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions and coding
conventions.

## License

[MIT](LICENSE)
