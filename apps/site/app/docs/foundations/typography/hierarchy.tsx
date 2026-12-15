"use client";

import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useTypeSet, type TypeSet, type TypeSetFace } from "./type-set-switcher";

interface HierarchyRow {
  group: string;
  role: string;
  /** Which slot of the active type set renders this role. */
  slot: "display" | "sans" | "mono";
  weight: number;
  opsz: number;
  token: string;
  px: string;
  sample: string;
  /** Size/leading overrides for the hero Display step, which sits outside the token ladder. */
  size?: string;
  leading?: string;
}

const ROWS: HierarchyRow[] = [
  {
    group: "Display",
    role: "Display",
    slot: "display",
    weight: 500,
    opsz: 25,
    token: "font-display · hero step",
    px: "40 / 42 · sm 52 / 55",
    sample: "Pilipinas Interface",
    size: "clamp(40px, 5vw, 52px)",
    leading: "1.06",
  },
  {
    group: "Headings",
    role: "Heading 1",
    slot: "display",
    weight: 700,
    opsz: 25,
    token: "--fs-display / --lh-display",
    px: "28 / 34 · compact 24 / 30",
    sample: "Malinaw na serbisyo, para sa lahat",
  },
  {
    group: "Headings",
    role: "Heading 2",
    slot: "sans",
    weight: 550,
    opsz: 18,
    token: "--fs-title / --lh-title",
    px: "16 / 22 · compact 15 / 20",
    sample: "Where to begin",
  },
  {
    group: "Headings",
    role: "Heading 3",
    slot: "sans",
    weight: 550,
    opsz: 18,
    token: "--fs-subtitle / --lh-subtitle",
    px: "14 / 20 · compact 13 / 18",
    sample: "Choose a region to continue",
  },
  {
    group: "Body and interface",
    role: "Body",
    slot: "sans",
    weight: 400,
    opsz: 14,
    token: "--fs-body / --lh-body",
    px: "13 / 20 · compact 12 / 18",
    sample: "Your reference number is valid for thirty days. Bring one valid ID when you claim it.",
  },
  {
    group: "Body and interface",
    role: "Caption",
    slot: "sans",
    weight: 400,
    opsz: 14,
    token: "--fs-caption / --lh-caption",
    px: "12 / 16 · compact 11 / 14",
    sample: "Updated 19 Nov 2026 · PSA",
  },
  {
    group: "Code",
    role: "Code",
    slot: "mono",
    weight: 500,
    opsz: 14,
    token: "--fs-micro / --lh-micro",
    px: "11 / 14 · compact 10 / 12",
    sample: "4821 0093 7716 2210",
  },
];

/** The face a role renders in for the active set. Display roles take the
 *  set's display face (the serif option when a set carries two), body and
 *  heading roles take its sans, code takes its mono. */
function faceFor(set: TypeSet, slot: HierarchyRow["slot"]): TypeSetFace {
  if (slot === "display") {
    return (
      set.faces.find((face) => face.role.startsWith("Display")) ??
      set.faces.find((face) => face.role === "Serif") ??
      set.faces[0]
    );
  }
  if (slot === "mono") {
    return set.faces.find((face) => face.role === "Mono") ?? set.faces[set.faces.length - 1];
  }
  return set.faces.find((face) => face.role === "Sans") ?? set.faces[0];
}

function Sample({ row, face }: { row: HierarchyRow; face: TypeSetFace }) {
  const style: CSSProperties = {
    fontFamily: face.css,
    fontSize: row.size ?? `var(${row.token.split(" / ")[0]})`,
    lineHeight: row.leading ?? `var(${row.token.split(" / ")[1]})`,
    fontWeight: row.weight,
    fontVariationSettings: `'wght' ${row.weight}, 'opsz' ${row.opsz}`,
  };
  const className = "m-0 min-w-0 break-words text-neutral-900 dark:text-neutral-50";
  switch (row.role) {
    case "Display":
    case "Heading 1":
      return <h1 className={cn(className, "text-balance")} style={style}>{row.sample}</h1>;
    case "Heading 2":
      return <h2 className={cn(className, "text-balance")} style={style}>{row.sample}</h2>;
    case "Heading 3":
      return <h3 className={cn(className, "text-balance")} style={style}>{row.sample}</h3>;
    case "Caption":
      return <small className={className} style={style}>{row.sample}</small>;
    case "Code":
      return <code className={cn(className, "tabular-nums")} style={style}>{row.sample}</code>;
    default:
      return <p className={cn(className, "text-pretty")} style={style}>{row.sample}</p>;
  }
}

/** The scale, rendered in whichever type set is selected above. Sizes,
 *  leading and weights stay on the shared ladder; only the faces follow
 *  the set. */
export function Hierarchy() {
  const { set } = useTypeSet();

  return (
    <div
      data-toc-ignore
      className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800"
    >
      {ROWS.map((row, index) => {
        const face = faceFor(set, row.slot);
        const firstInGroup = index === 0 || ROWS[index - 1].group !== row.group;
        return (
          <Fragment key={row.role}>
            {firstInGroup ? (
              <div className="border-b border-neutral-200 bg-neutral-50 px-5 py-2 dark:border-neutral-800 dark:bg-neutral-900/40">
                <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">{row.group}</p>
              </div>
            ) : null}
            <div className="grid gap-3 border-b border-neutral-200 p-5 last:border-b-0 dark:border-neutral-800 md:grid-cols-[190px_1fr] md:items-center md:gap-8">
              <div>
                <p className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.role}</p>
                <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">
                  {face.name} · wght {row.weight}
                </p>
                <p className="mt-1 font-mono text-[10px] leading-4 text-neutral-400">{row.px}</p>
                <p className="mt-1 font-mono text-[9px] leading-4 text-neutral-400">{row.token}</p>
              </div>
              <Sample row={row} face={face} />
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
