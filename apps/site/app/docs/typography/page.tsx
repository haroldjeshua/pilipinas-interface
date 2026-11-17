import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Typography",
};

const roles = [
  { role: "display", token: "--fs-display / --lh-display", size: 28, lh: 34, sample: "Display" },
  { role: "display (compact)", token: "--fs-display-compact / --lh-display-compact", size: 24, lh: 30, sample: "Display" },
  { role: "title", token: "--fs-title / --lh-title", size: 16, lh: 22, sample: "Title" },
  { role: "title (compact)", token: "--fs-title-compact / --lh-title-compact", size: 15, lh: 20, sample: "Title" },
  { role: "subtitle", token: "--fs-subtitle / --lh-subtitle", size: 14, lh: 20, sample: "Subtitle" },
  { role: "body", token: "--fs-body / --lh-body", size: 13, lh: 20, sample: "Body" },
  { role: "body (compact)", token: "--fs-body-compact / --lh-body-compact", size: 12, lh: 18, sample: "Body" },
  { role: "caption", token: "--fs-caption / --lh-caption", size: 12, lh: 16, sample: "Caption" },
  { role: "caption (compact)", token: "--fs-caption-compact / --lh-caption-compact", size: 11, lh: 14, sample: "Caption" },
  { role: "micro", token: "--fs-micro / --lh-micro", size: 11, lh: 14, sample: "Micro" },
  { role: "micro (compact)", token: "--fs-micro-compact / --lh-micro-compact", size: 10, lh: 12, sample: "Micro" },
];

const families = [
  { name: "Geist Serif", role: "display", use: "Headlines, hero emphasis", css: "--font-geist-serif" },
  { name: "Newsreader", role: "serif text", use: "Long-form prose", css: "--font-newsreader" },
  { name: "Inter 4.1", role: "sans (body)", use: "Interface voice, UI text", css: "--font-inter" },
  { name: "Geist Mono", role: "mono", use: "Code, shortcuts, tokens", css: "--font-geist-mono" },
];

export default function TypographyPage() {
  return (
    <DocsArticle kicker="Foundation" title="Typography" lede="Four voices on one ladder. Weight shifts ride the variable opsz axis; emphasis never costs layout.">
      <h2>Families</h2>
      <div className="not-typeset my-4 grid gap-2 sm:grid-cols-2">
        {families.map((f) => (
          <figure
            key={f.role}
            className="flex flex-col gap-1 rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
          >
            <p className="text-[15px]" style={{ fontFamily: `var(${f.css})` }}>
              {f.name}
            </p>
            <p className="text-[12px] text-neutral-500">{f.use}</p>
            <p className="font-mono text-[10px] text-neutral-400">{f.role}</p>
          </figure>
        ))}
      </div>

      <h2>Type scale</h2>
      <div className="not-typeset my-4 scroll-fade-x overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-left text-[12px]">
          <thead>
            <tr className="text-neutral-500">
              <th className="px-3 py-2 font-medium">Role</th>
              <th className="px-3 py-2 font-medium">Token pair</th>
              <th className="px-3 py-2 font-medium tabular-nums">px</th>
              <th className="px-3 py-2 font-medium tabular-nums">leading</th>
            </tr>
          </thead>
          <tbody className="align-top">
            {roles.map((r) => (
              <tr key={r.role} className="border-t border-neutral-200 dark:border-neutral-800">
                <td className="px-3 py-2 capitalize">{r.role}</td>
                <td className="px-3 py-2 font-mono text-[11px] text-neutral-500">{r.token}</td>
                <td className="px-3 py-2 tabular-nums">{r.size}</td>
                <td className="px-3 py-2 tabular-nums">{r.lh}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[13px] text-neutral-500">
        The scale is a strict ladder: display 28/24 · title 16/15 · subtitle 14/13 · body 13/12 · caption 12/11 · micro 11/10, paired default→compact.
      </p>
    </DocsArticle>
  );
}
