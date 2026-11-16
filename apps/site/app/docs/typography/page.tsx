import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Typography",
};

const roles = [
  { role: "display", name: "Geist Serif", cut: "weight opsz — 500, 700", use: "Headlines, hero emphasis" },
  { role: "serif", name: "Newsreader", cut: "opsz 6..72", use: "Prose, editorial body" },
  { role: "sans", name: "Inter 4.1", cut: "variable opsz", use: "Interface voice, UI text" },
  { role: "mono", name: "Geist Mono", cut: "variable wght 100..900", use: "Code, tick, shortcuts" },
];

export default function TypographyPage() {
  return (
    <DocsArticle kicker="Foundation" title="Typography" lede="Four voices, one rule: never two serifs competing, never Inter doing a display's job.">
      <h2>Roles</h2>
      <div className="not-prose my-4 grid gap-2 max-w-lg">
        {roles.map((r) => (
          <div key={r.role} className="flex items-baseline justify-between gap-4 rounded-md border border-neutral-200 px-3 py-3 dark:border-neutral-800">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-500">{r.role}</p>
              <p className="mt-0.5 text-lg">{r.name}</p>
            </div>
            <div className="text-right">
              <p className="text-[12px] text-neutral-600 dark:text-neutral-400">{r.use}</p>
              <p className="font-mono text-[10px] text-neutral-500">{r.cut}</p>
            </div>
          </div>
        ))}
      </div>

      <h2>Scale</h2>
      <p>
        Six roles on one ladder — display, title, subtitle, body, caption, micro — with a paired
        compact step for dense surfaces. Weight shifts using Inter Variable font&apos;s opsz axis are
        laid out in the type-scale tokens (<code>--fs-display</code>, <code>--lh-body</code>, etc.).
      </p>
      <div className="not-prose my-4 flex flex-col gap-1 rounded-md border border-neutral-200 p-4 dark:border-neutral-800">
        <p className="text-4xl font-medium tracking-tight">Inter Aa 12 15 21 31 45</p>
        <p className="text-xl">Newsreader reads like paper, not a screen.</p>
        <p className="font-mono text-sm">Geist Mono: ⌘K to jump</p>
      </div>
    </DocsArticle>
  );
}
