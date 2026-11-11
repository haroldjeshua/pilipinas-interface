# Contributing to Pilipinas Interface

Thanks for your interest. The current contribution focus is the primary
documentation and the `@pilipinas/themes` package contract.

---

## Prerequisites

- **Node.js** >= 22
- **pnpm** >= 10 (install: `npm install -g pnpm@latest`)
- **Git**

---

## Setup

```bash
git clone https://github.com/haroldjeshua/pilipinas-interface.git
cd pilipinas-interface
pnpm install
pnpm dev
```

Opens the site at [http://localhost:3000](http://localhost:3000).

---

## Development Workflow

| Command                 | What it does                        |
| ----------------------- | ----------------------------------- |
| `pnpm dev`              | Start dev servers (site + packages) |
| `pnpm build`            | Build all packages and apps         |
| `pnpm test`             | Run all tests                       |
| `pnpm run test:package` | Verify the packed public package    |
| `pnpm run lint`         | Lint all workspaces                 |
| `pnpm run format:check` | Check formatting (Prettier)         |
| `pnpm run format`       | Auto-format all files               |

Run these before committing:

```bash
pnpm run format:check
pnpm run lint
pnpm exec tsc --noEmit -C apps/site
pnpm exec tsc --noEmit -C packages/themes
pnpm run test
pnpm run test:package
```

---

## Project Structure

```
pilipinas-interface/
├── apps/site/           → Next.js documentation app
├── packages/themes/     → @pilipinas/themes
├── apps/site/content/   → Public docs and deferred source material
└── plans/               → Bounded implementation plans
```

---

## How to Contribute

### Issues

- **Bug report** — open an issue with steps to reproduce, expected vs. actual behavior, and environment details.
- **Feature request** — describe the problem you're solving, not just the feature. Explain how it serves the project's builder-first, backend-free, Philippine-context guardrails.

### Pull Requests

1. Fork the repo and create a branch from `main`.
2. Make your changes. Keep them scoped to a single concern.
3. Run the checks above and make sure they pass.
4. Open a PR with a clear title and description.
5. In the description, note which phase this serves (if applicable).

### Current priorities

- Fix inaccurate or unclear primary documentation.
- Improve the tested `@pilipinas/themes` package contract.
- Add package tests that exercise the packed artifact.
- Report accessibility, integration, or documentation defects with a
  reproducible example.

Research, experiments, patterns, registries, templates, and additional packages
are deferred. Discuss work in those areas before opening a pull request. Existing
source remains in `apps/site/content/` for later review; the root `content/` tree
is legacy and must not receive new contributions.

---

## Coding Conventions

- **TypeScript strict mode** enabled in all packages
- **Tailwind v4** for styling — use CSS variables from `@pilipinas/themes` for tokens
- **React Server Components** by default in `apps/site`; mark client components explicitly
- **No blanket `any`** — prefer `unknown` if you must escape strict typing
- **Imports** — use path aliases (`@/` for apps/site)
- **Naming** — `PascalCase` for components, `camelCase` for functions/variables, `kebab-case` for files
- **Formatting** — Prettier with default config (2 spaces, no semicolons)
- **CSS** — Tailwind utility classes first; CSS custom properties for theme values; avoid inline styles

---

## Review Criteria

Before a contribution is accepted, it should pass these checks:

1. **Is it for builders, not end users?** — The output should help someone build, not serve as a finished product.
2. **Does it need a backend to be useful?** — If yes, it's an application. Defer it.
3. **Is the reasoning documented?** — Someone should be able to disagree productively, not just ignore it.
4. **Does it serve a Filipino context specifically?** — Generic solutions belong elsewhere.

---

## Code of Conduct

Be respectful. This project is open to everyone regardless of experience level, identity, or background. Disagreement is fine; personal attacks are not.
