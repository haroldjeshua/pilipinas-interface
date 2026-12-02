import type { ReactNode } from "react";
import Link from "next/link";
import { CopyBlock } from "@/components/copy-button";
import { Scene } from "@/components/systems/scene";
import { SystemTheme } from "@/components/systems/system-theme";
import { Badge } from "@/components/ui/badge";
import { redaction, paperMono } from "@/app/docs/foundations/typography/fonts";
import { ootpPh } from "@/lib/systems/ootp-ph";
import { OotPRegister } from "@/components/systems/ootp-ph-register";

const MANDATE = "https://op-proper.gov.ph/mandate-functions/";
const HISTORY = "https://op-proper.gov.ph/history/";
const DIRECTORY = "https://op-proper.gov.ph/transparency-seal-2/op-officials-directory/";
const CHARTER = "https://op-proper.gov.ph/wp-content/uploads/2020/12/2020-OP-Proper-Citizens-Charter.pdf";
const MC_LIST = "https://www.officialgazette.gov.ph/section/laws/executive-issuances/memorandum-circulars/";
const MC_141 = "https://www.officialgazette.gov.ph/2026/11/23/memorandum-circular-no-141-s-2026/";
const MC_141_PDF = "https://www.officialgazette.gov.ph/downloads/2026/11nov/20261123-MC-141-FRM.pdf";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
      {children}
    </a>
  );
}

/** Five first-screen studies for OotP PH. All content is illustrative and
 *  linked to its public source; nothing here is an official document. The
 *  hero and shell are owned by the entry route layout. */
export function OotPPhEntry() {
  return (
    <div className={`ootp-ph-type ${redaction.variable} ${paperMono.variable}`}>
      <SystemTheme slug="ootp-ph">
          <p data-op-mono className="text-caption text-muted-foreground">
            Office of the President · Independent exploration
          </p>
          <h1 data-op-display className="mt-2 text-display leading-tight">OotP <em>PH</em></h1>
          <p className="text-subtitle text-muted-foreground">{ootpPh.tagline}</p>
          <p className="text-body text-muted-foreground">{ootpPh.lede}</p>
          <div className="mt-3 flex items-center gap-2">
            <Badge size="compact" color="amber" variant="dot">In progress</Badge>
            <span className="text-caption text-muted-foreground">Five scenes, no live data</span>
          </div>

          <h2 id="direction" className="mt-10">Direction</h2>
          <p className="text-subtitle text-muted-foreground">
            A plain canvas, near-black type and one italic line per headline. Redaction carries
            the formal voice, Newsreader carries reading, Paper Mono carries references. No paper
            texture, no stock imagery, no seal. Structure does the work.
          </p>
          <p className="mt-3 text-caption">
            <Link href="/systems/ootp-ph/study" className="underline underline-offset-4 hover:text-foreground">
              Read the studio study →
            </Link>
          </p>

          <h2 id="scenes" className="mt-8">Scenes</h2>

          <div data-op-scene="front-door">
            <Scene
              id="front-door"
              label="Front door"
              caption="The institution first. Three ways onward."
              rule="Anti-slop: do not lead with procurement notices."
              footer={{ meta: "Independent design exploration", actions: [{ label: "Read the mandate", href: MANDATE }] }}
            >
              <div data-op-hero>
                <div>
                  <p data-op-mono className="text-caption text-muted-foreground">About the office</p>
                  <p data-op-display data-op-size="hero" className="mt-3 leading-tight text-foreground">
                    What the office does, <em>and where the paper is.</em>
                  </p>
                  <p data-op-body className="mt-4 text-subtitle text-muted-foreground">
                    Management, research, legislative and administrative support for the President,
                    set out in plain order.
                  </p>
                </div>
                <div data-op-index>
                  {[
                    { n: "01", label: "The office", href: HISTORY },
                    { n: "02", label: "Announcements", href: MANDATE },
                    { n: "03", label: "Issuances", href: MC_LIST },
                  ].map((item) => (
                    <div key={item.n}>
                      <p data-op-numeral>{item.n}</p>
                      <p className="mt-2 text-body text-foreground">
                        <ExternalLink href={item.href}>{item.label}</ExternalLink>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <p data-op-mono className="mt-4 border-t border-border pt-3 text-caption text-muted-foreground">
                Current · <ExternalLink href={MC_141}>Memorandum Circular No. 141, s. 2026</ExternalLink>
                {" "}· signed 23 Nov 2026
              </p>
            </Scene>
          </div>

          <div data-op-scene="announcements">
            <Scene
              id="announcements"
              label="Announcements"
              caption="A register with filters, not a feed."
              footer={{ meta: "3 sample rows", actions: [{ label: "Browse archive", href: MC_LIST }] }}
            >
              <OotPRegister />
            </Scene>
          </div>

          <div data-op-scene="article">
            <Scene
              id="article"
              label="Editorial article"
              caption="One headline, one italic line, a visible source."
              footer={{ meta: "About 1 minute to read", actions: [{ label: "Open source", href: MANDATE }] }}
            >
              <div data-op-article>
                <div data-op-article-body>
                  <p data-op-display data-op-size="article" className="leading-tight text-foreground">
                    Mandate and functions, <em>in plain order.</em>
                  </p>
                  <p data-op-body className="mt-2 text-subtitle text-muted-foreground">
                    Management, research, legislative, project and administrative support, set out
                    in plain order.
                  </p>
                  <p data-op-body className="mt-4 text-body text-muted-foreground">
                    The office responds to the specific needs and requirements of the President.
                    Its core functions include management support, consultative and research work,
                    legislative assistance, special projects and internal administration.
                  </p>
                  <p data-op-body className="mt-3 text-body text-muted-foreground">
                    The text here is a short illustration of the brief, not a copy of the official
                    mandate. The source stays on the page.
                  </p>
                </div>
                <div data-op-article-rail>
                  <p data-op-mono className="text-caption text-muted-foreground">Institutional information</p>
                  <p data-op-mono className="mt-2 text-caption text-foreground">1 minute read</p>
                  <p className="mt-2 text-caption text-muted-foreground">
                    <ExternalLink href={MANDATE}>Source</ExternalLink>
                  </p>
                  <p data-op-mono className="mt-4 text-caption text-muted-foreground">
                    Related institutional material
                  </p>
                  <ul className="mt-1 space-y-1 text-caption text-foreground">
                    <li><ExternalLink href={HISTORY}>History</ExternalLink></li>
                    <li><ExternalLink href={DIRECTORY}>Organizational directory</ExternalLink></li>
                    <li><ExternalLink href={CHARTER}>Citizens Charter</ExternalLink></li>
                  </ul>
                </div>
              </div>
            </Scene>
          </div>

          <div data-op-scene="document">
            <Scene
              id="document"
              label="Official document"
              caption="Number, date, office, source. Together."
              rule="Never invent a document number, date or office."
              footer={{ meta: "Source: Official Gazette", actions: [{ label: "View original PDF", href: MC_141_PDF }] }}
            >
              <div data-op-document>
                <p data-op-mono className="text-caption text-muted-foreground">
                  No. 141, s. 2026 · Signed 23 November 2026
                </p>
                <p data-op-display data-op-size="document" className="mt-2 leading-snug text-foreground">
                  Directing agencies to comply with RA 12009 <em>on common-use procurement.</em>
                </p>
                <p data-op-mono className="mt-4 text-caption text-muted-foreground">Office of the President</p>
                <p data-op-body className="mt-1 text-body text-muted-foreground">
                  Summary, not official text. The circular asks agencies to apply the new procurement
                  act to common supplies and to use the government electronic marketplace.
                </p>
                <p className="mt-3 text-caption text-muted-foreground">
                  <ExternalLink href={MC_141}>Entry</ExternalLink> · <ExternalLink href={MC_141_PDF}>PDF</ExternalLink>{" "}
                  · <ExternalLink href={MC_LIST}>All circulars</ExternalLink>
                </p>
              </div>
            </Scene>
          </div>

          <div data-op-scene="institution">
            <Scene
              id="institution"
              label="Institution"
              caption="A numbered index of formal material."
              footer={{ meta: "About OP", actions: [{ label: "Read the mandate", href: MANDATE }] }}
            >
              <div data-op-index>
                {[
                  { n: "01", label: "History", href: HISTORY },
                  { n: "02", label: "Organizational directory", href: DIRECTORY },
                  { n: "03", label: "Citizens Charter", href: CHARTER },
                ].map((row) => (
                  <div key={row.n}>
                    <p data-op-numeral>{row.n}</p>
                    <p className="mt-2 text-body text-foreground">
                      <ExternalLink href={row.href}>{row.label}</ExternalLink>
                    </p>
                  </div>
                ))}
              </div>
            </Scene>
          </div>

          <h2 id="anti-slop" className="mt-10">Anti-slop</h2>
          <ul>
            {ootpPh.antiSlop.map((rule) => <li key={rule}>{rule}</li>)}
          </ul>

          <h2 id="agent-brief" className="mt-8">Agent brief</h2>
          <p className="text-caption text-muted-foreground">
            A ready-to-paste brief for an agent building in this direction. Nothing is installed.
          </p>
          <div className="not-typeset my-4 flex flex-wrap items-center gap-3">
            <CopyBlock text={ootpPh.agentPrompt} label="Copy brief" />
            <span data-op-mono className="text-caption text-muted-foreground">brief — {ootpPh.slug}</span>
          </div>

          <p className="mt-8 text-caption text-muted-foreground">{ootpPh.disclaimer}</p>
      </SystemTheme>
    </div>
  );
}
