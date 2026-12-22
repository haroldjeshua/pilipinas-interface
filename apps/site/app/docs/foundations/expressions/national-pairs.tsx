// National color pairs, shown in use. The Combinations section on Colors
// states which pairs pass; this block shows what they look like carrying real
// interface fragments, and what the failing pairs do to the same fragments.
// Reference only: an expression is opt-in, never the default skin.

const PASSING = [
  {
    ground: "var(--ph-paper)",
    ink: "var(--ph-cobalt-500)",
    label: "Cobalt on Paper",
    note: "Long-form reading, links, document headings.",
    ui: (
      <div className="flex flex-col gap-2">
        <p className="m-0 font-mono text-[9px] uppercase tracking-[0.14em] opacity-80">Barangay hall</p>
        <p className="m-0 font-display text-[19px] font-medium leading-tight">Certificate of residency</p>
        <span aria-hidden className="h-px w-full opacity-30" style={{ background: "currentColor" }} />
        <p className="m-0 text-[11px] leading-4 opacity-90">
          Bring one valid ID. Processing takes about ten minutes at the counter.
        </p>
        <p className="m-0 text-[11px] font-semibold underline underline-offset-2">Read the requirements</p>
      </div>
    ),
  },
  {
    ground: "var(--ph-cobalt-600)",
    ink: "var(--ph-paper)",
    label: "Paper on Cobalt",
    note: "Headers and banners that must announce themselves.",
    ui: (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.14em] opacity-80">Notice</p>
          <span className="rounded-full border px-2 py-0.5 font-mono text-[9px]" style={{ borderColor: "currentColor" }}>
            Dec 22
          </span>
        </div>
        <p className="m-0 font-display text-[19px] font-medium leading-tight">Office closes at 3 PM</p>
        <p className="m-0 text-[11px] leading-4 opacity-90">
          Counter services resume tomorrow at 8 AM. Online requests stay open.
        </p>
      </div>
    ),
  },
  {
    ground: "var(--ph-paper)",
    ink: "var(--ph-crimson-500)",
    label: "Crimson on Paper",
    note: "Errors and deadlines. Keep it to the affected line.",
    ui: (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full" style={{ background: "currentColor" }} />
          <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.08em]">Missing information</p>
        </div>
        <p className="m-0 text-[11px] leading-4 opacity-90">
          The birth date does not match the ID. Correct it before submitting.
        </p>
        <div className="flex h-7 items-center rounded-md border px-2 font-mono text-[10px]" style={{ borderColor: "currentColor" }}>
          1998-04-31
        </div>
      </div>
    ),
  },
  {
    ground: "var(--ph-ink)",
    ink: "var(--ph-sun)",
    label: "Sun on Ink",
    note: "One highlight on a dark ground, never body text.",
    ui: (
      <div className="flex flex-col gap-2">
        <p className="m-0 font-mono text-[9px] uppercase tracking-[0.14em] opacity-70">Amount due</p>
        <p className="m-0 font-display text-[24px] font-medium leading-none tabular-nums">₱1,240.00</p>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full" style={{ background: "color-mix(in srgb, currentColor 25%, transparent)" }}>
          <div className="h-full w-2/3 rounded-full" style={{ background: "currentColor" }} />
        </div>
        <p className="m-0 text-[10px] opacity-80">Paid by January 15 to avoid a surcharge.</p>
      </div>
    ),
  },
  {
    ground: "var(--ph-sun)",
    ink: "var(--ph-ink)",
    label: "Ink on Sun",
    note: "Short caution strips. Not a page ground.",
    ui: (
      <div className="flex flex-col gap-1.5">
        <p className="m-0 text-[11px] font-semibold">Check the reference number before paying.</p>
        <p className="m-0 font-mono text-[10px] opacity-80">REF-2026-08415 · PHP 1,240.00</p>
      </div>
    ),
  },
] as const;

const FAILING = [
  {
    ground: "var(--ph-paper)",
    ink: "var(--ph-sun)",
    label: "Sun on Paper",
    reason: "Both sit at high lightness. Yellow on near-white leaves the words almost no edge to read.",
  },
  {
    ground: "var(--ph-crimson-500)",
    ink: "var(--ph-cobalt-500)",
    label: "Cobalt on Crimson",
    reason: "Different hues, nearly equal lightness. Hue does not create contrast; the text melts into the ground.",
  },
  {
    ground: "var(--ph-cobalt-500)",
    ink: "var(--ph-cobalt-300)",
    label: "Two Cobalt steps",
    reason: "One family, adjacent steps. The distance between them is too small to separate text from its ground.",
  },
] as const;

function FailingFragment({ ground, ink }: { ground: string; ink: string }) {
  return (
    <div
      className="flex min-h-[96px] flex-col justify-center gap-2 rounded-xl p-4"
      style={{ background: ground, color: ink }}
    >
      <p className="m-0 font-display text-[16px] font-medium leading-tight">Office closes at 3 PM</p>
      <p className="m-0 text-[11px] leading-4">Counter services resume tomorrow at 8 AM.</p>
      <p className="m-0 font-mono text-[10px] underline underline-offset-2">REF-2026-08415</p>
    </div>
  );
}

export function NationalPairs() {
  return (
    <div className="not-typeset">
      <div className="my-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PASSING.map((pair) => (
          <div key={pair.label} className="flex flex-col">
            <div
              className="flex min-h-[168px] flex-col justify-between rounded-xl p-4 shadow-[var(--shadow-2)]"
              style={{ background: pair.ground, color: pair.ink }}
            >
              {pair.ui}
            </div>
            <p className="m-0 mt-2 text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">{pair.label}</p>
            <p className="m-0 mt-0.5 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">{pair.note}</p>
          </div>
        ))}
      </div>

      <h3 className="!mt-10">Pairs that fail, and why</h3>
      <p>
        Same fragment, same copy. Only the colors change. Nothing else about these cards is worse,
        which is the point: the pair alone decides whether the content survives.
      </p>
      <div className="my-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FAILING.map((pair) => (
          <div key={pair.label} className="flex flex-col">
            <div className="relative">
              <FailingFragment ground={pair.ground} ink={pair.ink} />
              <span
                aria-hidden
                className="absolute inset-0 overflow-hidden rounded-xl"
              >
                <span className="absolute left-1/2 top-1/2 h-px w-[140%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] bg-white/40 mix-blend-difference" />
              </span>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-3">
              <p className="m-0 text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">{pair.label}</p>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                Fails
              </span>
            </div>
            <p className="m-0 mt-0.5 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">{pair.reason}</p>
          </div>
        ))}
      </div>

      <p>
        Why it matters for people, not just swatches: contrast is a lightness difference, and these
        pairs have almost none, whatever the hue looks like on a good monitor. Body text in them
        falls below the 4.5:1 minimum, and several also below the 3:1 floor for large text and UI
        edges. For a low-vision reader, or anyone outdoors (the conditions documented in{" "}
        <a href="/research/02-contrast">Research 02</a>), the content is effectively absent. A pair
        that only reads because the shape is huge is not a text pair, and a screen that looks
        finished on the designer's display can be blank on the phone in the sun. The floors and the
        reasoning live on <a href="/docs/foundations/accessibility">Accessibility</a>.
      </p>
    </div>
  );
}
