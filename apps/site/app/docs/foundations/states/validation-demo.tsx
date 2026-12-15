"use client";

import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LabChip, LabField, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";

/** The error sentence carries the correction. The "Generic" switch shows the
 *  anti-pattern beside it without ever becoming the shipped default. */
export function ValidationDemo() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<"idle" | "error" | "success">("idle");
  const [copy, setCopy] = useState<"specific" | "generic">("specific");

  function submit(event: FormEvent) {
    event.preventDefault();
    setResult(value.replace(/\s/g, "").length === 12 ? "success" : "error");
  }

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Field-level error · linked to the control
        </span>
        <LabField label="Error copy">
          <LabChip selected={copy === "specific"} onClick={() => setCopy("specific")}>
            Specific
          </LabChip>
          <LabChip selected={copy === "generic"} onClick={() => setCopy("generic")}>
            Generic
          </LabChip>
        </LabField>
      </LabToolbar>

      <div className="grid gap-4 p-4 md:grid-cols-[1fr_220px] md:p-5">
        <form onSubmit={submit} className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <Field data-invalid={result === "error" || undefined}>
            <FieldContent>
              <FieldLabel>Reference number</FieldLabel>
              <FieldDescription>Twelve digits as printed on your card.</FieldDescription>
              <Input
                aria-label="Reference number"
                inputMode="numeric"
                autoComplete="off"
                value={value}
                aria-invalid={result === "error"}
                onChange={(event) => {
                  setValue(event.target.value);
                  if (result !== "idle") setResult("idle");
                }}
                placeholder="4821 0093 7716"
                className="max-w-xs"
              />
              {result === "error" ? (
                <FieldError>
                  {copy === "specific"
                    ? "Enter 12 digits as printed on your card. You entered fewer."
                    : "Invalid input."}
                </FieldError>
              ) : null}
              {result === "success" ? (
                <p className="m-0 text-[11px] leading-4 text-[var(--success)]">
                  Reference {value.trim()} accepted. Keep it for follow-ups.
                </p>
              ) : null}
            </FieldContent>
          </Field>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button size="compact" type="submit">Check reference</Button>
            <button
              type="button"
              onClick={() => { setValue(""); setResult("idle"); }}
              className="text-[11px] text-neutral-500 underline underline-offset-2 hover:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              Clear
            </button>
          </div>
        </form>

        <div className="rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
            What the demo proves
          </p>
          <ul className="m-0 mt-3 flex list-none flex-col gap-3 p-0 text-[11px] leading-4 text-neutral-600 dark:text-neutral-400">
            <li>The message names the fix, not a code.</li>
            <li>Typing again clears the error; nothing is wiped.</li>
            <li>The action stays beside the message.</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <Badge color={result === "error" ? "red" : "gray"} variant="dot">
              {result === "error" ? "role=alert" : "idle"}
            </Badge>
            <Badge color={result === "error" ? "blue" : "gray"} variant="dot">
              aria-describedby
            </Badge>
          </div>
        </div>
      </div>

      <LabReadout>
        <span>result: {result}</span>
        <span>aria-invalid: {result === "error" ? "true" : "false"}</span>
        <span>copy: {copy}</span>
      </LabReadout>
    </LabFrame>
  );
}
