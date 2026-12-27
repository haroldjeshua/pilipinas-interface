"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

type Layer = {
  name: string;
  note: string;
  top: string;
  right: string;
  front: string;
  z1: number;
  labelAnchor: [number, number];
};

// Southwest-to-northeast isometric. uiX = width (down-right), uiY = depth (down-left).
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

function iso(u: number, v: number, z: number): [number, number] {
  return [(v - u) * COS, (u + v) * SIN - z];
}

function faceMatrix(z: number) {
  const [ox, oy] = iso(0, 0, z);
  return `matrix(${COS.toFixed(6)} ${SIN.toFixed(6)} ${(-COS).toFixed(6)} ${SIN.toFixed(6)} ${ox.toFixed(2)} ${oy.toFixed(2)})`;
}

// Flat sheets, one fill per layer, like a stack of paper. Only the top
// sheet carries line art. Faces darken by mixing the fill toward ink.
const LAYERS: Layer[] = [
  {
    name: "pnpm",
    note: "Workspace & package manager",
    top: "M 0.00 -5.00 L -147.22 80.00 L 0.00 165.00 L 147.22 80.00 Z",
    right: "M 0.00 -5.00 L 147.22 80.00 L 147.22 85.00 L 0.00 0.00 Z",
    front: "M 147.22 80.00 L 0.00 165.00 L 0.00 170.00 L 147.22 85.00 Z",
    z1: 5,
    labelAnchor: [114.83, 61.3],
  },
  {
    name: "TypeScript",
    note: "Types and component contracts",
    top: "M 0.00 -58.00 L -147.22 27.00 L 0.00 112.00 L 147.22 27.00 Z",
    right: "M 0.00 -58.00 L 147.22 27.00 L 147.22 32.00 L 0.00 -53.00 Z",
    front: "M 147.22 27.00 L 0.00 112.00 L 0.00 117.00 L 147.22 32.00 Z",
    z1: 58,
    labelAnchor: [114.83, 8.3],
  },
  {
    name: "React + Next.js",
    note: "App framework and rendering",
    top: "M 0.00 -111.00 L -147.22 -26.00 L 0.00 59.00 L 147.22 -26.00 Z",
    right: "M 0.00 -111.00 L 147.22 -26.00 L 147.22 -21.00 L 0.00 -106.00 Z",
    front: "M 147.22 -26.00 L 0.00 59.00 L 0.00 64.00 L 147.22 -21.00 Z",
    z1: 111,
    labelAnchor: [114.83, -44.7],
  },
  {
    name: "Tailwind v4",
    note: "Tokens and utility styling",
    top: "M 0.00 -164.00 L -147.22 -79.00 L 0.00 6.00 L 147.22 -79.00 Z",
    right: "M 0.00 -164.00 L 147.22 -79.00 L 147.22 -74.00 L 0.00 -159.00 Z",
    front: "M 147.22 -79.00 L 0.00 6.00 L 0.00 11.00 L 147.22 -74.00 Z",
    z1: 164,
    labelAnchor: [114.83, -97.7],
  },
  {
    name: "Base UI",
    note: "Accessible interaction primitives",
    top: "M 0.00 -217.00 L -147.22 -132.00 L 0.00 -47.00 L 147.22 -132.00 Z",
    right: "M 0.00 -217.00 L 147.22 -132.00 L 147.22 -127.00 L 0.00 -212.00 Z",
    front: "M 147.22 -132.00 L 0.00 -47.00 L 0.00 -42.00 L 147.22 -127.00 Z",
    z1: 217,
    labelAnchor: [114.83, -150.7],
  },
  {
    name: "Motion / Fluid",
    note: "Springs and interaction feel",
    top: "M 0.00 -270.00 L -147.22 -185.00 L 0.00 -100.00 L 147.22 -185.00 Z",
    right: "M 0.00 -270.00 L 147.22 -185.00 L 147.22 -180.00 L 0.00 -265.00 Z",
    front: "M 147.22 -185.00 L 0.00 -100.00 L 0.00 -95.00 L 147.22 -180.00 Z",
    z1: 270,
    labelAnchor: [114.83, -203.7],
  },
  {
    name: "shadcn CLI / Registry",
    note: "Copy-in source distribution",
    top: "M 0.00 -323.00 L -147.22 -238.00 L 0.00 -153.00 L 147.22 -238.00 Z",
    right: "M 0.00 -323.00 L 147.22 -238.00 L 147.22 -233.00 L 0.00 -318.00 Z",
    front: "M 147.22 -238.00 L 0.00 -153.00 L 0.00 -148.00 L 147.22 -233.00 Z",
    z1: 323,
    labelAnchor: [114.83, -256.7],
  },
];

/** One small faux component per layer, sized to the sheet face. All color
 *  comes from the page accent (--fluid-accent) and its steps; semantic
 *  tokens (success, foreground, border) stay as they are. */
function StackScene({ index }: { index: number }) {
  const A = "var(--fluid-accent)";
  const AI = "var(--fluid-accent-ink)";
  const mono = "var(--font-mono)";
  const sans = "var(--font-sans)";
  if (index === 0) {
    // pnpm: workspace packages with checks
    return (
      <g>
        {["apps/site", "apps/op-ph", "registry"].map((name, i) => (
          <g key={name}>
            <rect x="30" y={62 + i * 24} width="110" height="17" rx="5" fill="var(--surface-1)" stroke="var(--border)" />
            <rect x="37" y={66 + i * 24} width="9" height="9" rx="2.5" fill="var(--surface-3)" stroke="var(--border)" />
            <text x="52" y={74 + i * 24} fontSize="7.5" fontFamily={mono} fill="var(--foreground)">{name}</text>
            <path d={`M128 ${70 + i * 24} l3 3 l6 -6`} fill="none" stroke={A} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
    );
  }
  if (index === 1) {
    // TypeScript: a typed contract
    return (
      <g fontFamily={mono} fontSize="8.5">
        <text x="30" y="72" fill={A} fontWeight="600">type Props = {"{"}</text>
        <text x="40" y="88" fill="var(--muted-foreground)">children: ReactNode</text>
        <text x="40" y="104" fill="var(--muted-foreground)">size?: SizeVariant</text>
        <text x="30" y="120" fill="var(--foreground)">{"}"}</text>
        <rect x="30" y="130" width="52" height="1" fill="var(--border)" />
        <text x="30" y="144" fontSize="7" fill="var(--muted-foreground)">contracts first</text>
      </g>
    );
  }
  if (index === 2) {
    // React + Next.js: component tree
    return (
      <g>
        <rect x="30" y="60" width="110" height="74" rx="6" fill="none" stroke={A} strokeWidth="1" strokeDasharray="3 3" />
        <text x="38" y="74" fontSize="7.5" fontFamily={mono} fill="var(--muted-foreground)">App</text>
        <rect x="38" y="80" width="94" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)" />
        <text x="46" y="92" fontSize="7.5" fontFamily={sans} fill="var(--foreground)">Page</text>
        <rect x="38" y="104" width="44" height="16" rx="5" fill={A} />
        <text x="48" y="115" fontSize="7" fontFamily={sans} fill={AI}>Button</text>
        <rect x="88" y="104" width="44" height="16" rx="5" fill="none" stroke="var(--border)" />
        <text x="100" y="115" fontSize="7" fontFamily={sans} fill="var(--foreground)">Card</text>
      </g>
    );
  }
  if (index === 3) {
    // Tailwind v4: accent steps + theme tokens
    return (
      <g>
        {[18, 38, 58, 78].map((p, i) => (
          <rect
            key={p}
            x={30 + i * 28}
            y="64"
            width="20"
            height="20"
            rx="5"
            fill={`color-mix(in oklab, var(--fluid-accent) ${p}%, var(--surface-0))`}
            stroke="var(--border)"
          />
        ))}
        <text x="30" y="104" fontSize="8.5" fontFamily={mono} fill="var(--foreground)">@theme {"{ --surface-* }"}</text>
        <text x="30" y="120" fontSize="7.5" fontFamily={mono} fill="var(--muted-foreground)">--surface-2 · --focus-ring</text>
        <rect x="30" y="128" width="110" height="1" fill="var(--border)" />
      </g>
    );
  }
  if (index === 4) {
    // Base UI: a modal dialog over a dimmed ground
    return (
      <g>
        <rect x="30" y="60" width="110" height="62" rx="6" fill="var(--foreground)" opacity="0.07" />
        <rect x="48" y="74" width="74" height="42" rx="6" fill="var(--surface-0)" stroke="var(--border)" />
        <rect x="56" y="82" width="34" height="4" rx="2" fill="var(--foreground)" opacity="0.35" />
        <rect x="56" y="90" width="58" height="3" rx="1.5" fill="var(--foreground)" opacity="0.12" />
        <rect x="92" y="102" width="22" height="9" rx="4.5" fill={A} />
        <text x="30" y="138" fontSize="7" fontFamily={mono} fill="var(--muted-foreground)">focus · escape · aria</text>
      </g>
    );
  }
  if (index === 5) {
    // Motion / Fluid: the spring curve
    return (
      <g>
        <line x1="30" y1="122" x2="140" y2="122" stroke="var(--border)" strokeWidth="1" />
        <path d="M30 122 C 62 122, 72 66, 140 62" fill="none" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="30" cy="122" r="3.5" fill="var(--surface-0)" stroke={A} strokeWidth="1.5" />
        <circle cx="140" cy="62" r="3.5" fill={A} />
        <text x="30" y="80" fontSize="7.5" fontFamily={mono} fill="var(--muted-foreground)">spring.moderate</text>
      </g>
    );
  }
  // shadcn CLI / Registry: install into the project
  return (
    <g>
      <path d="M85 58 L85 86 M77 78 L85 86 L93 78" fill="none" stroke={A} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 96 H112 M58 96 V108 H112 V96" fill="none" stroke={A} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text y="128" fontSize="8" fontFamily={mono} fill="var(--foreground)" textAnchor="middle" x={85}>add @pilipinas/*</text>
      <circle cx="122" cy="66" r="8" fill="var(--surface-0)" stroke={A} strokeWidth="1.2" />
      <path d="M118.5 66 L121 68.5 L125.5 63.5" fill="none" stroke={A} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function TechStackFigure() {
  return (
    <div className="overflow-x-auto px-4 py-8 sm:px-8">
      <svg
        viewBox="-170 -350 560 560"
        role="img"
        aria-label="Isometric stack showing the project tech stack from pnpm up to the shadcn CLI registry"
        className="mx-auto block h-auto w-full max-w-[760px]"
      >
        {LAYERS.map((layer, index) => {
          const [ax, ay] = layer.labelAnchor;
          const lx = 190;
          const ly = ay;
          // Grayscale sheets from the surface scale only. Accent color
          // stays inside the faux UI (buttons, focus, checks), where it
          // belongs, so the interface accent proportion is preserved.
          const topFill = "var(--surface-0)";
          return (
            <g key={layer.name}>
              <path d={layer.top} fill={topFill} stroke="var(--border)" strokeWidth="1" />
              <g transform={faceMatrix(layer.z1)}>
                <StackScene index={index} />
              </g>

              <circle cx={ax} cy={ay} r="2" fill="var(--fluid-accent)" />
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
              <circle cx={lx - 6} cy={ly} r="1.2" fill="var(--fluid-accent)" opacity="0.6" />
              <text x={lx} y={ly - 6} fill="var(--foreground)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
                {layer.name}
              </text>
              <text x={lx} y={ly + 10} fill="var(--muted-foreground)" fontSize="10" fontFamily="var(--font-sans)">
                {layer.note}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DeliveryStack({ diagram }: { diagram: ReactNode }) {
  const [view, setView] = useState("delivery");

  return (
    <figure className="not-typeset my-6 overflow-hidden rounded-2xl border border-border bg-surface-1">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <p className="m-0 text-body font-medium text-foreground">Delivery stack</p>
        <SegmentedControl
          options={[
            { value: "delivery", label: "Layer diagram" },
            { value: "tech", label: "Tech stack" },
          ]}
          value={view}
          onChange={setView}
          label="Diagram view"
        />
      </div>

      {view === "delivery" ? (
        <div className="[&>figure]:m-0 [&>figure]:rounded-none [&>figure]:border-0 [&>figure]:bg-transparent">
          {diagram}
          <figcaption className="border-t border-border px-5 py-3 text-caption leading-5 text-muted-foreground">
            Registry JSON is generated from source in this repository, copied into the consumer
            project, and compiled there. Nothing is fetched at runtime.
          </figcaption>
        </div>
      ) : (
        <>
          <TechStackFigure />
          <figcaption className="border-t border-border px-5 py-3 text-caption leading-5 text-muted-foreground">
            The project stack, bottom to top: workspace tooling, types, framework, styling, primitives,
            motion, and the copy-in registry.
          </figcaption>
        </>
      )}
    </figure>
  );
}
