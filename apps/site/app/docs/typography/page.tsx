import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Typography",
};

export default function TypographyPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Typography"
      lede="Four faces on one ladder. Body reads Inter; display is Geist Serif; prose is Newsreader; code and keycaps are Geist Mono. Weight rides the opsz axis, not font files."
    >
      <h2>Font families</h2>
      <div className="not-typeset my-4 flex flex-col gap-6">
        {[
          {
            family: "Inter Variable",
            css: "var(--font-inter)",
            rows: [
              { label: "font-normal", weight: 400 },
              { label: "font-medium", weight: 500 },
              { label: "font-semimedium", weight: 550 },
              { label: "font-semibold", weight: 600 },
            ],
          },
          {
            family: "Geist Serif",
            css: "var(--font-geist-serif)",
            rows: [
              { label: "font-semimedium", weight: 550 },
              { label: "font-semibold", weight: 700 },
            ],
          },
          {
            family: "Geist Mono Variable",
            css: "var(--font-geist-mono)",
            rows: [
              { label: "font-normal", weight: 400, mono: true },
              { label: "font-medium", weight: 500, mono: true },
              { label: "font-semibold", weight: 600, mono: true },
            ],
          },
          {
            family: "Newsreader",
            css: "var(--font-newsreader)",
            rows: [
              { label: "font-normal", weight: 400 },
              { label: "font-medium", weight: 500 },
            ],
          },
        ].map((group) => (
          <section key={group.family}>
            <h3 className="text-[13px] font-medium text-neutral-900 dark:text-neutral-100">{group.family}</h3>
            <ul className="mt-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[var(--surface-2)]">
              {group.rows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-neutral-200 py-3 pl-5 pr-4 last:border-b-0 dark:border-neutral-800"
                >
                  <span
                    className="text-[17px] leading-6 text-neutral-900 dark:text-neutral-50"
                    style={{ fontFamily: group.css, fontWeight: row.weight }}
                  >
                    The quick brown fox jumps over the lazy dog
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                    {row.label}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <h2>Type scale</h2>
      <p className="max-w-lg text-[13px] text-neutral-600 dark:text-neutral-400">
        Default step to Compact. Compact is what dense panels and toolbars wear; roles down-shift one rung on the ladder when the app asks for breathing room.
      </p>
      <div className="not-typeset my-4 scroll-fade-x overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-left text-[12px]">
          <thead>
            <tr className="text-neutral-500">
              <th className="px-3 py-2 font-medium">Role</th>
              <th className="px-3 py-2 font-medium">Token</th>
              <th className="px-3 py-2 font-medium tabular-nums">Size / leading</th>
            </tr>
          </thead>
          <tbody className="align-top">
            {[
              ["Display", "--fs-display / --lh-display", "28px / 34px"],
              ["Title", "--fs-title / --lh-title", "16px / 22px"],
              ["Subtitle", "--fs-subtitle / --lh-subtitle", "14px / 20px"],
              ["Body", "--fs-body / --lh-body", "13px / 20px"],
              ["Caption", "--fs-caption / --lh-caption", "12px / 16px"],
              ["Micro", "--fs-micro / --lh-micro", "11px / 14px"],
            ].map(([role, token, size]) => (
              <tr key={role} className="border-t border-neutral-200 dark:border-neutral-800">
                <td className="px-3 py-2 font-medium text-neutral-900 dark:text-neutral-100">{role}</td>
                <td className="px-3 py-2 font-mono text-[10px] text-neutral-500">{token}</td>
                <td className="px-3 py-2 tabular-nums text-neutral-700 dark:text-neutral-300">{size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Headings</h2>
      <div className="not-typeset my-5 flex flex-col gap-3">
        <h1 className="!m-0" style={{ fontFamily: "var(--font-geist-serif)", fontWeight: 700, fontSize: "28px", lineHeight: "34px" }}>
          Heading 1 made of big pixels
        </h1>
        <p className="text-[10px] uppercase tracking-[0.08em] text-neutral-400">h1 · Geist Serif · wght 700 · 28px / 34px · opsz 25</p>
        <h2 className="!m-0" style={{ fontVariationSettings: "'wght' 550, 'opsz' 18", fontSize: "16px", lineHeight: 1.375 }}>
          Heading 2 — a title at default weight
        </h2>
        <p className="text-[10px] uppercase tracking-[0.08em] text-neutral-400">h2 · Inter · wght 550 · 16px / 22px</p>
        <h3 className="!m-0" style={{ fontVariationSettings: "'wght' 550, 'opsz' 18", fontSize: "14px", lineHeight: "20px" }}>
          Heading 3 — a subtitle for sections
        </h3>
        <p className="text-[10px] uppercase tracking-[0.08em] text-neutral-400">h3 · Inter · wght 550 · 14px / 20px</p>
      </div>

      <h2>Text</h2>
      <p className="max-w-lg text-[13px] text-neutral-600 dark:text-neutral-400">
        Body copy defaults to <code>--muted-foreground</code> like the prose on this page. Headings and links carry <code>--foreground</code>. Bold and strong lift to semimedium rather than leaning on color.
      </p>
      <div className="not-typeset my-4 flex max-w-lg flex-col gap-3 text-[13px] text-neutral-700 dark:text-neutral-200">
        <p className="m-0">Regular body — the page reading voice. Long-form paragraphs read best around 65 to 70 characters per line.</p>
        <p className="m-0" style={{ fontVariationSettings: "'wght' 500" }}>Medium body — labels, controls and the working state you actually click, hover, tap.</p>
        <p className="m-0" style={{ fontVariationSettings: "'wght' 550" }}>Semibold body — buttons, standalone labels, selected rows, things you should not miss.</p>
      </div>
      <p className="max-w-lg text-[13px] text-neutral-500"><strong>Weight is not emphasis</strong>. Add color to this one or trust the size step.</p>

      <h2>Caption, code and labels</h2>
      <ul className="flex flex-col gap-3 [&>li]:list-none [&>li]:border-t [&>li]:border-neutral-200 [&>li]:pt-3 dark:[&>li]:border-neutral-800">
        <li>
          <p className="m-0 text-[12px] leading-4 text-neutral-500">Caption — 12px / 16px, muted foreground. Metadata, timestamps, helper text, and fingers crossed this keeps the reader oriented.</p>
          <p className="m-0 mt-1 text-[10px] uppercase tracking-[0.08em] text-neutral-400">--fs-caption / --lh-caption</p>
        </li>
        <li>
          <p className="m-0 font-mono text-[12px] leading-4 text-neutral-700 dark:text-neutral-300"><code>code · tokens --fs-micro</code></p>
          <p className="m-0 mt-1 text-[10px] uppercase tracking-[0.08em] text-neutral-400">--font-geist-mono / --fs-micro</p>
        </li>
        <li>
          <p className="m-0 text-[11px] leading-4 text-neutral-500" style={{ fontVariationSettings: "'wght' 500" }}>Labels in forms wear Inter at 500: compact enough to read beside a control, loose enough to parse under a keyboard.</p>
          <p className="m-0 mt-1 text-[10px] uppercase tracking-[0.08em] text-neutral-400">--fs-caption / --lh-caption · Inter 500</p>
        </li>
      </ul>

      <h2>Source of truth</h2>
      <p className="max-w-lg text-[13px] text-neutral-500">
        Fluid Functionalism is the upstream typography this page inherits; our layout lines up with
        its reference specs at{" "}
        <a href="https://www.fluidfunctionalism.com/docs/typography" rel="noreferrer" target="_blank">
          fluidfunctionalism.com
        </a>
        . The full default ladder, verbatim, for anyone diffing upstream:
      </p>
      <div className="not-typeset my-4 scroll-fade-x overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-left text-[12px]">
          <thead>
            <tr className="text-neutral-500">
              <th className="px-3 py-2 font-medium">Step</th>
              <th className="px-3 py-2 font-medium">Role</th>
              <th className="px-3 py-2 font-medium">Compact</th>
              <th className="px-3 py-2 font-medium tabular-nums">px</th>
              <th className="px-3 py-2 font-medium tabular-nums">leading</th>
            </tr>
          </thead>
          <tbody className="align-top">
            {[
              ["display", "--fs-display / --lh-display", "--fs-display-compact / --lh-display-compact", 28, 34],
              ["title", "--fs-title / --lh-title", "--fs-title-compact / --lh-title-compact", 16, 22],
              ["subtitle", "--fs-subtitle / --lh-subtitle", "--fs-subtitle-compact / --lh-subtitle-compact", 14, 20],
              ["body", "--fs-body / --lh-body", "--fs-body-compact / --lh-body-compact", 13, 20],
              ["caption", "--fs-caption / --lh-caption", "--fs-caption-compact / --lh-caption-compact", 12, 16],
              ["micro", "--fs-micro / --lh-micro", "--fs-micro-compact / --lh-micro-compact", 11, 14],
            ].map(([step, token, compact, size, leading]) => (
              <tr key={step as string} className="border-t border-neutral-200 dark:border-neutral-800">
                <td className="px-3 py-2 font-mono">{step}</td>
                <td className="px-3 py-2 font-mono text-[10px] text-neutral-500">{token}</td>
                <td className="px-3 py-2 font-mono text-[10px] text-neutral-500">{compact}</td>
                <td className="px-3 py-2 tabular-nums">{size as number}</td>
                <td className="px-3 py-2 tabular-nums">{leading as number}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="max-w-lg text-[13px] text-neutral-500">
        Paragraph descriptions in the upstream spec are wrapped by this project in the prose
        container <code>.typeset</code>; the tokens above are the same values this site ships and
        the registry&apos;s installs register in your <code>globals.css</code>.
      </p>
    </DocsArticle>
  );
}
