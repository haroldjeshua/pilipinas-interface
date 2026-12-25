"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/springs";
import { useIcons } from "@/lib/icon-context";
import {
  CHARTER_URL,
  CHART_URL,
  CONTACT_URL,
  DIRECTORY_URL,
  FOI_URL,
  GAZETTE_URL,
  HISTORY_URL,
  MC_LIST_URL,
  ORGANIZATION_URL,
  PRIVACY_URL,
  VISION_URL,
} from "@/lib/documents";

type MenuLink = {
  label: string;
  href: string;
  external?: boolean;
  note?: string;
};

type MenuColumn = {
  heading: string;
  links: readonly MenuLink[];
};

export type MegaMenuItem = {
  label: string;
  href: string;
  intro: string;
  columns: readonly MenuColumn[];
};

const GAZETTE = "https://www.officialgazette.gov.ph";

export const MEGA_MENU: readonly MegaMenuItem[] = [
  {
    label: "The office",
    href: "/institution",
    intro: "What the Office does and how it is organized.",
    columns: [
      {
        heading: "The institution",
        links: [
          { label: "Mandate and functions", href: "/announcements/mandate-and-functions", note: "Read here" },
          { label: "History", href: HISTORY_URL, external: true },
          { label: "Vision, mission and core values", href: VISION_URL, external: true },
          { label: "Privacy policy", href: PRIVACY_URL, external: true },
        ],
      },
      {
        heading: "Organization",
        links: [
          { label: "Organization", href: ORGANIZATION_URL, external: true },
          { label: "Organizational chart", href: CHART_URL, external: true },
          { label: "Officials directory", href: DIRECTORY_URL, external: true },
          { label: "Citizen’s Charter", href: CHARTER_URL, external: true, note: "PDF" },
        ],
      },
    ],
  },
  {
    label: "Announcements",
    href: "/announcements",
    intro: "What the Office has published, newest first.",
    columns: [
      {
        heading: "Current communication",
        links: [
          { label: "All announcements", href: "/announcements" },
          { label: "Mandate and functions", href: "/announcements/mandate-and-functions", note: "Article" },
          { label: "Latest procurement notices", href: "/announcements#latest-notices" },
        ],
      },
      {
        heading: "Recent",
        links: [
          { label: "Memorandum Circular No. 141", href: "/issuances/mc-141", note: "Signed 23 Nov 2026" },
          { label: "Bid bulletin, common-use supplies", href: "https://op-proper.gov.ph/bid-bulletin-2/", external: true },
        ],
      },
    ],
  },
  {
    label: "Issuances",
    href: "/issuances",
    intro: "Official documents, each kept with its source.",
    columns: [
      {
        heading: "Register",
        links: [
          { label: "Issuances register", href: "/issuances" },
          { label: "Memorandum Circular No. 141", href: "/issuances/mc-141", note: "No. 141, s. 2026" },
        ],
      },
      {
        heading: "Official Gazette",
        links: [
          { label: "Administrative Orders", href: `${GAZETTE}/section/executive-issuances/administrative-orders/`, external: true },
          { label: "Executive Orders", href: `${GAZETTE}/section/executive-orders/`, external: true },
          { label: "Proclamations", href: `${GAZETTE}/section/executive-issuances/proclamations/`, external: true },
          { label: "Memorandum Circulars", href: MC_LIST_URL, external: true },
          { label: "Memorandum Orders", href: `${GAZETTE}/section/executive-issuances/memorandum-orders/`, external: true },
          { label: "Republic Acts", href: `${GAZETTE}/tag/republic-acts/`, external: true },
        ],
      },
    ],
  },
  {
    label: "Procurement",
    href: "/procurement",
    intro: "Procurement notices by stage.",
    columns: [
      {
        heading: "Stages",
        links: [
          { label: "Bid documents", href: "/procurement#group-bid-documents" },
          { label: "Awards and contracts", href: "/procurement#group-awards" },
          { label: "Changes and corrections", href: "/procurement#group-changes" },
          { label: "Disposal", href: "/procurement#group-disposal" },
        ],
      },
      {
        heading: "Current",
        links: [
          { label: "Bid Bulletin", href: "https://op-proper.gov.ph/bid-bulletin-2/", external: true },
          { label: "Notice to Proceed", href: "https://op-proper.gov.ph/notice-to-proceed-ntp/", external: true },
          { label: "Notice of Award", href: "https://op-proper.gov.ph/notice-of-awards-noa/", external: true },
        ],
      },
    ],
  },
  {
    label: "Services",
    href: "/resources",
    intro: "Forms, published documents and ways to reach the Office.",
    columns: [
      {
        heading: "Documents and forms",
        links: [
          { label: "Resources", href: "/resources" },
          { label: "FOI portal", href: FOI_URL, external: true },
          { label: "Citizen’s Charter", href: CHARTER_URL, external: true, note: "PDF" },
        ],
      },
      {
        heading: "Reach the Office",
        links: [
          { label: "Careers", href: "/careers" },
          { label: "Contact", href: CONTACT_URL, external: true },
          { label: "Accessibility", href: "/accessibility" },
          { label: "Official Gazette", href: GAZETTE_URL, external: true },
        ],
      },
    ],
  },
];

function MenuHref({ link, onNavigate }: { link: MenuLink; onNavigate: () => void }) {
  const className =
    "flex flex-col gap-0.5 py-1.5 outline-none transition-colors duration-150 hover:text-[var(--op-ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]";
  const content = (
    <>
      <span className="text-[13px]">{link.label}</span>
      {link.note ? (
        <span data-op-mono className="text-[9px] text-[var(--op-graphite)]">
          {link.note}
          {link.external ? " · EXTERNAL" : ""}
        </span>
      ) : link.external ? (
        <span data-op-mono className="text-[9px] text-[var(--op-graphite)]">
          EXTERNAL
        </span>
      ) : null}
    </>
  );
  return link.external ? (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onNavigate}
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href={link.href} onClick={onNavigate} className={className}>
      {content}
    </Link>
  );
}


/**
 * Desktop navigation in the shape of the original site's grouped menu.
 * Click opens one centered container panel below the header. Outside
 * click or Escape dismisses it and returns focus to the trigger.
 * Reduced motion keeps the fade and drops travel and scale.
 */
export function MegaMenu() {
  const icons = useIcons();
  const ChevronDown = icons["chevron-down"];
  const reduceMotion = useReducedMotion();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());

  const open = MEGA_MENU.find((item) => item.label === openLabel) ?? null;

  const close = useCallback((returnFocus = false) => {
    if (returnFocus && openLabel) {
      buttonRefs.current.get(openLabel)?.focus();
    }
    setOpenLabel(null);
  }, [openLabel]);

  useEffect(() => {
    if (!openLabel) return;
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenLabel(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openLabel, close]);

  return (
    <nav
      ref={navRef}
      aria-label="OP PH sections"
      className="relative hidden items-center gap-7 justify-self-center lg:flex"
    >
      {MEGA_MENU.map((item) => {
        const expanded = openLabel === item.label;
        return (
          <button
            key={item.label}
            type="button"
            ref={(node) => {
              if (node) buttonRefs.current.set(item.label, node);
            }}
            aria-expanded={expanded}
            aria-haspopup="true"
            onClick={() => setOpenLabel(expanded ? null : item.label)}
            className="flex items-center gap-1.5 text-[13px] text-[var(--op-graphite)] outline-none transition-colors duration-150 hover:text-[var(--op-ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span>{item.label}</span>
            <ChevronDown
              aria-hidden
              strokeWidth={2}
              className={`size-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        );
      })}

      {/* One persistent panel. Switching sections crossfades the content
          inside the same surface, so the container never unmounts and
          flickers between triggers. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mega-menu-panel"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -6, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -6, scale: reduceMotion ? 1 : 0.98 }}
            transition={spring.moderate}
            style={{ transformOrigin: "center top" }}
            className="pointer-events-none absolute left-1/2 top-full z-50 w-[min(680px,92vw)] -translate-x-1/2 pt-2"
          >
            <div className="pointer-events-auto w-full rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)] p-7 shadow-[var(--shadow-8)]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={open.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, position: "absolute", inset: "28px" }}
                  transition={{ duration: reduceMotion ? 0.08 : 0.16, ease: "easeOut" }}
                  className="relative flex gap-12"
                >
                  <div className="flex w-52 shrink-0 flex-col gap-4">
                    <p data-op-display className="text-3xl leading-tight">
                      {open.label}
                    </p>
                    <p className="font-serif text-base leading-6 text-[var(--op-graphite)]">
                      {open.intro}
                    </p>
                    <Link
                      href={open.href}
                      onClick={() => close()}
                      className="w-fit text-xs underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                    >
                      Open section →
                    </Link>
                  </div>
                  <div className="flex flex-1 gap-12">
                    {open.columns.map((column) => (
                      <div key={column.heading} className="flex flex-col gap-2">
                        <p
                          data-op-mono
                          className="text-[10px] tracking-[0.08em] text-[var(--op-oxide)]"
                        >
                          {column.heading.toUpperCase()}
                        </p>
                        <div className="flex flex-col">
                          {column.links.map((link) => (
                            <MenuHref
                              key={link.label + link.href}
                              link={link}
                              onNavigate={() => close()}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}
