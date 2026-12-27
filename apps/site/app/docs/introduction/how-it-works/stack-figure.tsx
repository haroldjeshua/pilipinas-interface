import type { ReactNode } from "react";

type Layer = {
  name: string;
  note: string;
  items: string[];
  accent: string;
  top: string;
  right: string;
  front: string;
  z1: number;
  labelAnchor: [number, number];
};

// Isometric paper sheets (spaced apart, southwest-to-northeast).
// Projection: sx=(y-x)*cos30, sy=(x+y)*sin30 - z
// Local sheet coords: u = depth (down-left), v = width (down-right).
// Each sheet is 150 (depth) x 240 (width), 5px thick, 56px gap.
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

function iso(u: number, v: number, z: number): [number, number] {
  return [(v - u) * COS, (u + v) * SIN - z];
}

const LAYERS: Layer[] = [
  {
    name: "Systems",
    note: "A sector voice, built on the same base",
    items: ["OP PH study"],
    accent: "var(--fluid-accent)",
    top: "M 0.00 -5.00 L -129.90 70.00 L 77.94 190.00 L 207.85 115.00 Z",
    right: "M 0.00 -5.00 L 207.85 115.00 L 207.85 120.00 L 0.00 0.00 Z",
    front: "M 207.85 115.00 L 77.94 190.00 L 77.94 195.00 L 207.85 120.00 Z",
    z1: 5,
    labelAnchor: [162.12, 88.6],
  },
  {
    name: "Patterns",
    note: "Solved flows for recurring PH contexts",
    items: ["PH address, gov ID, receipts"],
    accent: "var(--fluid-accent)",
    top: "M 0.00 -66.00 L -129.90 9.00 L 77.94 129.00 L 207.85 54.00 Z",
    right: "M 0.00 -66.00 L 207.85 54.00 L 207.85 59.00 L 0.00 -61.00 Z",
    front: "M 207.85 54.00 L 77.94 129.00 L 77.94 134.00 L 207.85 59.00 Z",
    z1: 66,
    labelAnchor: [162.12, 27.6],
  },
  {
    name: "Components",
    note: "Copy-in UI with behavior and states",
    items: ["Button, Field, Dialog, Table"],
    accent: "var(--fluid-accent)",
    top: "M 0.00 -127.00 L -129.90 -52.00 L 77.94 68.00 L 207.85 -7.00 Z",
    right: "M 0.00 -127.00 L 207.85 -7.00 L 207.85 -2.00 L 0.00 -122.00 Z",
    front: "M 207.85 -7.00 L 77.94 68.00 L 77.94 73.00 L 207.85 -2.00 Z",
    z1: 127,
    labelAnchor: [162.12, -33.4],
  },
  {
    name: "Foundations",
    note: "Shared decisions for every screen",
    items: ["Color, type, spacing, accessibility"],
    accent: "var(--fluid-accent)",
    top: "M 0.00 -188.00 L -129.90 -113.00 L 77.94 7.00 L 207.85 -68.00 Z",
    right: "M 0.00 -188.00 L 207.85 -68.00 L 207.85 -63.00 L 0.00 -183.00 Z",
    front: "M 207.85 -68.00 L 77.94 7.00 L 77.94 12.00 L 207.85 -63.00 Z",
    z1: 188,
    labelAnchor: [162.12, -94.4],
  },
];

// Matrix mapping local (uiX, uiY) to the top face in screen coords.
// uiX goes along the sheet width (down-right / v direction).
// uiY goes along the sheet depth (down-left / u direction).
function faceMatrix(z: number) {
  const [ox, oy] = iso(0, 0, z);
  return `matrix(${COS.toFixed(6)} ${SIN.toFixed(6)} ${(-COS).toFixed(6)} ${SIN.toFixed(6)} ${ox.toFixed(2)} ${oy.toFixed(2)})`;
}

function FoundationsUI() {
  return (
    <g>
      <rect x="18" y="18" width="204" height="114" rx="6" fill="var(--surface-0)" stroke="var(--border)" />
      <text x="30" y="38" fontSize="8" fontFamily="var(--font-mono)" fill="var(--muted-foreground)">--surface-3</text>
      <rect x="30" y="46" width="22" height="14" rx="3" fill="var(--surface-2)" stroke="var(--border)" />
      <rect x="56" y="46" width="22" height="14" rx="3" fill="var(--surface-3)" stroke="var(--border)" />
      <rect x="82" y="46" width="22" height="14" rx="3" fill="var(--surface-4)" stroke="var(--border)" />
      <rect x="108" y="46" width="22" height="14" rx="3" fill="var(--fluid-accent)" />
      <text x="30" y="82" fontSize="18" fontFamily="var(--font-sans)" fill="var(--foreground)" fontWeight="600">Aa</text>
      <text x="72" y="76" fontSize="8" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Display</text>
      <text x="72" y="88" fontSize="7" fontFamily="var(--font-mono)" fill="var(--muted-foreground)">--fs-heading</text>
      <text x="30" y="108" fontSize="7" fontFamily="var(--font-mono)" fill="var(--muted-foreground)">spacing · radius · motion</text>
      <rect x="30" y="116" width="12" height="7" rx="2" fill="var(--surface-3)" stroke="var(--border)" />
      <rect x="46" y="116" width="12" height="7" rx="3.5" fill="var(--surface-3)" stroke="var(--border)" />
      <rect x="62" y="116" width="12" height="7" rx="3.5" fill="var(--surface-3)" stroke="var(--border)" />
      <rect x="150" y="30" width="58" height="84" rx="6" fill="var(--surface-2)" stroke="var(--border)" />
      <text x="158" y="46" fontSize="6.5" fontFamily="var(--font-mono)" fill="var(--muted-foreground)">A11y</text>
      <circle cx="164" cy="62" r="5" fill="none" stroke="var(--focus-ring, #6B97FF)" strokeWidth="1.5" />
      <circle cx="164" cy="62" r="1.5" fill="var(--fluid-accent)" />
      <text x="174" y="64" fontSize="6" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">focus</text>
      <text x="158" y="84" fontSize="7" fontFamily="var(--font-mono)" fill="var(--foreground)">4.5:1</text>
      <text x="158" y="96" fontSize="5.5" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">contrast</text>
    </g>
  );
}

function ComponentsUI() {
  return (
    <g>
      <rect x="18" y="18" width="204" height="114" rx="6" fill="var(--surface-0)" stroke="var(--border)" />
      <text x="30" y="38" fontSize="7" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Barangay</text>
      <rect x="30" y="44" width="110" height="20" rx="5" fill="var(--surface-1)" stroke="var(--border)" />
      <text x="38" y="57" fontSize="8" fontFamily="var(--font-sans)" fill="var(--foreground)">San Antonio</text>
      <rect x="148" y="44" width="56" height="20" rx="6" fill="var(--fluid-accent)" />
      <text x="162" y="57" fontSize="8" fontFamily="var(--font-sans)" fill="var(--fluid-accent-ink)" fontWeight="500">Submit</text>
      <rect x="30" y="76" width="174" height="1" fill="var(--border)" />
      <rect x="30" y="86" width="10" height="10" rx="3" fill="var(--fluid-accent)" />
      <path d="M32.5 91 L35 93.5 L38 89.5" fill="none" stroke="var(--fluid-accent-ink)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="46" y="94" fontSize="7.5" fontFamily="var(--font-sans)" fill="var(--foreground)">I confirm the details</text>
      <rect x="30" y="106" width="68" height="16" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
      <circle cx="39" cy="114" r="2.5" fill="var(--success)" />
      <text x="46" y="116.5" fontSize="6.5" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Copied</text>
    </g>
  );
}

function PatternsUI() {
  return (
    <g>
      <rect x="18" y="18" width="204" height="114" rx="6" fill="var(--surface-0)" stroke="var(--border)" />
      <text x="30" y="36" fontSize="7" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Rehiyon</text>
      <rect x="30" y="40" width="174" height="18" rx="5" fill="var(--surface-1)" stroke="var(--border)" />
      <text x="38" y="52" fontSize="7.5" fontFamily="var(--font-sans)" fill="var(--foreground)">National Capital Region</text>
      <path d="M189 49 L194 53 L199 49" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="30" y="72" fontSize="7" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Lungsod / Bayan</text>
      <rect x="30" y="76" width="174" height="18" rx="5" fill="var(--surface-1)" stroke="var(--border)" />
      <text x="38" y="88" fontSize="7.5" fontFamily="var(--font-sans)" fill="var(--foreground)">Quezon City</text>
      <path d="M189 85 L194 89 L199 85" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="30" y="108" fontSize="7" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Barangay</text>
      <rect x="30" y="112" width="174" height="18" rx="5" fill="var(--surface-1)" stroke="var(--border)" />
      <text x="38" y="124" fontSize="7.5" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Piliin ang barangay</text>
      <path d="M189 121 L194 125 L199 121" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function SystemsUI() {
  return (
    <g>
      <rect x="18" y="18" width="204" height="114" rx="6" fill="var(--surface-0)" stroke="var(--border)" />
      <rect x="18" y="18" width="204" height="28" rx="6" fill="var(--surface-2)" />
      <rect x="18" y="38" width="204" height="8" fill="var(--surface-2)" />
      <circle cx="34" cy="32" r="7" fill="var(--fluid-accent)" opacity="0.18" stroke="var(--fluid-accent)" strokeWidth="0.8" />
      <text x="31" y="34.5" fontSize="6" fontFamily="var(--font-sans)" fill="var(--fluid-accent)" fontWeight="700">OP</text>
      <text x="48" y="34" fontSize="7.5" fontFamily="var(--font-sans)" fill="var(--foreground)" fontWeight="600">Office of the President</text>
      <text x="30" y="66" fontSize="13" fontFamily="var(--font-serif, Georgia, serif)" fill="var(--foreground)">One voice, one system.</text>
      <text x="30" y="84" fontSize="7" fontFamily="var(--font-sans)" fill="var(--muted-foreground)">Same base. Sector register. Declared deltas.</text>
      <rect x="30" y="98" width="44" height="16" rx="5" fill="var(--fluid-accent)" />
      <text x="40" y="108.5" fontSize="6.5" fontFamily="var(--font-sans)" fill="var(--fluid-accent-ink)">Explore</text>
      <rect x="80" y="98" width="44" height="16" rx="5" fill="none" stroke="var(--border)" />
      <text x="90" y="108.5" fontSize="6.5" fontFamily="var(--font-sans)" fill="var(--foreground)">Tokens</text>
    </g>
  );
}

const UI_BY_NAME: Record<string, () => ReactNode> = {
  Foundations: FoundationsUI,
  Components: ComponentsUI,
  Patterns: PatternsUI,
  Systems: SystemsUI,
};


export function StackFigure() {
  return (
    <figure className="not-typeset my-10">
      <div className="overflow-x-auto rounded-2xl border border-border bg-surface-1 px-4 py-8 sm:px-8">
        <svg
          viewBox="-160 -215 660 440"
          role="img"
          aria-label="Isometric stack showing the four Pilipinas Interface layers: foundations, components, patterns, and systems"
          className="mx-auto block h-auto w-full max-w-[860px]"
        >
          {LAYERS.map((layer, index) => {
            const [ax, ay] = layer.labelAnchor;
            const lx = 250;
            const ly = ay;
            const UI = UI_BY_NAME[layer.name];
            // Grayscale sheets from the surface scale only. Accent color
            // stays inside the faux UI (buttons, focus, checks), where it
            // belongs, so the interface accent proportion is preserved.
            const topFill = "var(--surface-0)";
            return (
              <g key={layer.name}>
                <g>
                  <path d={layer.top} fill={topFill} stroke="var(--border)" strokeWidth="1" />
                </g>
                <g transform={faceMatrix(layer.z1)}>
                  <UI />
                </g>

                <circle cx={ax} cy={ay} r="2" fill={layer.accent} />
                <line
                  x1={ax + 5}
                  y1={ay}
                  x2={lx - 8}
                  y2={ly}
                  stroke="var(--muted-foreground)"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeDasharray="0.1 4"
                />
                <circle cx={lx - 6} cy={ly} r="1.2" fill={layer.accent} opacity="0.6" />
                <text x={lx} y={ly - 6} fill="var(--foreground)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
                  {layer.name}
                </text>
                <text x={lx} y={ly + 10} fill="var(--muted-foreground)" fontSize="10" fontFamily="var(--font-sans)">
                  {layer.note}
                </text>
                <text x={lx} y={ly + 26} fill="var(--muted-foreground)" fontSize="9" fontFamily="var(--font-mono)" opacity="0.85">
                  {layer.items[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-3 text-caption leading-5 text-muted-foreground">
        Four layers, one direction. Foundations decide once; components carry behavior; patterns
        solve recurring situations; systems give a sector its own voice.
      </figcaption>
    </figure>
  );
}
