import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@/components/ui/alert";
import { ColorPalette } from "./color-palette";
import { AccentPreview } from "./accent-preview";

export const metadata: Metadata = {
  title: "Colors",
};

const tokenLabel: React.CSSProperties = { color: "var(--muted-foreground)" };

function TokenRows({ rows }: { rows: [string, string, (string | undefined)?][] }) {
  return (
    <div className="not-typeset my-3 overflow-hidden rounded-lg border border-border">
      {rows.map(([token, job, color], index) => (
        <div
          key={token}
          className="flex items-baseline justify-between gap-4 px-3 py-2 text-caption"
          style={index > 0 ? { borderTop: "1px solid var(--border)" } : undefined}
        >
          <span
            className="font-mono text-[11px] font-medium"
            style={color ? { color } : { color: "var(--foreground)" }}
          >
            {token}
          </span>
          <span className="text-right" style={tokenLabel}>{job}</span>
        </div>
      ))}
    </div>
  );
}

function Pair({
  outer,
  inner,
  label,
  misuse,
}: {
  outer: string;
  inner: string;
  label: string;
  misuse?: boolean;
}) {
  return (
    <figure className="flex flex-col items-center gap-2">
      <div
        className="relative flex size-24 items-center justify-center overflow-hidden rounded-full"
        style={{ background: outer }}
        aria-hidden
      >
        <div className="size-11 rounded-full" style={{ background: inner }} />
        {misuse && (
          <span
            className="absolute left-1/2 top-1/2 h-px w-[135%] -translate-x-1/2 -translate-y-1/2 rotate-45"
            style={{ background: "var(--muted-foreground)" }}
          />
        )}
      </div>
      <figcaption className="text-center font-mono text-[10px]" style={tokenLabel}>
        {label}
      </figcaption>
    </figure>
  );
}

export default function ColorsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Colors"
      lede="Semantic tokens for surfaces, ink and feedback. Swatches read the real values, so switching appearance or accent in the header changes them live."
    >
      <h2 id="palette">Palette</h2>
      <p>
        Click any tile to copy its color value in the format you pick below. The preview
        control switches the appearance preference used across the site.
      </p>
      <ColorPalette />

      <h2 id="surfaces">Surfaces</h2>
      <p>
        A field sits one step above its ground. If a field blends in, move the ground down a
        step, not the field up.
      </p>
      <div className="not-typeset my-4 rounded-xl border border-border p-3" style={{ background: "var(--surface-0)" }}>
        <div className="rounded-lg p-3" style={{ background: "var(--surface-1)" }}>
          <p className="font-mono text-[10px]" style={tokenLabel}>--surface-1 · page ground</p>
          <div className="mt-2 rounded-lg p-3" style={{ background: "var(--surface-2)" }}>
            <p className="font-mono text-[10px]" style={tokenLabel}>--surface-2 · subtle fill</p>
            <div
              className="mt-2 rounded-lg border p-3"
              style={{ background: "var(--surface-3)", borderColor: "var(--border)" }}
            >
              <p className="font-mono text-[10px]" style={tokenLabel}>--surface-3 · card</p>
              <div
                className="mt-2 flex items-center rounded-md border px-2.5 py-2 text-micro text-foreground"
                style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
              >
                Field on a card
              </div>
            </div>
          </div>
        </div>
      </div>
      <TokenRows
        rows={[
          ["--surface-0", "App shell ground, below the page"],
          ["--surface-1", "The page"],
          ["--surface-2", "Subtle fills and hover substrates"],
          ["--surface-3 to --surface-8", "Cards through modal, as elevation rises"],
        ]}
      />

      <h2 id="text-and-ink">Text and ink</h2>
      <div className="not-typeset my-4 rounded-xl border border-border bg-card p-4">
        <p className="text-body font-semibold text-foreground">Application received</p>
        <p className="mt-1 max-w-[52ch] text-body leading-6" style={tokenLabel}>
          Body copy sits in muted ink. Headings and values take the full foreground, so a scan
          lands on them first.
        </p>
        <div className="mt-3 flex items-center justify-between border-t pt-2.5" style={{ borderColor: "var(--border)" }}>
          <span className="font-mono text-[10px] tabular-nums" style={tokenLabel}>DEMO-2026-0847</span>
          <span className="text-caption text-muted-foreground">Submitted Nov 18</span>
        </div>
      </div>
      <TokenRows
        rows={[
          ["--foreground", "Headings and values"],
          ["--muted-foreground", "Body copy, meta and captions"],
          ["--border", "Lines and dividers"],
        ]}
      />
      <p>
        Foreground, muted and border derive from one warm neutral ramp, so they stay in family
        when appearance changes. Type scale and density preferences live on{" "}
        <a href="/docs/foundations/typography">Typography</a> and{" "}
        <a href="/docs/foundations/layout">Layout &amp; Spacing</a>.
      </p>

      <h2 id="strokes">Strokes</h2>
      <div className="not-typeset my-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { label: "subtle", style: { borderColor: "color-mix(in oklab, var(--border) 55%, transparent)" } },
          { label: "base", style: { borderColor: "var(--border)" } },
          { label: "strong", style: { borderColor: "var(--ring)" } },
          { label: "focus", style: { borderColor: "var(--focus-ring)", outline: "2px solid var(--focus-ring)", outlineOffset: 2 } },
        ].map((box) => (
          <div key={box.label} className="flex flex-col items-center gap-1.5">
            <span
              className="block h-16 w-full rounded-lg border bg-card"
              style={box.style}
              aria-hidden
            />
            <span className="font-mono text-[10px]" style={tokenLabel}>{box.label}</span>
          </div>
        ))}
      </div>
      <TokenRows
        rows={[
          ["--border", "Most rules, cards and table lines"],
          ["--ring", "Strong lines that must survive busy grounds"],
          ["--focus-ring", "The focus outline only. Never decoration"],
        ]}
      />

      <h2 id="brand">Brand</h2>
      <p>
        The accent never recolours status. It fills brand actions, marks selection, and draws
        the focus ring. Switch the scope and watch all three follow.
      </p>
      <AccentPreview />
      <TokenRows
        rows={[
          ["--fluid-accent / --fluid-accent-ink", "Interface accent pair. A scope declares both"],
          ["--system-accent / --system-accent-ink", "Sector theme pair, declared per system"],
          ["--ph-cobalt / --ph-crimson", "National steps mapped into the accent pair by a scope"],
        ]}
      />

      <h2 id="alerts">Alerts</h2>
      <p>One set per kind. Status tokens label short feedback, never paragraphs.</p>
      <div className="not-typeset my-4 flex flex-col gap-2.5">
        <Alert variant="destructive">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Payment could not be completed</AlertTitle>
            <AlertDescription>Check the reference number and try again.</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>The deadline is Friday</AlertTitle>
            <AlertDescription>Submit before 5 PM to keep your slot.</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert variant="success">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Application received</AlertTitle>
            <AlertDescription>Keep the reference number for follow-ups.</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert>
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Requirements updated</AlertTitle>
            <AlertDescription>One valid ID now covers both steps.</AlertDescription>
          </AlertContent>
        </Alert>
      </div>
      <TokenRows
        rows={[
          ["--destructive", "Irreversible or failed actions", "var(--destructive)"],
          ["--warning", "Deadlines and required attention", "var(--warning)"],
          ["--success", "Completed steps and confirmations", "var(--success)"],
          ["--info", "Neutral updates that are not feedback", "var(--info)"],
        ]}
      />

      <h2 id="national-colors">National colors</h2>
      <p>
        Cobalt, sun yellow and crimson from the flag, with reader-friendly ink, paper and
        white. Reference values only: no component reads them by default, and they hold in
        both appearances. Map a step into the accent pair when a document or collection
        genuinely calls for that reference. Sun, Paper and White carry ink text; the rest
        carry white.
      </p>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
          {[
            { name: "Cobalt", token: "--ph-cobalt", value: "oklch(0.456 0.206 264.1)", ink: false },
            { name: "Sun", token: "--ph-sun", value: "oklch(0.859 0.153 92.4)", ink: true },
            { name: "Crimson", token: "--ph-crimson", value: "oklch(0.513 0.187 14.1)", ink: false },
            { name: "Ink", token: "--ph-ink", value: "oklch(0.246 0.004 128.6)", ink: false },
            { name: "Paper", token: "--ph-paper", value: "oklch(0.964 0.010 93.6)", ink: true },
            { name: "White", token: "--ph-white", value: "oklch(1 0 89.9)", ink: true },
          ].map((color) => (
            <div key={color.token}>
              <div
                className="flex h-20 items-end justify-start border-b border-black/5 p-2 dark:border-white/10"
                style={{ backgroundColor: `var(${color.token})` }}
              >
                <span
                  className="font-mono text-[9px]"
                  style={{ color: color.ink ? "var(--ph-ink)" : "#FFFFFF" }}
                >
                  {color.value}
                </span>
              </div>
              <div className="p-2.5">
                <p className="text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">
                  {color.name}
                </p>
                <p className="mt-0.5 break-all font-mono text-[9px] text-neutral-400 dark:text-neutral-500">
                  {color.token}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2 id="national-shades">Shades</h2>
      <p>
        Each hue has a 12-step ramp from 50 to 1000 in OKLCH. Steps hold the hue and vary
        lightness, so a pale wash and a deep ink still read as the same color. Step 500 is
        the base token.
      </p>
      <div className="not-typeset my-4 space-y-4">
        {(["cobalt", "sun", "crimson"] as const).map((name) => (
          <div key={name}>
            <p className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">
              {name}
            </p>
            <div className="grid grid-cols-6 gap-1 sm:grid-cols-12">
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950, 1000].map((step) => (
                <div key={step} className="overflow-hidden rounded-md border border-black/5 dark:border-white/10">
                  <div className="h-10" style={{ backgroundColor: `var(--ph-${name}-${step})` }} />
                  <p className="bg-white px-1 py-1 text-center font-mono text-[9px] text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400">
                    {step}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-1 font-mono text-[9px] text-neutral-400">--ph-{name}-50 … --ph-{name}-1000</p>
          </div>
        ))}
      </div>

      <h2 id="proportion">Proportion</h2>
      <p>Aim for this split. Ground and card do most of the work; accent earns attention by staying rare.</p>
      <div className="not-typeset my-4">
        <div className="flex h-14 overflow-hidden rounded-xl border border-border">
          <div style={{ width: "55%", background: "var(--surface-1)" }} />
          <div style={{ width: "25%", background: "var(--surface-3)" }} />
          <div style={{ width: "12%", background: "var(--selected)" }} />
          <div style={{ width: "8%", background: "var(--fluid-accent)" }} />
        </div>
        {/* Same 55/25/12/8 track as the bar, so each label starts under its segment. */}
        <div
          className="mt-2 grid pl-px text-micro"
          style={{ ...tokenLabel, gridTemplateColumns: "55fr 25fr 12fr 8fr" }}
        >
          <span>Page ground · 55%</span>
          <span>Cards · 25%</span>
          <span>Washes · 12%</span>
          <span>Accent + status · 8%</span>
        </div>
      </div>

      <h2 id="combinations">Combinations</h2>
      <p>
        Pairs work inside one family, or a national color on ink or paper. If two colors sit at
        nearly the same lightness, the pair fails. Rings show large shapes; small text still
        needs its own contrast check.
      </p>
      <div className="not-typeset my-4 grid grid-cols-3 gap-4 sm:grid-cols-5">
        <Pair outer="var(--ph-paper)" inner="var(--ph-cobalt-500)" label="Cobalt on Paper" />
        <Pair outer="var(--ph-cobalt-600)" inner="var(--ph-paper)" label="Paper on Cobalt" />
        <Pair outer="var(--ph-paper)" inner="var(--ph-crimson-500)" label="Crimson on Paper" />
        <Pair outer="var(--ph-ink)" inner="var(--ph-sun)" label="Sun on Ink" />
        <Pair outer="var(--ph-sun)" inner="var(--ph-ink)" label="Ink on Sun" />
      </div>
      <div className="not-typeset my-4 grid grid-cols-3 gap-4 sm:max-w-[60%]">
        <Pair outer="var(--ph-paper)" inner="var(--ph-sun)" label="Sun on Paper" misuse />
        <Pair outer="var(--ph-cobalt-500)" inner="var(--ph-crimson-500)" label="Cobalt on Crimson" misuse />
        <Pair outer="var(--ph-cobalt-300)" inner="var(--ph-cobalt-500)" label="Cobalt steps together" misuse />
      </div>

      <h2 id="layers">Which token to use</h2>
      <ul>
        <li>
          <strong>Semantic roles first.</strong> <code>--background</code>,{" "}
          <code>--foreground</code>, <code>--border</code>, washes, statuses,{" "}
          <code>--surface-*</code> and the accent pair. Values change with appearance; roles
          do not. Utilities such as <code>bg-surface-2</code> come from{" "}
          <code>@theme inline</code> in <code>globals.css</code>.
        </li>
        <li>
          <strong>Reference values second.</strong> The <code>--ph-*</code> ramps hold their
          color in both appearances. Map a step into a role; do not build components on the
          ramp.
        </li>
        <li>
          <strong>Private values stay private.</strong> <code>--btn-bg</code>,{" "}
          <code>--btn-red</code> and <code>--tint</code> belong to one component's painting.
          Read them in that component; do not set them from an app.
        </li>
      </ul>
      <p>
        Registry components read roles through <code>var(--token, fallback)</code>, so copied
        files still render before your theme emits every token. If a treatment needs a new
        role, add it to the stylesheet with light and dark values first.
      </p>

      <h2 id="exceptions">Where literal colors are deliberate</h2>
      <ul>
        <li>
          <strong>Badge.</strong> Eighteen fixed values. Solid mixes the hue into{" "}
          <code>--background</code> at 15% and keeps the label on{" "}
          <code>--foreground</code>, so status reads the same in both appearances.
        </li>
        <li>
          <strong>Destructive Button.</strong> A red wash with an inline fallback, so it
          resolves before your theme emits the red tokens.
        </li>
        <li>
          <strong>Status roles.</strong> Separate light and dark literals behind one semantic
          name. Use the role, never the literal.
        </li>
      </ul>

      <h2 id="avoid">Avoid</h2>
      <ul>
        <li>Do not fill primary buttons with the accent. It is a focus and selection color.</li>
        <li>Do not set body copy in a status hue. Status tokens label short feedback, not paragraphs.</li>
        <li>Do not stack a hover wash on a selected fill; the fills combine unpredictably across appearances.</li>
        <li>Do not use color alone to carry meaning. Keep the text label on every status and badge.</li>
      </ul>
    </DocsArticle>
  );
}
