/*
 * OP PH content data — copied facts only. Every entry traces to the
 * Pilipinas Interface OP PH study (docs site op-ph entry/register):
 * nothing here invents a document number, date, or office.
 */

export const OP_HOME = "https://op-proper.gov.ph/";
export const MANDATE_URL = "https://op-proper.gov.ph/mandate-functions/";
export const HISTORY_URL = "https://op-proper.gov.ph/history/";
export const DIRECTORY_URL =
  "https://op-proper.gov.ph/transparency-seal-2/op-officials-directory/";
export const CHARTER_URL =
  "https://op-proper.gov.ph/wp-content/uploads/2020/12/2020-OP-Proper-Citizens-Charter.pdf";
export const VISION_URL = "https://op-proper.gov.ph/vision-mission/";
export const ORGANIZATION_URL = "https://op-proper.gov.ph/organizational-profile/";
export const CHART_URL = "https://op-proper.gov.ph/organizational-chart/";
export const PRIVACY_URL = "https://op-proper.gov.ph/op-privacy-policy/";
export const CONTACT_URL = "https://op-proper.gov.ph/contact-us/";
export const CAREERS_URL = "https://op-proper.gov.ph/job-vacancies/";
export const FOI_URL = "https://www.foi.gov.ph/";
export const GAZETTE_URL = "https://www.officialgazette.gov.ph/";
export const MC_LIST_URL =
  "https://www.officialgazette.gov.ph/section/laws/executive-issuances/memorandum-circulars/";
export const MC_141_URL =
  "https://www.officialgazette.gov.ph/2026/11/23/memorandum-circular-no-141-s-2026/";
export const MC_141_PDF_URL =
  "https://www.officialgazette.gov.ph/downloads/2026/11nov/20261123-MC-141-FRM.pdf";

export interface Issuance {
  slug: string;
  mark: string;
  kind: "Issuances" | "Notices" | "References";
  type: string;
  number: string;
  signedDate: string;
  office: string;
  /** Always labelled a summary — never presented as official text. */
  summary: string;
  sourceUrl: string;
  pdfUrl?: string;
  /** Internal document page, when this app models one. */
  href: string;
  external: boolean;
}

export const MC_141: Issuance = {
  slug: "mc-141",
  mark: "MC · 2026",
  kind: "Issuances",
  type: "Memorandum Circular",
  number: "No. 141, s. 2026",
  signedDate: "23 November 2026",
  office: "Office of the President",
  summary:
    "The circular asks agencies to apply the new procurement act (RA 12009) to common supplies and to use the government electronic marketplace.",
  sourceUrl: MC_141_URL,
  pdfUrl: MC_141_PDF_URL,
  href: "/issuances/mc-141",
  external: false,
};

export interface RegisterTileData {
  mark: string;
  kind: Exclude<Issuance["kind"], never>;
  title: string;
  meta: string;
  sub: string;
  href: string;
  external: boolean;
}

export const REGISTER_TILES: RegisterTileData[] = [
  {
    mark: MC_141.mark,
    kind: "Issuances",
    title: "Memorandum Circular No. 141",
    meta: "Signed 23 Nov 2026",
    sub: "Office of the President · Official Gazette",
    href: MC_141.href,
    external: false,
  },
  {
    mark: "NOTICE",
    kind: "Notices",
    title: "Bid bulletin, common-use supplies",
    meta: "Procurement notice",
    sub: "Official notice holds deadlines",
    href: MC_LIST_URL,
    external: true,
  },
  {
    mark: "REF",
    kind: "References",
    title: "2026 holidays",
    meta: "Reference",
    sub: "No action needed",
    href: OP_HOME,
    external: true,
  },
];

export const ANNOUNCEMENTS = [
  {
    href: "/issuances/mc-141",
    kind: "Memorandum Circular",
    type: "Memorandum Circular No. 141, s. 2026",
    date: "Signed 23 November 2026",
    title: "Directing agencies to comply with RA 12009 on common-use procurement",
    note: "Summary, not official text. Source: Official Gazette.",
  },
  {
    href: "/announcements/mandate-and-functions",
    kind: "Institutional information",
    type: "Institutional information",
    date: "About 1 minute to read",
    title: "Mandate and functions, in plain order",
    note: "Illustration, not official text. Source stays on the page.",
  },
] as const;
