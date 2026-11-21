import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = { title: "Documentation" };

const FOUNDATION = [
  { href: "/docs/foundations/get-started", label: "Get Started", note: "Register the registry and install your first component." },
  { href: "/docs/foundations/colors", label: "Colors", note: "Surface ladder, semantic ink, status and accent tokens." },
  { href: "/docs/foundations/typography", label: "Typography", note: "Four families, one ladder, Filipino-aware measure." },
  { href: "/docs/foundations/icons", label: "Icons", note: "Role-based slot map with a searchable gallery." },
  { href: "/docs/foundations/layout", label: "Layout & Spacing", note: "Spacing base, size ladder, boundaries and density." },
  { href: "/docs/foundations/states", label: "States & Feedback", note: "Loading, empty, error, success, offline and recovery." },
  { href: "/docs/foundations/motion", label: "Motion & Transitions", note: "Spring tiers, restraint and reduced motion." },
  { href: "/docs/foundations/expressions", label: "Expressions", note: "Theme studies, cultural palettes and sector overlays." },
];

const EXPLORE = [
  { href: "/docs/components", label: "Components", note: "Twenty-two reusable building blocks with live specimens." },
  { href: "/systems", label: "Systems", note: "Six proposed sector directions, expressed from the base." },
  { href: "/patterns", label: "Patterns", note: "Contextual solutions grounded in research." },
  { href: "/implementation", label: "Implementation", note: "Real work built from the registry." },
  { href: "/research", label: "Research", note: "The evidence behind the decisions." },
  { href: "/docs/registry", label: "Registry", note: "Install contract and generated items." },
];

const tileClass =
  "group flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";

function Tile({ href, label, note }: { href: string; label: string; note: string }) {
  return (
    <Link href={href} className={tileClass}>
      <span className="flex items-start justify-between gap-3">
        <span className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">{label}</span>
        <span aria-hidden className="font-mono text-[11px] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1">&rarr;</span>
      </span>
      <span className="mt-2 block text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{note}</span>
    </Link>
  );
}

export default function DocsIndexPage() {
  return (
    <DocsArticle
      title="Pilipinas Interface"
      lede="Foundations, components and shared guidance for builders working in a Philippine context. Source installs with the shadcn CLI and stays yours."
    >
      <h2>Foundation</h2>
      <div className="not-typeset my-4 grid gap-2.5 sm:grid-cols-2">
        {FOUNDATION.map((item) => <Tile key={item.href} {...item} />)}
      </div>

      <h2>Explore</h2>
      <div className="not-typeset my-4 grid gap-2.5 sm:grid-cols-2">
        {EXPLORE.map((item) => <Tile key={item.href} {...item} />)}
      </div>

      <h2>Why these docs are public</h2>
      <p>
        PH-INT is built against the source it ships. Every token, component and rule here is meant to
        be copied, read and changed by the people using it.
      </p>
    </DocsArticle>
  );
}
