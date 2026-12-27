"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

type Layer = {
  name: string;
  note: string;
  ui: string;
  accent: string;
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

// Square sheets (170x170) to differentiate from the rectangular layer figure.
const LAYERS: Layer[] = [
  {
    name: "pnpm",
    note: "Workspace & package manager",
    ui: "pnpm install",
    accent: "var(--ph-cobalt-400)",
    top: "M 0.00 -5.00 L -147.22 80.00 L 0.00 165.00 L 147.22 80.00 Z",
    right: "M 0.00 -5.00 L 147.22 80.00 L 147.22 85.00 L 0.00 0.00 Z",
    front: "M 147.22 80.00 L 0.00 165.00 L 0.00 170.00 L 147.22 85.00 Z",
    z1: 5,
    labelAnchor: [114.83, 61.3],
  },
  {
    name: "TypeScript",
    note: "Types and component contracts",
    ui: "type Props = { … }",
    accent: "var(--ph-sun-500)",
    top: "M 0.00 -58.00 L -147.22 27.00 L 0.00 112.00 L 147.22 27.00 Z",
    right: "M 0.00 -58.00 L 147.22 27.00 L 147.22 32.00 L 0.00 -53.00 Z",
    front: "M 147.22 27.00 L 0.00 112.00 L 0.00 117.00 L 147.22 32.00 Z",
    z1: 58,
    labelAnchor: [114.83, 8.3],
  },
  {
    name: "React + Next.js",
    note: "App framework and rendering",
    ui: "<App />",
    accent: "var(--ph-crimson-400)",
    top: "M 0.00 -111.00 L -147.22 -26.00 L 0.00 59.00 L 147.22 -26.00 Z",
    right: "M 0.00 -111.00 L 147.22 -26.00 L 147.22 -21.00 L 0.00 -106.00 Z",
    front: "M 147.22 -26.00 L 0.00 59.00 L 0.00 64.00 L 147.22 -21.00 Z",
    z1: 111,
    labelAnchor: [114.83, -44.7],
  },
  {
    name: "Tailwind v4",
    note: "Tokens and utility styling",
    ui: "@theme { --surface-* }",
    accent: "var(--ph-cobalt-400)",
    top: "M 0.00 -164.00 L -147.22 -79.00 L 0.00 6.00 L 147.22 -79.00 Z",
    right: "M 0.00 -164.00 L 147.22 -79.00 L 147.22 -74.00 L 0.00 -159.00 Z",
    front: "M 147.22 -79.00 L 0.00 6.00 L 0.00 11.00 L 147.22 -74.00 Z",
    z1: 164,
    labelAnchor: [114.83, -97.7],
  },
  {
    name: "Base UI",
    note: "Accessible interaction primitives",
    ui: "<Dialog.Root />",
    accent: "var(--ph-sun-500)",
    top: "M 0.00 -217.00 L -147.22 -132.00 L 0.00 -47.00 L 147.22 -132.00 Z",
    right: "M 0.00 -217.00 L 147.22 -132.00 L 147.22 -127.00 L 0.00 -212.00 Z",
    front: "M 147.22 -132.00 L 0.00 -47.00 L 0.00 -42.00 L 147.22 -127.00 Z",
    z1: 217,
    labelAnchor: [114.83, -150.7],
  },
  {
    name: "Motion / Fluid",
    note: "Springs and interaction feel",
    ui: "spring.snappy",
    accent: "var(--ph-crimson-400)",
    top: "M 0.00 -270.00 L -147.22 -185.00 L 0.00 -100.00 L 147.22 -185.00 Z",
    right: "M 0.00 -270.00 L 147.22 -185.00 L 147.22 -180.00 L 0.00 -265.00 Z",
    front: "M 147.22 -185.00 L 0.00 -100.00 L 0.00 -95.00 L 147.22 -180.00 Z",
    z1: 270,
    labelAnchor: [114.83, -203.7],
  },
  {
    name: "shadcn CLI / Registry",
    note: "Copy-in source distribution",
    ui: "add @pilipinas/ui",
    accent: "var(--ph-cobalt-500)",
    top: "M 0.00 -323.00 L -147.22 -238.00 L 0.00 -153.00 L 147.22 -238.00 Z",
    right: "M 0.00 -323.00 L 147.22 -238.00 L 147.22 -233.00 L 0.00 -318.00 Z",
    front: "M 147.22 -238.00 L 0.00 -153.00 L 0.00 -148.00 L 147.22 -233.00 Z",
    z1: 323,
    labelAnchor: [114.83, -256.7],
  },
];

function StackUI({ label }: { label: string }) {
  return (
    <g>
      <rect x="18" y="18" width="134" height="134" rx="8" fill="var(--surface-0)" stroke="var(--border)" />
      <text x="30" y="42" fontSize="9" fontFamily="var(--font-mono)" fill="var(--muted-foreground)">{label}</text>
      <rect x="30" y="56" width="84" height="5" rx="2.5" fill="var(--foreground)" opacity="0.08" />
      <rect x="30" y="68" width="58" height="5" rx="2.5" fill="var(--foreground)" opacity="0.06" />
      <rect x="30" y="96" width="46" height="18" rx="6" fill="var(--surface-2)" stroke="var(--border)" />
      <rect x="82" y="96" width="46" height="18" rx="6" fill="var(--surface-2)" stroke="var(--border)" />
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
        <defs>
          <filter id="paper-shadow-tech" x="-5%" y="-5%" width="115%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#000" floodOpacity="0.10" />
          </filter>
        </defs>

        {LAYERS.map((layer) => {
          const [ax, ay] = layer.labelAnchor;
          const lx = 190;
          const ly = ay;
          return (
            <g key={layer.name}>
              <g filter="url(#paper-shadow-tech)">
                <path d={layer.front} fill="var(--surface-3)" stroke="var(--border)" strokeWidth="0.8" />
                <path d={layer.right} fill="var(--surface-2)" stroke="var(--border)" strokeWidth="0.8" />
                <path d={layer.top} fill="var(--surface-0)" stroke="var(--border)" strokeWidth="1" />
                <path d={layer.top} fill={layer.accent} opacity="0.07" />
              </g>
              <g transform={faceMatrix(layer.z1)}>
                <StackUI label={layer.ui} />
              </g>

              <circle cx={ax} cy={ay} r="2" fill={layer.accent} />
              <line x1={ax + 5} y1={ay} x2={lx - 8} y2={ly} stroke="var(--muted-foreground)" strokeOpacity="0.35" strokeWidth="1" />
              <circle cx={lx - 6} cy={ly} r="1.2" fill={layer.accent} opacity="0.6" />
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
    <figure className="not-typeset my-6 overflow-hidden rounded-2xl border border-border bg-surface-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <p className="m-0 text-body font-medium text-foreground">Delivery stack</p>
        <SegmentedControl
          options={[
            { value: "delivery", label: "This diagram" },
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
