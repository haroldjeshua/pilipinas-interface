import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/*
 * Front door v0 — per docs/systems/op-ph/DESIGN.md: one short reading
 * line, then the numbered index (The office / Announcements / Issuances).
 * No carousel, no hero image. Every link reaches the real source.
 */
const INDEX = [
  {
    n: "01",
    title: "The office",
    body: "What the Office of the President does, and how it is organized.",
    href: "/institution",
    action: "Meet the office",
  },
  {
    n: "02",
    title: "Announcements",
    body: "Current communication from the office, kept with its source.",
    href: "/announcements",
    action: "Read announcements",
  },
  {
    n: "03",
    title: "Issuances",
    body: "Memorandum circulars and official documents, provenance attached.",
    href: "/issuances",
    action: "Browse the register",
  },
] as const;

export default function FrontDoorPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-6 py-14 sm:px-10">
      <p data-op-mono className="text-[11px] uppercase tracking-[0.14em] text-[#6b6b6b]">
        Office of the President · Independent exploration
      </p>
      <h1 data-op-display className="mt-4 text-6xl leading-none">
        OP <em>PH</em>
      </h1>
      <p data-op-reading className="mt-6">
        Find the office, the announcement and the original paper behind it — arranged as one
        reading path, with provenance kept on every document.
      </p>
      <p className="mt-6 flex items-center gap-3">
        <Badge size="compact" color="amber" variant="dot">
          In progress
        </Badge>
        <span data-op-mono className="text-[11px] text-[#6b6b6b]">
          Five scenes, no live data
        </span>
      </p>

      <nav aria-label="Explore the office" className="mt-14">
        <ol className="m-0 flex list-none flex-col p-0">
          {INDEX.map((item) => (
            <li
              key={item.n}
              className="flex items-baseline gap-5 border-t border-[#e2e2de] py-6 last:border-b"
            >
              <span data-op-mono className="text-[11px] text-[#8c2f2f]">
                {item.n}
              </span>
              <div className="flex flex-1 flex-col gap-1">
                <h2 className="m-0 text-lg font-medium">{item.title}</h2>
                <p className="m-0 max-w-[52ch] text-sm leading-6 text-[#6b6b6b]">{item.body}</p>
              </div>
              <Button variant="outline" size="compact" asChild>
                <Link href={item.href}>
                  {item.action}
                </Link>
              </Button>
            </li>
          ))}
        </ol>
      </nav>

    </main>
  );
}
