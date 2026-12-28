import Link from "next/link";
import { LogoMark } from "@/components/site-header";
import { GithubMark } from "@/components/github-mark";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Docs", href: "/docs/introduction" },
      { label: "Systems", href: "/systems" },
      { label: "Patterns", href: "/patterns" },
      { label: "Implementation", href: "/implementation" },
      { label: "Showcase", href: "/showcase" },
      { label: "Research", href: "/research" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Contribute", href: "/contribute" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Registry", href: "/docs/registry" },
      { label: "Skills", href: "/docs/resources/skills" },
      { label: "Changelog", href: "/docs/changelog" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Create a System study", href: "/systems/contribute" },
      { label: "Foundations", href: "/docs/foundations/colors" },
      { label: "Components", href: "/docs/components" },
      { label: "Installation", href: "/docs/foundations/installation" },
    ],
  },
] as const;

/**
 * Site footer for non-Docs routes (SiteShell only; Docs keeps DocsShell).
 * Centered link group, then the wordmark set large at natural glyph
 * width, the short tagline beneath it, and a provenance line adapted
 * from the classic government footer: where it started on the left,
 * the repository on the right. The copyright row closes the footer
 * and carries the licence line. The wordmark is an SVG text centered
 * in a viewBox tall enough for the descender in "Pilipinas", sized
 * to span the container without stretching the glyphs.
 */
export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-[var(--foreground)] text-[var(--background)]">
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-10">
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={`Footer, ${column.title}`} className="w-44">
              <h2 className="m-0 font-mono text-[10px] font-medium uppercase tracking-[0.16em] opacity-50">
                {column.title}
              </h2>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] leading-5 opacity-80 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div aria-hidden className="mt-16 sm:mt-20">
          <svg
            viewBox="0 0 1200 190"
            className="block h-auto w-full select-none"
            preserveAspectRatio="xMidYMid meet"
            focusable="false"
          >
            <text
              x="600"
              y="150"
              textAnchor="middle"
              fontSize="140"
              fontWeight="500"
              letterSpacing="-2"
              fill="var(--background)"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Pilipinas{" "}
              <tspan fill="transparent" stroke="var(--background)" strokeWidth="1.5">
                Interface
              </tspan>
            </text>
          </svg>
        </div>

        <p className="mx-auto mb-0 mt-10 max-w-[48ch] text-center text-[13px] leading-5 opacity-70">
          A Philippines-first design and implementation system for Filipino builders and
          small teams.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 pb-12 text-center text-[12px] leading-5 sm:flex-row sm:justify-center sm:gap-x-14">
          <p className="m-0 inline-flex items-center gap-2.5 opacity-80">
            <LogoMark size={18} />
            <span>
              Initiated by{" "}
              <a
                href="https://harv.computer"
                target="_blank"
                rel="noreferrer"
                className="font-medium underline-offset-4 outline-none transition-opacity hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                harv
              </a>{" "}
              in Bicol, Philippines
            </span>
          </p>
          <a
            href="https://github.com/haroldjeshua/pilipinas-interface"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 opacity-80 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <GithubMark size={15} />
            haroldjeshua/pilipinas-interface
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[color-mix(in_oklab,var(--background)_18%,transparent)] py-5 text-[12px] leading-5 opacity-70">
          <p className="m-0">© 2026 Pilipinas Interface</p>
          <p className="m-0">Open source under the MIT License</p>
        </div>
      </div>
    </footer>
  );
}
