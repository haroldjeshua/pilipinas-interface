// The four stages from an expression to a System, each carried by a real study
// from gallery.tsx (Amihan, Narra, the Healthcare overlay, the National
// reference). Values are duplicated here on purpose: this file stays
// server-rendered, and importing palette data from the client gallery module
// would drag it into the server graph as client references.

type Motif = "lines" | "grid" | "wave" | "frames";

const STAGES: {
  label: string;
  role: string;
  state: string;
  study: string;
  descriptor: string;
  kind: string;
  motif: Motif;
  ground: string;
  ink: string;
  accent: string;
}[] = [
  {
    label: "Theme studies",
    role: "Colour and token research",
    state: "Retired · the three-layer rule remains",
    study: "Amihan",
    descriptor: "Northeast monsoon",
    kind: "study",
    motif: "lines",
    ground: "oklch(0.90 0.02 240)",
    ink: "oklch(0.20 0.04 260)",
    accent: "oklch(0.35 0.06 255)",
  },
  {
    label: "Cultural",
    role: "Nature and heritage palettes",
    state: "Reference · no shipped tokens",
    study: "Narra",
    descriptor: "National tree",
    kind: "study",
    motif: "grid",
    ground: "oklch(0.85 0.06 65)",
    ink: "oklch(0.35 0.08 50)",
    accent: "oklch(0.45 0.10 70)",
  },
  {
    label: "Sector",
    role: "Domain brand and status re-filing",
    state: "Reference · no registry items",
    study: "Healthcare",
    descriptor: "Clinics and records",
    kind: "overlay",
    motif: "wave",
    ground: "oklch(0.953 0.050 181)",
    ink: "oklch(0.50 0.12 200)",
    accent: "oklch(0.55 0.10 185)",
  },
  {
    label: "Systems",
    role: "Tokens, tone, rules and scenes",
    state: "Six proposed directions",
    study: "National",
    descriptor: "The shared reference",
    kind: "base",
    motif: "frames",
    ground: "oklch(0.964 0.010 93.6)",
    ink: "oklch(0.246 0.004 128.6)",
    accent: "oklch(0.410 0.196 264.1)",
  },
];

/** Small motif glyph in the plate's corner: an echo of the study, not a wallpaper. */
function MotifGlyph({ kind, color }: { kind: Motif; color: string }) {
  const shared = {
    "aria-hidden": true,
    focusable: "false",
    viewBox: "0 0 44 28",
    className: "absolute right-3 top-3 h-7 w-11",
  } as const;
  if (kind === "lines") {
    return (
      <svg {...shared}>
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={2 + i * 5.5} y1={2} x2={2 + i * 5.5} y2={2 + 6 + (i % 3) * 6} stroke={color} strokeWidth={1.1} opacity={0.7} />
        ))}
      </svg>
    );
  }
  if (kind === "grid") {
    return (
      <svg {...shared}>
        {Array.from({ length: 4 * 6 }, (_, i) => (
          <rect
            key={i}
            x={2 + (i % 6) * 6.6}
            y={3 + Math.floor(i / 6) * 6.2}
            width={5}
            height={4.6}
            fill={color}
            opacity={0.25 + ((i * 7) % 5) / 9}
          />
        ))}
      </svg>
    );
  }
  if (kind === "wave") {
    return (
      <svg {...shared}>
        {Array.from({ length: 5 }, (_, i) => (
          <path
            key={i}
            d={`M2 ${5 + i * 4.6} q 5.5 -3 11 0 t 11 0 t 11 0 t 7 0`}
            fill="none"
            stroke={color}
            strokeWidth={1}
            opacity={0.65}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg {...shared}>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={12 - i * 5} y={8 - i * 3.5} width={20 + i * 10} height={12 + i * 7} rx={2 + i} fill="none" stroke={color} strokeWidth={1} opacity={0.7 - i * 0.15} />
      ))}
    </svg>
  );
}

export function ExpressionPipeline() {
  return (
    <div className="not-typeset my-6 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {STAGES.map((stage) => (
        <div key={stage.label} className="flex flex-col">
          <div
            className="relative flex h-36 flex-col overflow-hidden rounded-xl p-4"
            style={{ background: stage.ground, color: stage.ink }}
          >
            <MotifGlyph kind={stage.motif} color={stage.accent} />
            <p className="m-0 max-w-[75%] font-mono text-[9px] uppercase tracking-[0.14em] opacity-75">
              {stage.study}
            </p>
            <p className="m-0 mt-auto font-display text-[17px] font-medium leading-tight">
              {stage.descriptor}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span aria-hidden className="h-1 w-10 rounded-full" style={{ background: stage.accent }} />
              <span className="font-mono text-[9px] opacity-70">{stage.kind}</span>
            </div>
          </div>
          <p className="m-0 mt-3 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{stage.label}</p>
          <p className="m-0 mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{stage.role}</p>
          <p className="m-0 mt-1 font-mono text-[10px] leading-4 text-neutral-400 dark:text-neutral-500">{stage.state}</p>
        </div>
      ))}
    </div>
  );
}
