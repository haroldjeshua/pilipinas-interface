import Link from "next/link";
import { PressLink } from "@/components/press-link";
import {
  CHARTER_URL,
  DIRECTORY_URL,
  HISTORY_URL,
  MC_LIST_URL,
  MANDATE_URL,
  OP_HOME,
} from "@/lib/documents";

const STEPS = [
  {
    n: "01",
    lead: "The office.",
    rest: "What it does and how it is organized.",
    body: "The Office supports the President through management, research, legislative, project and administrative functions.",
    links: ["History", "Mandate", "Vision", "Organization", "Directory", "Charter"],
  },
  {
    n: "02",
    lead: "Announcements.",
    rest: "What the Office has said, with dates and sources.",
  },
  {
    n: "03",
    lead: "Issuances.",
    rest: "The documents themselves, with provenance.",
  },
] as const;

const RECORDS = [
  {
    kind: "MEMORANDUM CIRCULAR",
    meta: "Signed 23 Nov 2026",
    title: "Memorandum Circular No. 141, s. 2026",
    body: "Directing agencies to comply with RA 12009 on common-use procurement. A summary, not official text.",
    action: "Read the summary",
    href: "/issuances/mc-141",
    external: false,
    mark: "MC · 2026",
  },
  {
    kind: "INSTITUTIONAL INFORMATION",
    meta: "About 1 minute read",
    title: "Mandate and functions, in plain order",
    body: "What the Office does, set out in plain order. An illustration, not official text.",
    action: "Read the article",
    href: "/announcements/mandate-and-functions",
    external: false,
    mark: "MANDATE",
  },
  {
    kind: "PROCUREMENT NOTICE",
    meta: "December 2026 crawl",
    title: "Bid bulletin, common-use supplies",
    body: "The latest notice categories on op-proper.gov.ph. The official notice holds the deadlines.",
    action: "Open the source",
    href: "https://op-proper.gov.ph/bid-bulletin-2/",
    external: true,
    mark: "BID",
  },
] as const;

function Artifact({
  className,
  mark,
  rotate = 0,
}: {
  className: string;
  mark: string;
  rotate?: number;
}) {
  return (
    <div
      aria-hidden
      className={`absolute hidden w-[150px] flex-col gap-2 border border-[var(--op-line)] bg-[var(--op-paper)] p-4 shadow-[0_14px_30px_rgba(21,21,21,0.07)] md:flex ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span className="h-[3px] w-7 bg-[var(--op-oxide)]" />
      <span data-op-mono className="text-[8px] tracking-[0.08em]">
        {mark}
      </span>
      <span className="h-[3px] w-4/5 bg-[#D9D9D0]" />
      <span className="h-[3px] w-3/5 bg-[#D9D9D0]" />
      <span className="h-[3px] w-2/3 bg-[#D9D9D0]" />
    </div>
  );
}

function PaperSheet({ mark }: { mark: string }) {
  return (
    <div className="flex h-20 w-16 flex-col gap-1.5 border border-[var(--op-line)] bg-[var(--op-paper)] p-2">
      <span className="h-0.5 w-5 bg-[var(--op-oxide)]" />
      <span data-op-mono className="text-[6px] tracking-[0.06em]">
        {mark}
      </span>
      <span className="h-0.5 w-4/5 bg-[#D9D9D0]" />
      <span className="h-0.5 w-3/5 bg-[#D9D9D0]" />
      <span className="h-0.5 w-2/3 bg-[#D9D9D0]" />
    </div>
  );
}

export default function FrontDoorPage() {
  return (
    <main>
      <section
        className="flex min-h-[620px] flex-col justify-between gap-16 overflow-hidden px-6 pb-14 pt-7 text-[var(--op-paper)] sm:px-10 lg:min-h-[700px] lg:px-20 lg:pb-16"
        style={{
          backgroundImage:
            "linear-gradient(rgba(21,21,21,0.58), rgba(21,21,21,0.30) 38%, rgba(21,21,21,0.68)), url('/systems/op-ph-malacanang.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p
            data-op-mono
            className="bg-[rgba(21,21,21,0.55)] px-2 py-1 text-[10px] tracking-[0.1em]"
          >
            MALACAÑANG · MANILA
          </p>
          <p
            data-op-mono
            className="bg-[rgba(21,21,21,0.55)] px-2 py-1 text-[10px] tracking-[0.1em]"
          >
            INDEPENDENT STUDY
          </p>
        </div>

        <div className="flex max-w-[860px] flex-col gap-6">
          <div className="flex items-center gap-3">
            <span aria-hidden className="h-px w-6 bg-[var(--op-oxide)]" />
            <p data-op-mono className="text-[10px] tracking-[0.12em] text-[#D8D2C4]">
              THE PUBLIC RECORD, IN PLAIN ORDER
            </p>
          </div>
          <h1 data-op-display className="op-display-hero">
            <em>Read</em> the Office of the President.
          </h1>
          <p className="max-w-[560px] font-serif text-[19px] leading-[1.5] text-[#E8E8E2] sm:text-[21px]">
            An independent guide to the institution, its announcements, and the
            documents behind them.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PressLink
              href="/institution"
              className="flex items-center gap-2 rounded-full bg-[var(--op-paper)] px-5 py-2.5 text-[13px] font-medium text-[var(--op-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              Start with the office <span aria-hidden>→</span>
            </PressLink>
            <PressLink
              href="/issuances"
              className="flex items-center gap-2 rounded-full border border-[rgba(250,250,248,0.35)] px-5 py-2.5 text-[13px] text-[var(--op-paper)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              Browse issuances
            </PressLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--op-archive)] px-6 py-20 sm:px-10 lg:py-28">
        <div className="relative mx-auto flex min-h-[340px] max-w-[1100px] flex-col items-center justify-center gap-4 text-center">
          <Artifact className="left-2 top-0 h-44" mark="MC · 2026" rotate={-7} />
          <Artifact className="right-6 top-2 h-48 w-40" mark="NOTICE" rotate={6} />
          <Artifact className="left-0 top-1/2 h-40 w-36" mark="AO · 2024" rotate={4} />
          <Artifact className="right-0 top-1/2 h-44" mark="EO · 2025" rotate={-5} />
          <Artifact className="bottom-0 left-[6%] h-40 w-32" mark="PDF" rotate={8} />
          <Artifact className="bottom-2 right-[6%] h-44 w-36" mark="REFERENCE" rotate={-8} />

          <h2 data-op-display className="op-display-section relative max-w-2xl">
            Every record <em>keeps its source.</em>
          </h2>
          <p data-op-reading className="relative text-center text-[var(--op-graphite)]">
            Type, number, date, office and source stay together.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--op-line)] pb-5">
            <h2 data-op-display className="op-display-section">
              What this site does.
            </h2>
          </div>

          <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:gap-16">
            <div className="hidden shrink-0 flex-col gap-3 border-l border-[var(--op-line)] pl-4 lg:flex lg:w-56">
              <p data-op-mono className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]">
                INDEX
              </p>
              <p className="text-[13px]">01 The office</p>
              <p className="text-[13px] text-[var(--op-graphite)]">02 Announcements</p>
              <p className="text-[13px] text-[var(--op-graphite)]">03 Issuances</p>
            </div>

            <div className="flex max-w-[820px] flex-col gap-12">
              {STEPS.map((step) => (
                <div
                  key={step.n}
                  className="flex flex-col gap-4 border-t border-[var(--op-line)] pt-5"
                >
                  <p
                    data-op-mono
                    className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
                  >
                    STEP {step.n}
                  </p>
                  <p className="text-[clamp(22px,2.4vw,28px)] leading-[1.25] tracking-[-0.02em]">
                    <span>{step.lead}</span>{" "}
                    <span className="text-[var(--op-graphite)]">{step.rest}</span>
                  </p>

                  {step.n === "01" && (
                    <>
                      <p data-op-reading className="text-[var(--op-graphite)]">
                        {step.body}
                      </p>
                      <div className="flex flex-wrap gap-2.5" data-op-mono>
                        {step.links.map((label) => (
                          <span
                            key={label}
                            className="text-[10px] underline underline-offset-[3px]"
                          >
                            {label}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  {step.n === "02" && (
                    <div className="flex max-w-[620px] flex-col">
                      <div className="flex items-baseline justify-between gap-6 border-t border-[var(--op-line)] py-3">
                        <p className="font-serif text-lg">Memorandum Circular No. 141, s. 2026</p>
                        <p data-op-mono className="shrink-0 text-[9px] text-[var(--op-graphite)]">
                          SIGNED 23 NOV 2026
                        </p>
                      </div>
                      <div className="flex items-baseline justify-between gap-6 border-y border-[var(--op-line)] py-3">
                        <p className="font-serif text-lg">Mandate and functions, in plain order</p>
                        <p data-op-mono className="shrink-0 text-[9px] text-[var(--op-graphite)]">
                          INSTITUTIONAL
                        </p>
                      </div>
                    </div>
                  )}

                  {step.n === "03" && (
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-stretch">
                      <div className="flex w-full max-w-80 flex-col gap-2 border border-[var(--op-line)] bg-[var(--op-paper)] p-5">
                        <span className="h-[3px] w-7 bg-[var(--op-oxide)]" />
                        <p data-op-mono className="text-[8px] tracking-[0.08em]">
                          MC · 2026
                        </p>
                        <p data-op-display className="text-[22px] leading-tight">
                          Memorandum Circular
                        </p>
                        <p data-op-mono className="text-[9px] text-[var(--op-graphite)]">
                          No. 141, s. 2026
                        </p>
                        <p data-op-mono className="text-[9px] text-[var(--op-graphite)]">
                          Signed 23 November 2026
                        </p>
                        <p data-op-mono className="text-[9px] text-[var(--op-graphite)]">
                          Office of the President
                        </p>
                        <span className="mt-3 h-px w-full bg-[var(--op-line)]" />
                        <p data-op-mono className="text-[8px] tracking-[0.08em] text-[var(--op-oxide)]">
                          PDF · OFFICIAL GAZETTE
                        </p>
                      </div>
                      <div className="flex flex-1 flex-col justify-center gap-2">
                        <p data-op-display className="text-3xl leading-tight">
                          A document is more than its PDF.
                        </p>
                        <p className="max-w-sm font-serif text-base text-[var(--op-graphite)]">
                          The metadata stays beside the file, not in a separate system.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-10 lg:px-20">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--op-ink)] pb-3">
            <h2 data-op-display className="text-4xl">
              Recent <em>records.</em>
            </h2>
            <p data-op-mono className="text-[10px] tracking-[0.08em] text-[var(--op-graphite)]">
              Three sample entries
            </p>
          </div>

          {RECORDS.map((record) => (
            <article
              key={record.title}
              className="flex flex-col gap-6 border-b border-[var(--op-line)] py-7 sm:flex-row sm:items-start sm:gap-10"
            >
              <div className="flex w-full shrink-0 flex-col gap-1 sm:w-44">
                <p data-op-mono className="text-[10px] tracking-[0.06em] text-[var(--op-oxide)]">
                  {record.kind}
                </p>
                <p data-op-mono className="text-[10px] text-[var(--op-graphite)]">
                  {record.meta}
                </p>
              </div>
              <div className="flex max-w-[560px] flex-1 flex-col gap-2">
                <h3 data-op-display className="text-2xl leading-tight">
                  {record.title}
                </h3>
                <p className="font-serif text-[15px] leading-6 text-[var(--op-graphite)]">
                  {record.body}
                </p>
                {record.external ? (
                  <a
                    href={record.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-op-mono
                    className="w-fit text-[10px] underline underline-offset-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    {record.action} →
                  </a>
                ) : (
                  <Link
                    href={record.href}
                    data-op-mono
                    className="w-fit text-[10px] underline underline-offset-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    {record.action} →
                  </Link>
                )}
              </div>
              <div
                className="hidden h-24 w-36 shrink-0 items-center justify-center border border-[var(--op-line)] bg-[var(--op-archive)] sm:flex"
                style={{ marginLeft: "auto" }}
              >
                <PaperSheet mark={record.mark} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-5 border-t border-[var(--op-line)] px-6 py-20 text-center">
        <h2 data-op-display className="op-display-section">
          Browse the registers.
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <PressLink
            href="/issuances"
            className="flex items-center gap-2 rounded-full bg-[var(--op-ink)] px-5 py-2.5 text-[13px] font-medium text-[var(--op-paper)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            Open the register <span aria-hidden>→</span>
          </PressLink>
          <PressLink
            href="/procurement"
            className="flex items-center gap-2 rounded-full border border-[var(--op-line-strong)] px-5 py-2.5 text-[13px] text-[var(--op-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            Browse procurement
          </PressLink>
        </div>
      </section>

      <p className="sr-only">
        Independent design exploration. Not affiliated with the Office of the President.
        Institutional sources: OP Proper, Official Gazette, FOI portal. Links: {OP_HOME}{" "}
        {MANDATE_URL} {HISTORY_URL} {DIRECTORY_URL} {CHARTER_URL} {MC_LIST_URL}
      </p>
    </main>
  );
}
