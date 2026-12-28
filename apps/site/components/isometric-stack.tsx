/**
 * Isometric stack figure: the taxonomy as five slabs. Foundations at the
 * base, Showcase ideas at the top. Pure SVG polygons with theme tokens; the
 * legend beside it carries the same information in text, so the figure is
 * never the only way to read the stack.
 */
const LAYERS = [
  { name: "Showcase", note: "Concepts the community wants built", fill: "var(--ph-sun)" },
  { name: "Systems", note: "OP PH today; SSS and more coming", fill: "var(--ph-cobalt-500)" },
  { name: "Patterns", note: "Address, IDs, receipts, service flows", fill: "var(--ph-crimson-500)" },
  { name: "Components", note: "Copy-in React, registry-shipped", fill: "var(--fluid-accent)" },
  { name: "Foundations", note: "Color, type, spacing, motion, a11y", fill: "var(--surface-3)" },
] as const;

// Isometric slab geometry: top rhombus + left/right faces, stacked upward.
const W = 320;
const TOP_H = 56; // rhombus height
const FACE_H = 26;
const STEP_Y = 44;
const X0 = 80;
const Y0 = 30;

function slab(index: number) {
  const y = Y0 + index * STEP_Y;
  const cx = X0 + W / 2;
  const top = [
    `${cx},${y}`,
    `${cx + W / 2},${y + TOP_H / 2}`,
    `${cx},${y + TOP_H}`,
    `${cx - W / 2},${y + TOP_H / 2}`,
  ].join(" ");
  const left = [
    `${cx - W / 2},${y + TOP_H / 2}`,
    `${cx},${y + TOP_H}`,
    `${cx},${y + TOP_H + FACE_H}`,
    `${cx - W / 2},${y + TOP_H / 2 + FACE_H}`,
  ].join(" ");
  const right = [
    `${cx},${y + TOP_H}`,
    `${cx + W / 2},${y + TOP_H / 2}`,
    `${cx + W / 2},${y + TOP_H / 2 + FACE_H}`,
    `${cx},${y + TOP_H + FACE_H}`,
  ].join(" ");
  return { top, left, right };
}

export function IsometricStack() {
  const height = Y0 + (LAYERS.length - 1) * STEP_Y + TOP_H + FACE_H + 16;
  return (
    <figure className="m-0 flex flex-col gap-6 sm:flex-row sm:items-center">
      <svg
        viewBox={`0 0 560 ${height}`}
        className="w-full max-w-[340px] shrink-0"
        role="img"
        aria-label="Isometric stack of five layers, from Foundations at the base to Showcase at the top"
      >
        {LAYERS.map((layer, rev) => {
          const index = LAYERS.length - 1 - rev;
          const { top, left, right } = slab(index);
          return (
            <g key={layer.name} stroke="var(--border)" strokeWidth="1">
              <polygon points={left} fill={layer.fill} opacity="0.55" />
              <polygon points={right} fill={layer.fill} opacity="0.8" />
              <polygon points={top} fill={layer.fill} />
            </g>
          );
        })}
      </svg>
      <figcaption>
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {LAYERS.map((layer) => (
            <li key={layer.name} className="flex items-baseline gap-2.5">
              <span
                aria-hidden
                className="size-2.5 shrink-0 translate-y-[-1px] rounded-[3px] border border-[var(--border)]"
                style={{ background: layer.fill }}
              />
              <span className="text-[13px] leading-5">
                <strong className="font-semibold text-neutral-900 dark:text-neutral-50">{layer.name}</strong>{" "}
                <span className="text-neutral-500 dark:text-neutral-400">{layer.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
