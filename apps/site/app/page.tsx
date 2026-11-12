import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { HomePageLayout } from "@/components/home-layout";
import Logo from "@/components/logo";

const surfaces = [
  ["Base", "var(--ph-surface-base)"],
  ["Subtle", "var(--ph-surface-subtle)"],
  ["Muted", "var(--ph-surface-muted)"],
  ["Overlay", "var(--ph-surface-overlay)"],
] as const;

export default function Home() {
  return (
    <HomePageLayout>
      <div
        id="main-content"
        tabIndex={-1}
        className="w-full min-w-0 max-w-[100vw] flex-1 overflow-x-clip outline-none"
      >
        <section className="box-border mx-auto grid min-h-[calc(100svh-3.5rem)] w-screen max-w-[100vw] grid-cols-[minmax(0,1fr)] items-center gap-14 px-6 py-16 lg:max-w-[1380px] lg:grid-cols-[minmax(0,1fr)_minmax(26rem,0.78fr)] lg:px-12 xl:px-16">
          <div className="w-[calc(100vw-3rem)] min-w-0 max-w-2xl lg:w-auto">
            <div className="mb-10 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[var(--site-ink-secondary)]">
              <Logo width={32} height={32} className="text-[var(--site-ink)]" aria-hidden="true" />
              Design and frontend foundations
            </div>

            <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ph-brand-default)] dark:text-[var(--color-fd-primary)]">
              Pilipinas Interface
            </p>
            <h1 className="max-w-[11ch] font-heading text-[3.2rem] font-medium leading-[0.94] tracking-[-0.045em] text-balance sm:text-7xl lg:text-[5.5rem]">
              Useful foundations for software built in the Philippines.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-pretty text-[var(--site-ink-secondary)] sm:text-lg sm:leading-8">
              A small, open-source theme foundation with a verified package contract and clear
              adoption boundaries.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--site-ink)] px-5 text-sm font-medium text-[var(--site-paper-raised)] transition-[background-color,transform] hover:bg-[var(--ph-brand-default)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ph-border-focus)]"
              >
                Read the docs
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/docs/themes"
                className="inline-flex min-h-11 items-center rounded-sm border border-[var(--site-line)] bg-[var(--site-paper-raised)] px-5 text-sm font-medium transition-[background-color,transform] hover:bg-[var(--site-paper-muted)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ph-border-focus)]"
              >
                See themes
              </Link>
            </div>
          </div>

          <div className="mx-auto w-[calc(100vw-3rem)] min-w-0 max-w-lg lg:mx-0 lg:w-full lg:justify-self-end">
            <div className="border border-[var(--site-line)] bg-[var(--site-paper-raised)]">
              <div className="flex items-center justify-between border-b border-[var(--site-line)] px-5 py-3">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.13em] text-[var(--site-ink-secondary)]">
                  Current foundation / 01
                </span>
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-1.5 rounded-full bg-[var(--ph-blue-500)]" />
                  <span className="size-1.5 rounded-full bg-[var(--ph-red-500)]" />
                  <span className="size-1.5 rounded-full bg-[var(--ph-yellow-500)]" />
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <p className="font-heading text-3xl font-medium leading-none tracking-[-0.025em]">
                  Semantic surfaces
                </p>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--site-ink-secondary)]">
                  Four implemented roles for layering an interface without replacing its visual
                  system.
                </p>

                <div className="mt-8 grid grid-cols-2 border-s border-t border-[var(--site-line)] sm:grid-cols-4">
                  {surfaces.map(([name, value], index) => (
                    <div key={name} className="border-e border-b border-[var(--site-line)] p-2.5">
                      <div
                        className="aspect-square border border-black/10 dark:border-white/10"
                        style={{ background: value }}
                      />
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium">{name}</span>
                        <span className="font-mono text-[0.6rem] text-[var(--site-ink-tertiary)]">
                          0{index}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-[auto_1fr] gap-4 border-t border-dotted border-[var(--site-line)] pt-5">
                  <span className="h-full w-1 bg-[linear-gradient(to_bottom,var(--ph-blue-500)_0_33%,var(--ph-red-500)_33%_66%,var(--ph-yellow-500)_66%)]" />
                  <p className="text-sm leading-6 text-[var(--site-ink-secondary)]">
                    Start with what exists. Add one useful thing at a time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </HomePageLayout>
  );
}
