import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { Diagram } from "../introduction/diagram";

export const metadata: Metadata = { title: "Changelog" };

interface ChangelogEntry {
  weekday: string;
  date: string;
  groups: { heading: string; lines: React.ReactNode[] }[];
}

const ENTRIES: ChangelogEntry[] = [
  {
    weekday: "Monday",
    date: "December 28, 2026",
    groups: [
      {
        heading: "Site and docs",
        lines: [
          <>
            <Link href="/showcase">Showcase</Link>, <Link href="/roadmap">Roadmap</Link>, and{" "}
            <Link href="/contribute">Contribute</Link> pages added, with the footer and navigation
            wired to the wider taxonomy.
          </>,
          <>
            Introduction, Expressions, and component docs refined. The Card page now follows the
            audited specimen and API-reference structure, and the How It Works stack figures were
            rebuilt as clearer layer diagrams.
          </>,
        ],
      },
      {
        heading: "Patterns and components",
        lines: [
          <>
            <Link href="/patterns/navigation">Navigation</Link> pattern documented. The PH address
            demos now use real PSGC-backed data and a fuller composition example.
          </>,
          <>
            Small hardening pass across command menu, accordion, alert, button, field, slider,
            scroll area, segmented control, and location selector; registry artifacts regenerated.
          </>,
        ],
      },
      {
        heading: "Release readiness",
        lines: [
          <>
            Public-readiness pass: monochrome mark across the favicon set, Open Graph and Twitter
            cards, canonical URL, <code className="font-mono text-[12px]">robots.txt</code> and{" "}
            <code className="font-mono text-[12px]">sitemap.xml</code>, plus README and attribution
            cleanup for the public repo.
          </>,
        ],
      },
    ],
  },
  {
    weekday: "Tuesday",
    date: "December 22, 2026",
    groups: [
      {
        heading: "Documentation",
        lines: [
          <>
            New <Link href="/docs/introduction">Introduction</Link> section at the front of the docs,
            four pages covering what Pilipinas Interface is, why it exists, how its layers fit, and
            the principles behind its choices.
          </>,
          <>This changelog page. Major updates only, kept short enough to read.</>,
          <>
            <Link href="/docs/foundations/installation">Installation</Link> page added under
            Foundation, with three starting points: existing project, new project, manual copy.
          </>,
          <>Introduction pages gained a live components canvas and an interactive balance figure on Design Philosophy.</>,
          <>
            A designed 404 page, documented under{" "}
            <Link href="/docs/components/not-found">Components</Link>. Get Started retired, with
            its old URLs redirecting to Installation.
          </>,
        ],
      },
      {
        heading: "Interface",
        lines: [
          <>
            Sun joined the accent choices, next to Neutral, Kahel, Cobalt, and Crimson. The
            orange accent is now named Kahel.
          </>,
          <>
            The <Link href="/docs/registry">Registry</Link> and{" "}
            <Link href="/docs/resources">Resources</Link> indexes were refreshed against what
            actually ships, including Coming soon pages for MCP and CLI Tooling.
          </>,
        ],
      },
    ],
  },
  {
    weekday: "Monday",
    date: "December 21, 2026",
    groups: [
      {
        heading: "Components",
        lines: [
          <>
            Accordion gained a filled variant with leading icon and indicator choices. Alert gained
            sizes, an accent variant, a loading state, and a close slot the consumer controls. Code
            Block corners now follow the container they sit in.
          </>,
          <>Banner documentation now demonstrates every status and states the Alert and Banner split as a table.</>,
        ],
      },
      {
        heading: "Docs and tooling",
        lines: [
          <>One shared API reference table across component pages. Interaction tests added for Combobox, Select, Calendar, Date Picker, and Command Menu. The suite stands at 78 tests.</>,
        ],
      },
    ],
  },
  {
    weekday: "Saturday",
    date: "December 19, 2026",
    groups: [
      {
        heading: "Release preparation",
        lines: [
          <>Canonical domain settled on pilipinas.harv.computer. Registry files regenerated to match.</>,
          <>Font licenses inventoried in ATTRIBUTION.md, Timeless fonts relicensed under v1.3.</>,
          <>
            Admission rule reworded around Filipino builders and small teams, with public-service
            work as the strongest example rather than the gate. See{" "}
            <Link href="/docs/introduction/why-it-exists">Why It Exists</Link>.
          </>,
        ],
      },
    ],
  },
  {
    weekday: "Sunday",
    date: "December 13, 2026",
    groups: [
      {
        heading: "Systems",
        lines: [
          <>
            OP PH flagship system entry shipped, with its archive register and the governing{" "}
            <Link href="/systems">Systems</Link> architecture note. Independent exploration,
            labeled as such.
          </>,
        ],
      },
    ],
  },
  {
    weekday: "Saturday",
    date: "December 12, 2026",
    groups: [
      {
        heading: "Foundations",
        lines: [
          <>Site-wide type sets joined the interface preferences. Typography page rebuilt around live specimens and a heading scale.</>,
          <>Colors page rebuilt specimen-first, with copyable swatches and a format switcher.</>,
        ],
      },
    ],
  },
  {
    weekday: "Thursday",
    date: "December 10, 2026",
    groups: [
      {
        heading: "Components",
        lines: [
          <>On This Page became a registry item. Avatar gained derived initials and a delay option. Badge gained a tinted leading icon slot.</>,
          <>Button gained a brand variant that fills from the surrounding accent pair.</>,
        ],
      },
      {
        heading: "Docs",
        lines: [
          <>Component contracts became enforceable facts. The drift check now fails when docs, registry, and guidance disagree.</>,
        ],
      },
    ],
  },
  {
    weekday: "Friday",
    date: "November 27, 2026",
    groups: [
      {
        heading: "Tooling",
        lines: [
          <>Design-rule lint pilot started on top of the existing linter. Real findings fixed at the source, advisories recorded instead of silenced.</>,
          <>Homepage concept marquee arrived, built from live registry components instead of pictures of them.</>,
        ],
      },
    ],
  },
  {
    weekday: "Thursday",
    date: "November 26, 2026",
    groups: [
      {
        heading: "Registry",
        lines: [
          <>Slider, Empty State, and Pagination shipped as registry items, each smoke-installed in a fresh project before shipping.</>,
          <>Calendar and Date Picker joined the registry, with the date research decision recorded on the page.</>,
          <>File Upload and Sheet shipped. Docs navigation was centralized into one typed map the sidebar, pager, and titles all read.</>,
        ],
      },
    ],
  },
  {
    weekday: "Tuesday",
    date: "November 24, 2026",
    groups: [
      {
        heading: "Tooling",
        lines: [
          <>Registry drift guard added. It compares shipped source against declared dependencies, so an item that imports more than it declares fails before a consumer finds out.</>,
        ],
      },
      {
        heading: "Systems",
        lines: [
          <>Scene foundation built for system entries, so later systems inherit shared scenes instead of inventing their own.</>,
        ],
      },
    ],
  },
  {
    weekday: "Saturday",
    date: "November 21, 2026",
    groups: [
      {
        heading: "Components",
        lines: [
          <>Progress and Skeleton joined the registry with docs pages.</>,
        ],
      },
      {
        heading: "Foundations",
        lines: [
          <>Layout, States and Feedback, and Motion pages added. Foundations now cover twelve topics, each grounded in the token source.</>,
          <>Expressions rebuilt as an interactive study gallery, with contrast fixes applied to every study.</>,
        ],
      },
    ],
  },
  {
    weekday: "Friday",
    date: "November 20, 2026",
    groups: [
      {
        heading: "Documentation",
        lines: [
          <>Interface preferences layer added to the docs shell. Appearance and type choices persist per visitor and follow system settings.</>,
          <>Foundation and component pages aligned against their source, so the docs describe what ships, not what was planned.</>,
        ],
      },
    ],
  },
  {
    weekday: "Wednesday",
    date: "November 18, 2026",
    groups: [
      {
        heading: "Systems",
        lines: [
          <>Six sector directions introduced as labeled proposals, with live interface specimens instead of palette strips.</>,
        ],
      },
      {
        heading: "Implementation",
        lines: [
          <>
            Scholarship application flow shipped as a worked example, built only from registry items in{" "}
            <Link href="/implementation/scholarship-application">Implementation</Link>.
          </>,
        ],
      },
    ],
  },
  {
    weekday: "Tuesday",
    date: "November 17, 2026",
    groups: [
      {
        heading: "Registry",
        lines: [
          <>The registry began. A build script generates installable items from source in this repository, and every item is smoke-installed into a fresh project before it ships.</>,
          <>
            The <Link href="/patterns/ph-address-input">address cascade pattern</Link> shipped with
            the rule that official codes below region level are never bundled or invented. The
            consumer supplies the data.
          </>,
          <>Government ID pattern followed, with per-type validation instead of one shared mask.</>,
        ],
      },
      {
        heading: "Agent context",
        lines: [
          <>SKILL.md arrived as the reusable agent package: install commands, the item map, and the fixed rules, kept in sync with the registry by the drift check.</>,
          <>Five research notes were ported and cross-linked. Tokens now trace back to written reasoning.</>,
        ],
      },
    ],
  },
  {
    weekday: "Monday",
    date: "November 16, 2026",
    groups: [
      {
        heading: "Direction",
        lines: [
          <>Project direction reset in one sitting. The site was rebuilt around a single docs shell, foundations pages grounded in the real token source, and the first components documented with live specimens.</>,
          <>Old phase-era work was retired from the branch and kept in history for reference. From here on, one source of truth per artifact.</>,
        ],
      },
    ],
  },
];

export default function ChangelogPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="Changelog"
      lede="What changed in the registry and the docs, newest first. Major updates only. Minor fixes land without an entry."
    >
      <Diagram
        idPrefix="changelog-timeline"
        label="Diagram: seven milestones. November 16 direction reset, November 17 registry begins, November 26 registry expands, December 13 systems flagship, December 19 release preparation, December 22 Introduction section, December 28 public readiness."
        caption="There are no tagged releases yet. Entries are dated by when the change reached the site and the registry, and only the changes a builder would feel get a line here."
        source={`flowchart TB
  subgraph row1[ ]
    direction LR
    A["Nov 16: Direction reset"] --> B["Nov 17: Registry begins"] --> C["Nov 26: Registry expands"] --> D["Dec 13: Systems flagship"]
  end
  subgraph row2[ ]
    direction RL
    E["Dec 19: Release prep"] --> F["Dec 22: Introduction"] --> G["Dec 28: Public readiness"]
  end
  D --> E
  classDef row fill:transparent,stroke:transparent,color:transparent
  class row1,row2 row`}
        narrowSource={`flowchart TB
  A["Nov 16: Direction reset"] --> B["Nov 17: Registry begins"]
  B --> C["Nov 26: Registry expands"]
  C --> D["Dec 13: Systems flagship"]
  D --> E["Dec 19: Release prep"]
  E --> F["Dec 22: Introduction"]
  F --> G["Dec 28: Public readiness"]`}
      />

      <div className="not-typeset mt-10 flex flex-col gap-12">
        {ENTRIES.map((entry) => (
          <section key={entry.date} className="grid gap-3 sm:grid-cols-[180px_1fr] sm:gap-8">
            <div>
              <div className="sm:sticky sm:top-8">
                <p className="m-0 text-[15px] font-medium leading-6 text-neutral-400 dark:text-neutral-500">
                  {entry.weekday}
                </p>
                <p className="m-0 text-[15px] font-semibold leading-6 text-neutral-900 dark:text-neutral-100">
                  {entry.date.replace(", 2026", "")}
                  <span className="sr-only">, 2026</span>
                </p>
                <p className="m-0 font-mono text-[11px] leading-5 text-neutral-400 dark:text-neutral-500">2026</p>
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-6">
              {entry.groups.map((group) => (
                <div key={group.heading}>
                  <h2 className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
                    {group.heading}
                  </h2>
                  <ul className="m-0 mt-2 flex list-none flex-col gap-2 p-0">
                    {group.lines.map((line, i) => (
                      <li
                        key={i}
                        className="relative pl-4 text-[13px] leading-6 text-neutral-600 before:absolute before:left-0 before:top-[9px] before:size-1 before:bg-neutral-400 dark:text-neutral-400 dark:before:bg-neutral-600"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 border-t border-neutral-200 pt-5 text-[12px] leading-5 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        This page summarizes CHANGELOG.md in the repository. Registry items are documented on their
        own component pages. When a change can break an existing install, it will say so here first.
      </p>
    </DocsArticle>
  );
}
