import {
  ANNOUNCEMENTS,
  CHARTER_URL,
  FOI_URL,
  GAZETTE_URL,
  MC_141,
  MC_LIST_URL,
  OP_HOME,
  REGISTER_TILES,
} from "@/lib/documents";

export type SearchEntry = {
  title: string;
  group: string;
  note: string;
  href: string;
  external?: boolean;
  keywords: string;
};

export const SEARCH_INDEX: readonly SearchEntry[] = [
  {
    title: "Announcements",
    group: "Announcements",
    note: "What the Office has published, newest first.",
    href: "/announcements",
    keywords: "announcements news releases latest",
  },
  {
    title: "Careers",
    group: "Services",
    note: "Vacancy announcements link to the official postings.",
    href: "/careers",
    keywords: "careers jobs vacancies hiring work",
  },
  {
    title: "Contact",
    group: "Services",
    note: "Address and trunk line in Malacañang.",
    href: "/contact",
    keywords: "contact address phone trunk line malacanang",
  },
  {
    title: "Accessibility",
    group: "Services",
    note: "What has been verified and what has not.",
    href: "/accessibility",
    keywords: "accessibility keyboard screen reader motion contrast",
  },
  {
    title: "The office",
    group: "Institution",
    note: "Eight places to understand the Office.",
    href: "/institution",
    keywords: "institution about office mandate history organization charter",
  },
  {
    title: "Mandate and functions, in plain order",
    group: "Institution",
    note: "Illustration, not official text.",
    href: "/announcements/mandate-and-functions",
    keywords: "mandate functions office does",
  },
  {
    title: MC_141.type + " " + MC_141.number,
    group: "Issuances",
    note: "Signed " + MC_141.signedDate + ". Summary, not official text.",
    href: MC_141.href,
    keywords:
      "memorandum circular 141 2026 ra 12009 procurement gazette pdf signed",
  },
  {
    title: "Issuances register",
    group: "Issuances",
    note: "Documents kept with type, number, date, office and source.",
    href: "/issuances",
    keywords: "issuances register administrative executive proclamations circulars orders acts",
  },
  {
    title: "Procurement",
    group: "Procurement",
    note: "Seventeen notice categories in four lifecycle stages.",
    href: "/procurement",
    keywords: "procurement bid bulletin notice award proceed rfq disposal",
  },
  {
    title: "Resources",
    group: "Resources",
    note: "FOI documents, forms and transparency material.",
    href: "/resources",
    keywords: "resources foi forms transparency charter documents manual annex",
  },
  ...ANNOUNCEMENTS.map((item) => ({
    title: item.title,
    group: "Announcements",
    note: item.note,
    href: item.href,
    keywords: `${item.type} ${item.date} ${item.title}`,
  })),
  ...REGISTER_TILES.map((tile) => ({
    title: tile.title,
    group: tile.kind,
    note: tile.sub,
    href: tile.href,
    external: tile.external,
    keywords: `${tile.mark} ${tile.title} ${tile.meta} ${tile.sub}`,
  })),
  {
    title: "Official Gazette",
    group: "Sources",
    note: "Official texts and the full archive.",
    href: GAZETTE_URL,
    external: true,
    keywords: "official gazette issuances archive pdf",
  },
  {
    title: "All memorandum circulars",
    group: "Sources",
    note: "Full list on the Gazette.",
    href: MC_LIST_URL,
    external: true,
    keywords: "memorandum circulars list gazette",
  },
  {
    title: "FOI portal",
    group: "Sources",
    note: "File a request on the official portal.",
    href: FOI_URL,
    external: true,
    keywords: "foi freedom information request portal",
  },
  {
    title: "OP Proper",
    group: "Sources",
    note: "The official site this study is based on.",
    href: OP_HOME,
    external: true,
    keywords: "op proper office president malacanang official site",
  },
  {
    title: "Citizen’s Charter",
    group: "Resources",
    note: "PDF on op-proper.gov.ph.",
    href: CHARTER_URL,
    external: true,
    keywords: "citizens charter services requirements pdf",
  },
];

export function matchesEntry(entry: SearchEntry, query: string) {
  const haystack =
    `${entry.title} ${entry.group} ${entry.note} ${entry.keywords}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

