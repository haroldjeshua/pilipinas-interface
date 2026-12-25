"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuPanel,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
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

function MenuHref({ link }: { link: MenuLink }) {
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
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
}

/**
 * Desktop navigation on the shared NavigationMenu primitive. Base UI owns
 * hover intent, switching between triggers without flicker, outside press,
 * Escape and keyboard movement. This component supplies OP's grouped content.
 */
export function MegaMenu() {
  return (
    <NavigationMenu
      aria-label="OP PH sections"
      delay={80}
      closeDelay={120}
      className="hidden justify-self-center lg:flex"
    >
      <NavigationMenuList>
        {MEGA_MENU.map((item) => (
          <NavigationMenuItem key={item.label} value={item.label}>
            <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuPanel variant="framed" className="w-[720px]">
                <div className="flex gap-2.5">
                  <div className="flex w-52 shrink-0 flex-col gap-4 border border-border bg-popover p-5">
                    <p data-op-display className="text-3xl leading-tight">
                      {item.label}
                    </p>
                    <p className="font-serif text-base leading-6 text-[var(--op-graphite)]">
                      {item.intro}
                    </p>
                    <Link
                      href={item.href}
                      className="w-fit text-xs underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                    >
                      Open section →
                    </Link>
                  </div>
                  <div className="flex flex-1 gap-2.5">
                    {item.columns.map((column) => (
                      <div key={column.heading} className="flex flex-1 flex-col gap-2 border border-border bg-popover p-5">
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
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </NavigationMenuPanel>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}
