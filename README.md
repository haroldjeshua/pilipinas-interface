# Pilipinas Interface

[![CI](https://github.com/haroldjeshua/pilipinas-interface/actions/workflows/ci.yml/badge.svg)](https://github.com/haroldjeshua/pilipinas-interface/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A design and frontend foundation for Filipino builders — developers, designers, civic technologists, students, startups, nonprofits, and independent makers.

**It is infrastructure, not a product.** Tokens, patterns, research, and reference code that anyone can copy, adapt, and build on.

---

## What This Is

Every builder of Filipino digital products starts from zero on decisions that should already have good answers:

- What color system communicates trust and urgency in a Filipino context?
- How do you structure an address form when barangay/municipality/province hierarchies don't map to off-the-shelf components?
- How do you handle Filipino/English code-switching in UI copy without it looking like an afterthought?

Pilipinas Interface answers these questions once, publishes them openly, grounds them in documented reasoning, and makes them easy to adopt.

[Read the full project scope →](PROJECT.md)

---

## Quick Start

```bash
git clone https://github.com/haroldjeshua/pilipinas-interface.git
cd pilipinas-interface
pnpm install
pnpm dev
```

Opens [http://localhost:3000](http://localhost:3000) with the site and token explorer.

---

## Project Structure

```
pilipinas-interface/
├── apps/
│   └── site/              → Public site: docs, token explorer, patterns
├── packages/
│   └── themes/            → @pilipinas/themes (token foundation)
├── content/
│   ├── research/          → Research notes (MDX)
│   ├── patterns/          → Pattern docs + reference code
│   └── experiments/       → Lab work, no commitment implied
```

---

## Packages

### @pilipinas/themes

The token foundation — color ramps, type scale, spacing, radii, motion, and semantic roles for light and dark mode. Ships as CSS custom properties with TypeScript types and Tailwind v4 integration.

---

## Phases

| Phase                                          | Status      |
| ---------------------------------------------- | ----------- |
| **0** — Foundation (monorepo, site, docs)      | Complete    |
| **1** — @pilipinas/themes v0                   | Complete    |
| **2** — First patterns (forms & service flows) | In progress |
| **3** — Pattern expansion + community          | Not started |
| **4** — Registry, templates, open release      | Not started |

[Detailed phase plan →](PHASES.md)

---

## Contributing

This is an early-stage, solo-built project looking for its first contributors.

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions, coding conventions, and how to submit a pattern.

---

## License

[MIT](LICENSE)
