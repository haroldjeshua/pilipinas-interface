"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

export interface TypeSetFace {
  role: string;
  name: string;
  css?: string;
  /** Extra font-variation-settings pinning a variable font's default
   *  instance (weight, a style axis) for the specimen only. */
  settings?: string;
  classification: string;
  note: string;
}

export interface TypeSetLicense {
  text: string;
  links: { label: string; href: string }[];
}

export interface TypeSet {
  name: string;
  note: string;
  state: string;
  faces: TypeSetFace[];
  license?: TypeSetLicense;
}

function FamilySpecimen({ face }: { face: TypeSetFace }) {
  const fontStyle = face.css
    ? { fontFamily: face.css, ...(face.settings ? { fontVariationSettings: face.settings } : {}) }
    : undefined;
  return (
    <div className="not-typeset my-4 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="grid md:grid-cols-[minmax(0,1fr)_190px]">
        <div className="p-5 sm:p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">{face.role}</p>
          <p
            className="mt-3 truncate text-[clamp(34px,5.5vw,64px)] leading-none tracking-[-0.03em] text-neutral-900 dark:text-neutral-50"
            style={fontStyle}
          >
            {face.name}
          </p>
          <div className="mt-5 space-y-1 text-[12px] text-neutral-600 dark:text-neutral-400" style={fontStyle}>
            <p className="m-0">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
            <p className="m-0">abcdefghijklmnopqrstuvwxyz</p>
            <p className="m-0">0123456789</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-t border-neutral-200 pt-3 text-[11px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <span>{face.classification}</span>
            <span className="font-mono">{face.css ?? "Reference only"}</span>
          </div>
          <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">{face.note}</p>
        </div>
        <div
          aria-hidden
          className="relative hidden overflow-hidden border-l border-neutral-200 bg-neutral-50 md:block dark:border-neutral-800 dark:bg-neutral-900/30"
        >
          <span
            className="absolute -bottom-10 left-3 text-[clamp(140px,13vw,210px)] leading-none text-neutral-900 dark:text-neutral-100"
            style={fontStyle}
          >
            Aa
          </span>
        </div>
      </div>
    </div>
  );
}

interface TypeSetContextValue {
  sets: TypeSet[];
  set: TypeSet;
  setActiveByName: (name: string) => void;
}

const TypeSetContext = createContext<TypeSetContextValue | null>(null);

export function useTypeSet(): TypeSetContextValue {
  const ctx = useContext(TypeSetContext);
  if (!ctx) throw new Error("useTypeSet must be inside <TypeSetProvider>");
  return ctx;
}

/** Owns the page's type-set selection so the switcher above and the
 *  Hierarchy below it always render the same set. Defaults to Editorial,
 *  the site default. */
export function TypeSetProvider({ sets, children }: { sets: TypeSet[]; children: ReactNode }) {
  const [active, setActive] = useState(() => {
    const editorial = sets.findIndex((item) => item.name === "Editorial");
    return editorial >= 0 ? editorial : 0;
  });
  const value: TypeSetContextValue = {
    sets,
    set: sets[active],
    setActiveByName: (name) =>
      setActive(Math.max(0, sets.findIndex((item) => item.name === name))),
  };
  return <TypeSetContext.Provider value={value}>{children}</TypeSetContext.Provider>;
}

export function TypeSetSwitcher() {
  const { sets, set, setActiveByName } = useTypeSet();

  return (
    <div className="not-typeset my-5">
      <SegmentedControl
        label="Type sets"
        options={sets.map((item) => ({ value: item.name, label: item.name }))}
        value={set.name}
        onChange={setActiveByName}
      />
      <div className="mt-4">
        <p className="mb-3 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          {set.note} <span className="font-mono text-[10px] uppercase tracking-[0.12em]">{set.state}</span>
        </p>
        {set.faces.map((face) => <FamilySpecimen key={face.name} face={face} />)}
        {set.license ? (
          <p className="mt-3 max-w-[62ch] text-[11px] leading-5 text-neutral-500 dark:text-neutral-400">
            {set.license.text}{" "}
            {set.license.links.map((link, index) => (
              <span key={link.href}>
                {index > 0 ? " · " : ""}
                <a
                  href={link.href}
                  rel="noreferrer"
                  target="_blank"
                  className="underline decoration-neutral-300 underline-offset-2 transition-colors hover:text-neutral-800 hover:decoration-neutral-500 dark:decoration-neutral-700 dark:hover:text-neutral-100"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </div>
  );
}
