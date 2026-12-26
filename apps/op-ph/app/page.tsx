"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PressLink } from "@/components/press-link";
import { MC_141_URL } from "@/lib/documents";

type PostKind = "Issuances" | "Procurement" | "Careers";

type Post = {
  kind: PostKind;
  category: string;
  meta: string;
  title: string;
  excerpt: string;
  href: string;
  external: boolean;
};

const POSTS: readonly Post[] = [
  {
    kind: "Issuances",
    category: "Memorandum Circular",
    meta: "No. 141, s. 2026 · Signed 23 November 2026",
    title: "Directing agencies to comply with RA 12009 on common-use procurement",
    excerpt:
      "Agencies are directed to apply the new procurement act to common supplies and to use the government electronic marketplace.",
    href: "/issuances/mc-141",
    external: false,
  },
  {
    kind: "Procurement",
    category: "Notice to Proceed (NTP) and Contract",
    meta: "December 2026 · NTP PR No. 26-04-0836",
    title: "Supply and delivery of 300 laptop computers for the Office of the President",
    excerpt:
      "One lot. Supply and delivery of three hundred laptop computers for the Office of the President (re-bid).",
    href: "https://op-proper.gov.ph/notice-to-proceed-ntp/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Bid Bulletin",
    meta: "December 2026 · BB PR No. 26-11-2662",
    title: "Supply, delivery and installation of office furniture and workstations, Mabini Hall, Phase I-A",
    excerpt: "For various OP offices in Mabini Hall.",
    href: "https://op-proper.gov.ph/bid-bulletin-2/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Results of Bid Evaluation",
    meta: "December 2026 · RBE PR No. 27-10-0010",
    title: "Janitorial service requirements of the Office of the President for CY 2027",
    excerpt: "Early procurement activity for calendar year 2027.",
    href: "https://op-proper.gov.ph/results-of-bid-evaluation/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Award Notice Abstract",
    meta: "December 2026 · AN PR No. 26-09-2090",
    title: "Twelve uninterruptible power supplies and six ink tank printers",
    excerpt:
      "Award notice abstract, purchase order and BAC resolution for award. Six pieces of high-performing ink tank colored printers are included.",
    href: "https://op-proper.gov.ph/award-notice-abstract-purchase-order-and-bac-resolution-for-award/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Request for Quotation / Proposal",
    meta: "December 2026 · RFQ PR No. 26-11-2629",
    title: "Fire detection and alarm system for one office",
    excerpt:
      "Supply, delivery, installation and commissioning of one lot of fire detection and alarm system.",
    href: "https://op-proper.gov.ph/request-for-quotation-rfq/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Invitation to Bid",
    meta: "December 2026 · ITB PR No. 26-11-2693",
    title: "Supply, delivery and installation of office furniture and workstations, Mabini Hall, Phase I-B",
    excerpt: "For various OP offices in Mabini Hall.",
    href: "https://op-proper.gov.ph/invitation-to-bid/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Notice of Award (NOA)",
    meta: "December 2026 · NOA PR No. 26-04-0273",
    title: "Supply and delivery of LED bulbs and other line items",
    excerpt:
      "Eighty-five pieces of LED bulb, E27, T32, 8 watts, warm white, tubular, clear, and forty-seven other line items.",
    href: "https://op-proper.gov.ph/notice-of-awards-noa/",
    external: true,
  },
  {
    kind: "Careers",
    category: "Career Opportunities",
    meta: "Vacancy announcements",
    title: "Vacant positions in the Office of the President",
    excerpt:
      "Vacant position (OP) as of 28 October 2026, MRO. Vacant position (OP) as of 14 October 2026, TSO. PDFs on the official site.",
    href: "https://op-proper.gov.ph/career-opportunities-in-the-office-of-the-president/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Notice of Postponement",
    meta: "September 2026 · NOP PR No. 26-05-0498",
    title: "Supply and delivery of one utility tractor and two other line items",
    excerpt: "One lot. Postponement notice for the September 2026 procurement.",
    href: "https://op-proper.gov.ph/notice-of-postponement/",
    external: true,
  },
  {
    kind: "Procurement",
    category: "Notice of Renewal (NOR)",
    meta: "July 2026 · Contract No. 2025-0027",
    title: "Fleet card services and office space lease",
    excerpt:
      "Renewal of contract for fleet card system for CY 2025 fuel requirements. Contract No. 2024-0118 covers the lease for office space.",
    href: "https://op-proper.gov.ph/notice-of-renewal-nor/",
    external: true,
  },
];

const FILTERS = ["All", "Issuances", "Procurement", "Careers"] as const;
type Filter = (typeof FILTERS)[number];

function PostRow({ post }: { post: Post }) {
  const content = (
    <>
      <div className="flex w-full shrink-0 flex-col gap-1 sm:w-44">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.06em] text-[var(--op-oxide)]"
        >
          {post.category.toUpperCase()}
        </p>
        <p data-op-mono className="flex flex-col gap-0.5 text-[10px] text-[var(--op-graphite)]">
          {post.meta.split(" · ").map((part) => (
            <span key={part} className="whitespace-nowrap">
              {part}
            </span>
          ))}
        </p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 data-op-display className="text-[22px] leading-snug">
          {post.title}
        </h3>
        <p className="max-w-[620px] truncate font-serif text-[15px] leading-6 text-[var(--op-graphite)]">
          {post.excerpt}
        </p>
      </div>
      <span
        aria-hidden
        className="hidden shrink-0 self-center text-[var(--op-graphite)] transition-transform duration-200 group-hover:translate-x-0.5 sm:block"
      >
        →
      </span>
    </>
  );
  const className =
    "group flex flex-col gap-3 px-5 py-5 outline-none transition-colors duration-150 hover:bg-[var(--op-archive)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-start sm:gap-8 sm:px-6";
  return post.external ? (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${post.title} (opens on op-proper.gov.ph)`}
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href={post.href} className={className}>
      {content}
    </Link>
  );
}

export default function FrontDoorPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const posts = useMemo(
    () => (filter === "All" ? POSTS : POSTS.filter((post) => post.kind === filter)),
    [filter],
  );

  return (
    <main>
      <section
        className="flex h-[70dvh] min-h-[340px] flex-col overflow-hidden px-6 pb-10 pt-6 text-[var(--op-paper)] sm:px-10 lg:px-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(21,21,21,0.58), rgba(21,21,21,0.30) 38%, rgba(21,21,21,0.68)), url('/systems/home-hero-flag.png')",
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
            REPUBLIC OF THE PHILIPPINES
          </p>
        </div>

        <div className="mx-auto my-auto flex w-full max-w-[860px] flex-col items-center gap-5 self-center text-center">
          <h1 data-op-display className="op-display-hero">
            Office of the <em>President.</em>
          </h1>
          <p className="mx-auto max-w-[560px] font-serif text-[18px] leading-[1.5] text-[#E8E8E2]">
            The Office of the President supports the President through
            management, research, legislative assistance, special projects
            and administration.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PressLink
              href="/institution"
              className="flex items-center gap-2 rounded-full bg-[var(--op-paper)] px-5 py-2.5 text-[13px] font-medium text-[var(--op-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              The office <span aria-hidden>→</span>
            </PressLink>
            <PressLink
              href="/issuances"
              className="flex items-center gap-2 rounded-full border border-[rgba(250,250,248,0.35)] px-5 py-2.5 text-[13px] text-[var(--op-paper)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              Issuances
            </PressLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="posts-heading" className="px-6 pb-16 pt-10 sm:px-10 lg:px-20">
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="posts-heading" data-op-display className="text-3xl leading-tight">
              Posts
            </h2>
            <div role="group" aria-label="Filter posts" className="flex flex-wrap gap-2">
              {FILTERS.map((item) => (
                <Button
                  key={item}
                  type="button"
                  size="compact"
                  variant="outline"
                  aria-pressed={filter === item}
                  active={filter === item}
                  onClick={() => setFilter(item)}
                  className="rounded-full"
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          <p aria-live="polite" className="sr-only">
            {posts.length} {posts.length === 1 ? "post" : "posts"} shown
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)]">
            {posts.map((post) => (
              <div
                key={`${post.category}-${post.meta}`}
                className="border-b border-[var(--op-line)] last:border-b-0"
              >
                <PostRow post={post} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
            <a
              href="https://op-proper.gov.ph/page/2/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              ← Older posts
            </a>
            <p className="font-serif text-base text-[var(--op-graphite)]">
              Notices open on op-proper.gov.ph. Issuances open here, with the
              signed copy on the{" "}
              <a
                href={MC_141_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                Official Gazette
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
