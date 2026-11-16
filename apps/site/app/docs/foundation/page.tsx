import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Surfaces, Type & Motion",
};

export default function FoundationPage() {
  return (
    <article className="typeset max-w-2xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">Foundation</p>
      <h1>Surfaces, Type &amp; Motion</h1>
      <p>
        Pilipinas Interface builds on one system: the Fluid Functionalism layer — springs, surfaces,
        a two-step size ladder, and six type roles — tuned for interfaces that feel alive instead of
        static.
      </p>

      <h2>Surfaces</h2>
      <p>
        Eight surface levels carry elevation, not decoration. Content sits low; popups sit high.
        In light mode, surfaces separate with soft shadows; in dark mode, edges carry the depth.
      </p>
      <div className="not-prose my-4 grid max-w-md grid-cols-4 gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div
            key={n}
            className="rounded-md border border-neutral-200/60 p-3 text-center text-[11px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400"
            style={{ background: `var(--surface-${n})`, boxShadow: `var(--shadow-${n})` }}
          >
            S{n}
          </div>
        ))}
      </div>

      <h2>Type</h2>
      <p>
        Six roles on one ladder — display, title, subtitle, body, caption, micro — with a paired
        compact step. Labels animate between weights using the Inter variable font&apos;s opsz axis,
        so emphasis never causes layout shift.
      </p>

      <h2>Motion</h2>
      <p>
        Three spring speeds, fluid hover that glides between items, and fast exits. Motion always
        explains state — nothing moves for decoration. Reduced-motion settings are respected
        automatically.
      </p>
    </article>
  );
}
