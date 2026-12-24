import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="max-w-[760px]">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
        >
          ACCESSIBILITY
        </p>
        <h1 data-op-display className="op-display-page mt-4">
          Accessibility.
        </h1>
        <div data-op-reading className="mt-6 flex flex-col gap-4">
          <p>
            This site is built on the Pilipinas Interface foundations. Focus
            outlines, text contrast and reduced-motion behaviour come from
            those foundations.
          </p>
          <p>
            Text colours meet WCAG AA on the paper ground. Graphite body text
            passes at 4.53 to 1 or better. Control outlines use a darker line
            so they stay visible without focus.
          </p>
          <p>
            Motion is part of the interface. Buttons answer a press, menus
            animate on the shared springs, and both stop under
            prefers-reduced-motion.
          </p>
          <p>
            Not yet verified. Keyboard walkthroughs, screen reader testing
            and text resize have not been completed on this site. No
            conformance level is claimed.
          </p>
          <p>
            The Malacañang photograph on the home page is by Patrick Roque,
            licensed under{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              CC BY-SA 4.0
            </a>
            .
          </p>
        </div>
        <p className="mt-8">
          <Link
            href="/search"
            className="text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            Search the site →
          </Link>
        </p>
      </div>
    </main>
  );
}
