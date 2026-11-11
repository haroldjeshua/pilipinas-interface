# ARCHITECTURE_POSITIONING.md

> **Deprecated (2026-11-11, Phase 02).** This document describes the
> pre-realignment "future documentation structure" (Home / Get Started /
> Foundations / Packages / Patterns / Research / Community) and pre-Phase-4
> sequencing. It is kept for historical reference only. The authoritative
> current architecture is `.agents/docs/ARCHITECTURE.md`; the roadmap is
> `.agents/docs/PHASES.md`; distribution and gating are in `.agents/docs/DECISIONS.md`.

# Pilipinas Interface — Architecture & Positioning

## Purpose

This document defines where Pilipinas Interface sits within the modern frontend ecosystem and how future builders should understand, use, and extend the project.

This is a positioning document, not a technical specification.

---

# The Core Realization

Pilipinas Interface is **not**:

- A React framework
- A UI library
- A component primitive library
- A Tailwind replacement
- A shadcn/ui alternative
- A Radix UI alternative
- A Base UI alternative

Attempting to become any of the above would dilute the mission and create unnecessary maintenance burden.

Instead:

> Pilipinas Interface is an ecosystem layer built on top of modern React tooling.

Its purpose is to bridge the gap between excellent frontend foundations and the realities of building software in and for the Philippines.

---

# The Stack

A Filipino builder should be able to adopt Pilipinas Interface without replacing their existing workflow.

The expected stack looks like:

```txt
TypeScript
    ↓
React
    ↓
Framework
(Next.js, TanStack Start, React Router, Vite, etc.)
    ↓
Tailwind CSS
    ↓
Component Layer
(shadcn/ui, Base UI, Radix UI, React Aria, etc.)
    ↓
Pilipinas Interface
    ↓
Application
```

Examples of applications:

- Government portals
- Civic technology
- School systems
- Healthcare platforms
- Agriculture tools
- Tourism experiences
- Business applications
- Community platforms

Pilipinas Interface should complement existing tools rather than compete with them.

---

# The Role of shadcn/ui

shadcn/ui is a foundational dependency in the ecosystem.

Pilipinas Interface does not replace it.

Instead:

```txt
React
    ↓
Tailwind
    ↓
shadcn/ui
    ↓
Pilipinas Interface
```

The project should assume builders are already familiar with:

- React
- TypeScript
- Tailwind
- shadcn/ui

This dramatically lowers onboarding friction.

---

# Base UI, Radix, and Future Changes

The internal implementation choices of shadcn/ui are not a concern for Pilipinas Interface.

Whether shadcn/ui uses:

- Radix UI
- Base UI
- Future primitives

does not change the purpose of Pilipinas Interface.

The dependency is the broader shadcn ecosystem and developer workflow, not a specific underlying primitive library.

---

# What Pilipinas Interface Provides

## Foundations

Reusable foundations for Philippine-focused software.

Examples:

- Themes
- Typography
- Accessibility
- Localization
- Design tokens

---

## Patterns

Contextual implementations inspired by real Philippine scenarios.

Examples:

- Barangay directories
- Public notices
- Election results
- Weather bulletins
- Disaster alerts
- Transportation status
- Government service flows

These are not low-level primitives.

They are documented patterns.

---

## Research

Context, references, studies, and documentation that inform design decisions.

Research supports implementation.

Research should not become the primary product.

---

## Registries

Future installable assets and implementations.

Potential examples:

```txt
@pilipinas/themes
@pilipinas/icons
@pilipinas/typography
@pilipinas/maps
```

Registries should provide tangible value rather than abstract concepts.

---

# Product Philosophy

The project should prioritize:

```txt
Useful
↓
Installable
↓
Demonstrable
↓
Documented
```

Not:

```txt
Explained
↓
Explained More
↓
Explained Again
↓
Eventually Built
```

Documentation supports products.

Products should not exist solely to support documentation.

---

# Documentation Philosophy

The documentation experience should become increasingly action-oriented.

Visitors should quickly discover:

- What can be installed
- What can be used
- What can be learned
- What can be contributed

Before encountering:

- Philosophy
- Vision
- Long-form explanations

The project should communicate through implementation first.

---

# Future Documentation Structure

Recommended high-level navigation:

```txt
Home

Get Started

Foundations

Packages

Patterns

Research

Experiments

Community
```

---

# Get Started

The onboarding experience should resemble modern tooling such as shadcn/ui.

Example flow:

Step 1

Choose your framework.

- Next.js
- TanStack Start
- React Router
- Vite
- Other React Frameworks

Step 2

Choose your component layer.

- shadcn/ui
- Base UI
- Radix UI
- Existing Design System

Step 3

Install Pilipinas Interface.

Example:

pnpm add @pilipinas/themes

Step 4

Start building.

---

# Packages as First-Class Citizens

As the ecosystem grows, packages should become visible and discoverable.

Examples:

```txt
@pilipinas/themes
@pilipinas/icons
@pilipinas/typography
```

Packages are tangible outcomes.

They should receive more emphasis than conceptual pages.

---

# Components vs Registries

Pilipinas Interface should avoid competing with component libraries.

Instead of creating generic primitives:

```tsx
<Card />
<Button />
<Dialog />
```

Those are already solved problems.

Focus on contextual implementations:

```tsx
<BarangayCard />
<DisasterAlert />
<ElectionResult />
<PublicNotice />
<TransportStatus />
```

These provide uniquely Philippine value while remaining compatible with existing ecosystems.

---

# The Long-Term Goal

The objective is not to become:

- The Philippine React framework
- The Philippine component library
- The Philippine Tailwind

The objective is to become:

> The ecosystem layer that helps modern frontend teams build better software for the Philippines.

Everything should reinforce this position.

Themes.

Patterns.

Registries.

Research.

Accessibility.

Localization.

Documentation.

The ecosystem succeeds when builders can integrate Pilipinas Interface into existing workflows with minimal friction and immediately gain value.

---

# Guiding Principle

A builder should never have to choose between:

- React
- Tailwind
- shadcn/ui
- Pilipinas Interface

Instead:

They should naturally use them together.

Pilipinas Interface exists to extend modern frontend tooling with foundations that are useful, practical, and relevant to Philippine digital experiences.
