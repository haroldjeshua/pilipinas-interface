"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";

const CHECKS = [
  { text: "What real-world tier or domain does it serve?", why: "A palette without a place is a mood board." },
  { text: "What research or data informed the values?", why: "Values need a source, not a preference." },
  { text: "Can more than one project adopt it without modification?", why: "A reusable language, not one app's brand." },
  { text: "Does every text/background pair meet the contrast floors?", why: "Check against its own ground, in both appearances." },
  { text: "Does living with it teach something useful about the domain?", why: "The point is understanding, not decoration." },
] as const;

/** The five admission checks as a working checklist. Answering all five does
 *  not install a theme; it means the idea is ready to be drafted as a System. */
export function AdmissionChecks() {
  const [checked, setChecked] = useState<number[]>([]);
  const done = checked.length;
  const complete = done === CHECKS.length;

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Admission checks · a palette that fails is a mood board
        </span>
        <Badge color={complete ? "emerald" : "gray"} variant="dot">
          {done} / {CHECKS.length} answered
        </Badge>
      </LabToolbar>
      <div className="p-4 sm:p-5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
          <div
            className="h-full rounded-full bg-neutral-900 transition-[width] duration-200 ease-out dark:bg-neutral-100"
            style={{ width: `${(done / CHECKS.length) * 100}%` }}
          />
        </div>
        <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
          {CHECKS.map((check, index) => {
            const id = `admission-check-${index}`;
            const isChecked = checked.includes(index);
            return (
              <li key={check.text}>
                <label
                  htmlFor={id}
                  className="flex cursor-pointer items-start gap-3 rounded-lg border border-neutral-200 p-3 transition-colors hover:bg-[var(--hover)] dark:border-neutral-800"
                >
                  <Checkbox
                    id={id}
                    checked={isChecked}
                    onCheckedChange={() =>
                      setChecked((prev) =>
                        prev.includes(index) ? prev.filter((n) => n !== index) : [...prev, index]
                      )
                    }
                    className="mt-0.5 shrink-0"
                  />
                  <span className="min-w-0">
                    <span className="block text-[12px] leading-5 text-neutral-800 dark:text-neutral-200">
                      {check.text}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-4 text-neutral-500">
                      {check.why}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
        {complete ? (
          <p className="m-0 mt-4 rounded-lg bg-neutral-50 p-3 text-[12px] leading-5 text-neutral-600 dark:bg-neutral-900/40 dark:text-neutral-400">
            All five answered. The idea is ready to draft as a System; none of this installs a theme on main.
          </p>
        ) : null}
      </div>
      <LabReadout>
        <span>{done} / {CHECKS.length} answered</span>
        <span>scope stays in a subtree</span>
      </LabReadout>
    </LabFrame>
  );
}
