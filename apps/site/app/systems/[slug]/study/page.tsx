import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { SystemTheme } from "@/components/systems/system-theme";
import { opPh } from "@/lib/systems/op-ph";
import { allo, cormorantGaramond, paperMono, redaction } from "@/app/docs/foundations/typography/fonts";

export const metadata: Metadata = {
  title: "Study · OP PH",
  description:
    "Field study, product definition and art direction for an independent Office of the President information experience.",
};

export function generateStaticParams() {
  return [{ slug: "op-ph" }];
}

const MANDATE = "https://op-proper.gov.ph/mandate-functions/";
const OP_HOME = "https://op-proper.gov.ph/";
const MC_LIST =
  "https://www.officialgazette.gov.ph/section/laws/executive-issuances/memorandum-circulars/";
const MC_141 =
  "https://www.officialgazette.gov.ph/2026/11/23/memorandum-circular-no-141-s-2026/";

const OBSERVATIONS = [
  {
    fact: "The homepage first screen is dominated by a masthead and a rotating procurement carousel. An empty h1 precedes uppercase procurement categories.",
    evidence: "op-proper.gov.ph, browser render, 2026-11-29",
    hypothesis: "Procurement notices matter, but the first screen does not separate institutional identity, current communication and administrative notices.",
  },
  {
    fact: "The off-canvas navigation contains 205 links; 50 have no usable href or #. News holds year-labelled holidays plus an external press-office link; Issuances link out to Official Gazette.",
    evidence: "op-proper.gov.ph, DOM audit, 2026-11-29",
    hypothesis: "News and documents are not first-class local journeys; visitors cross sites to continue.",
  },
  {
    fact: "The mandate page presents six lettered paragraphs with no visible publication date, source line or document metadata. It has three h1 elements, one empty.",
    evidence: "op-proper.gov.ph/mandate-functions/, DOM audit, 2026-11-29",
    hypothesis: "Formal copy could benefit from editorial hierarchy, measure and an explicit source/date treatment.",
  },
  {
    fact: "Official Gazette gives issuances a consistent vocabulary: type, number and series, signed date, issuing office, full title, uploaded date, PDF and permalink.",
    evidence: "Official Gazette MC-141 entry and circular listing, 2026-11-29",
    hypothesis: "This vocabulary can anchor a document scene without inventing metadata.",
  },
  {
    fact: "Accessibility affordances exist, but the DOM also contains empty-href links, three images with no alt, an empty h1 and uppercase h2 labels.",
    evidence: "OP Proper DOM audit, 2026-11-29",
    hypothesis: "Semantic cleanup and reading order could help; no WCAG claim is made.",
  },
];

const OPPORTUNITIES = [
  "One clear front door: separate the institution, current communication and official issuances so a visitor can choose a path in three seconds.",
  "Document discovery with provenance: keep type, number, signed date, issuing office, PDF and source together; label summaries as summaries.",
  "Editorial reading: give mandates, announcements and articles a real hierarchy, measure and responsive behaviour without losing the formal tone.",
];

const SCENES = [
  { label: "Front door", decision: "Three paths instead of a procurement carousel" },
  { label: "Announcements", decision: "A short register with status as a word and a dot" },
  { label: "Editorial article", decision: "Display title, body, visible source and reading time" },
  { label: "Official document", decision: "Number, signed date, office, PDF and permalink kept together" },
  { label: "Institution", decision: "Formal links to history, directory and charter, with no seal" },
];

const TIER_0 = [
  "Editorial typography",
  "Article header and metadata",
  "Article body composition",
  "Featured article",
  "News list / article row",
  "Document metadata, detail and actions",
];

const TIER_1 = [
  "Figure / caption",
  "Pull quote",
  "Related content",
  "Editorial sidebar",
  "Table of contents",
  "Archive list and category navigation",
  "Article sharing and permalink utilities",
];

const Review = () =>
  [
    "Product clarity",
    "Content hierarchy",
    "Information architecture",
    "Visual distinctiveness",
    "Accessibility",
    "Responsive behaviour",
    "Trust",
    "Interaction completeness",
    "Foundation alignment",
    "Component reuse",
    "Complexity",
    "Content clarity",
  ].map((axis) => <li key={axis}>{axis}</li>);

export default async function OpPhStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "op-ph") notFound();

  return (
    <div className={`op-ph-type ${redaction.variable} ${cormorantGaramond.variable} ${allo.variable} ${paperMono.variable}`}>
      <>
        <SystemTheme slug="op-ph">
          <p data-op-mono className="text-caption text-muted-foreground">
            OP PH · Independent study · 29 November 2026
          </p>
          <h1 data-op-display className="mt-2 text-display leading-tight">
            Studio <em>study</em>
          </h1>
          <p className="text-subtitle text-muted-foreground">
            {opPh.lede}
          </p>
          <p className="mt-3 text-caption">
            <Link href="/systems/op-ph" className="underline underline-offset-4 hover:text-foreground">
              ← Back to the System entry
            </Link>
          </p>

          <h2 id="overview" className="mt-10">Overview</h2>
          <p className="text-body text-muted-foreground">
            This is an independent editorial and institutional information experience for the Office of
            the President Proper. Its jobs are to help a resident or researcher understand the
            institution, find announcements and official documents, and read institutional content.
            Nothing here is commissioned by, affiliated with, endorsed by or an official redesign of
            the Office.
          </p>
          <p className="mt-3 text-caption text-muted-foreground">
            Evidence: <a href={OP_HOME} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">OP Proper</a>
            {" · "}
            <a href={MANDATE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Mandate and functions</a>
            {" · "}
            <a href={MC_LIST} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Official Gazette circulars</a>.
          </p>

          <h2 id="field-study" className="mt-10">Field study</h2>
          <p className="text-caption text-muted-foreground">
            Observed through a browser render on 29 November 2026; direct fetch returned 403. One
            desktop-like viewport (~1000×700), static DOM notes and screenshots. No mobile emulation,
            keyboard walkthrough, screen-reader test, text-resize test or performance measurement was
            conducted. No WCAG claim is made.
          </p>
          <div className="not-typeset mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-2 pr-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Observed fact</th>
                  <th scope="col" className="py-2 pr-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Evidence</th>
                  <th scope="col" className="py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Hypothesis</th>
                </tr>
              </thead>
              <tbody>
                {OBSERVATIONS.map((row) => (
                  <tr key={row.fact} className="border-b border-border align-top">
                    <td className="py-3 pr-4 text-[13px] leading-5 text-foreground">{row.fact}</td>
                    <td className="py-3 pr-4 text-[12px] leading-5 text-muted-foreground">{row.evidence}</td>
                    <td className="py-3 text-[12px] leading-5 text-muted-foreground">{row.hypothesis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="opportunities" className="mt-10">Opportunities</h2>
          <ol className="mt-2 list-decimal pl-5">
            {OPPORTUNITIES.map((item) => <li key={item} className="text-body text-muted-foreground">{item}</li>)}
          </ol>

          <h2 id="product-definition" className="mt-10">Product definition</h2>
          <p className="text-body text-muted-foreground">
            Primary jobs: understand the institution; discover announcements, news, resources and
            official documents; read and navigate institutional and editorial information. The
            information architecture gives the institution, current communication and official
            issuances separate places at the front door.
          </p>
          <p className="mt-3 text-body text-muted-foreground">
            Scope: five scenes — institutional homepage, news and announcements, editorial article,
            memorandum / official document, and institutional information. Out of scope: the full
            agency website, live data or integrations, real submissions, official branding or seals.
          </p>
          <p className="mt-3 text-caption text-muted-foreground">
            Success: a coherent five-scene narrative, distinct institutional and editorial
            expression, no fabricated documents or official claims, existing tokens and components
            reused, and component gaps identified with confirmed status.
          </p>

          <h2 id="art-direction" className="mt-10">Art direction</h2>
          <p className="text-body text-muted-foreground">
            A monochrome editorial stage: canvas #FAFAF8, ink #151515, graphite #6B6B6B, line
            #E2E2DE and one oxide marker #8C2F2F. Redaction carries display and document titles with
            one italic line, Cormorant Garamond carries long-form reading, Paper Mono carries
            references and dates, and Allo carries controls. There is no paper texture, stock imagery, seal or
            second palette: both appearances keep the same light stage.
          </p>

          <h2 id="scenes" className="mt-10">Scenes</h2>
          <ul className="not-typeset mt-2 divide-y divide-border">
            {SCENES.map((scene) => (
              <li key={scene.label} className="flex flex-col gap-0.5 border-t border-border py-3 sm:flex-row sm:gap-6">
                <span className="w-40 shrink-0 text-[13px] font-semibold text-foreground">{scene.label}</span>
                <span className="text-[13px] leading-5 text-muted-foreground">{scene.decision}</span>
              </li>
            ))}
          </ul>

          <h2 id="component-gaps" className="mt-10">Component gaps</h2>
          <p className="text-body text-muted-foreground">
            The five scenes were the test bed. Tier 0 needs were identified in context and kept
            System-local; no Editorial component was promoted to the registry without a real second
            use and the one-sentence admission rule.
          </p>
          <p data-op-mono className="mt-4 text-caption text-muted-foreground">Tier 0 — validate in this System</p>
          <ul className="mt-1 list-disc pl-5">{TIER_0.map((item) => <li key={item} className="text-body text-muted-foreground">{item}</li>)}</ul>
          <p data-op-mono className="mt-4 text-caption text-muted-foreground">Tier 1 — investigate if needed</p>
          <ul className="mt-1 list-disc pl-5">{TIER_1.map((item) => <li key={item} className="text-body text-muted-foreground">{item}</li>)}</ul>
          <p className="mt-4 text-caption text-muted-foreground">
            Confirmed gap: none of these exists as a registry item, docs page or pattern. Existing
            capabilities include the semantic tokens, type ladder, Badge, Field, Input, Button,
            Table, the Scene primitive, SystemTheme scoping and the site-only OnThisPage rail.
          </p>

          <h2 id="critique" className="mt-10">Critique</h2>
          <p className="text-body text-muted-foreground">
            Stage E review, 1 December 2026. Source review, rendered System in both appearances,
            and Lighthouse. The review covers the axes below; each finding carries a fix, not a score.
          </p>

          <p data-op-mono className="mt-4 text-caption text-muted-foreground">Preserve</p>
          <p className="text-body text-muted-foreground">
            The monochrome paper stage, one oxide marker, one italic line per headline, visible
            document provenance, the five scenes and the one-page Study with its own right rail.
            None of these is averaged UI and none was sanded off during the fixes.
          </p>

          <p data-op-mono className="mt-4 text-caption text-muted-foreground">Findings and fixes</p>
          <ul className="mt-1 list-decimal space-y-2 pl-5">
            <li className="text-body text-muted-foreground">
              <strong className="text-foreground">Interaction completeness — High.</strong> Five
              Scene footer actions looked clickable but had no destination, and three filter buttons
              were painted with a fixed <code>aria-pressed</code>. The Scene primitive now
              accepts <code>href</code> and renders a link; the five OP footer actions point to
              their real sources. The register is a client component with working pressed state and
              an <code>aria-live</code> region. Keyboard Enter on “Issuances” now narrows three rows
              to one and moves the pressed state.
            </li>
            <li className="text-body text-muted-foreground">
              <strong className="text-foreground">Foundation alignment and contrast — High.</strong>
              The OP dark remaps were scoped to the System wrapper, not the paper stage, so scene
              labels fell to 3.36–3.78:1 in dark mode. Remaps are now scoped to
              <code>[data-scene-stage]</code>; page chrome keeps the site's dark tokens. The shared
              Scene label and the site footer also needed a darker dark-mode text token. Lighthouse
              accessibility is now 1.00 on both this entry and the Study page; the entry measured
              0.96 before the contrast fixes.
            </li>
            <li className="text-body text-muted-foreground">
              <strong className="text-foreground">Information architecture — High, already resolved.</strong>
              The left nav and right rail used to list the same scene anchors. The left nav now names
              pages (Introduction, Foundations, Study); the right rail names sections on the current
              page.
            </li>
            <li className="text-body text-muted-foreground">
              <strong className="text-foreground">Content hierarchy — Medium.</strong> The front door
              had no priority item and the article had no dek or related material. Added a current
              circular anchored to its real source, an article dek, and three related institutional
              links. No document, image or date was invented.
            </li>
            <li className="text-body text-muted-foreground">
              <strong className="text-foreground">Accessibility semantics — Medium.</strong> The
              filter group had no role and the study table headers had no <code>scope</code>. Both
              are now native semantics.
            </li>
            <li className="text-body text-muted-foreground">
              <strong className="text-foreground">Complexity — Low.</strong> The nested Scene card was
              already removed in the earlier refinement; no new shadow, gradient or second palette
              was added here.
            </li>
          </ul>

          <p data-op-mono className="mt-4 text-caption text-muted-foreground">Kept deliberately</p>
          <p className="text-body text-muted-foreground">
            The 01–03 numbering is the front door's actual index, not eyebrow chrome. One italic line
            per headline is the editorial rule, not emphasis inflation. Oxide marks issued states
            and active rules; it is not a second palette.
          </p>

          <p data-op-mono className="mt-4 text-caption text-muted-foreground">Still open</p>
          <ul className="list-disc pl-5">
            <li className="text-body text-muted-foreground">
              No mobile emulation, keyboard walkthrough, screen-reader test, text-resize test or
              performance measurement has been run. Lighthouse is a static audit, not a task test;
              no WCAG claim is made.
            </li>
            <li className="text-body text-muted-foreground">
              Tier 0 and Tier 1 Editorial components remain System-local pending a real second use.
            </li>
            <li className="text-body text-muted-foreground">
              Figures and captions, pull quotes, long-document navigation and print composition are
              still backlog, not fabricated into the scenes.
            </li>
          </ul>

          <p data-op-mono className="mt-4 text-caption text-muted-foreground">Axes reviewed</p>
          <ul className="mt-1 list-disc pl-5"><Review /></ul>

          <h2 id="assumptions" className="mt-10">Assumptions</h2>
          <ul className="list-disc pl-5">
            <li className="text-body text-muted-foreground">
              OP PH is the active standalone System entry. The earlier Pilipinas-first document
              scene was drafted before this brief; its nested foundation pages are retained as the
              pattern this entry now follows.
            </li>
            <li className="text-body text-muted-foreground">
              <a href={MC_141} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Memorandum Circular No. 141 s. 2026</a>
              {" "}is a linkable evidence anchor, not a claim about this study. Prototype copy never
              presents invented text as official.
            </li>
            <li className="text-body text-muted-foreground">
              Field-study scope is limited as described above. No mobile, keyboard, screen-reader,
              text-resize or performance validation has been performed.
            </li>
          </ul>

          <p className="mt-10 text-caption text-muted-foreground">{opPh.disclaimer}</p>
        </SystemTheme>
      </>
    </div>
  );
}
