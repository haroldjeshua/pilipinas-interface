"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { InputOTP } from "@/components/ui/input-otp";
import { useIcons } from "@/lib/icon-context";

const CODE = "482913";

export function InputOtpDemo() {
  const [value, setValue] = useState("");
  const [scenario, setScenario] = useState<"enter" | "wrong" | "disabled">("enter");
  const icons = useIcons();
  const CheckIcon = icons.check;
  const AlertIcon = icons["circle-alert"];

  const invalid = scenario === "wrong";
  const complete = value.length === CODE.length;
  const correct = complete && value === CODE;

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SegmentedControl
        label="Scenario"
        options={[
          { value: "enter", label: "Enter code" },
          { value: "wrong", label: "Wrong code" },
          { value: "disabled", label: "Disabled" },
        ]}
        value={scenario}
        onChange={(next) => {
          setScenario(next as "enter" | "wrong" | "disabled");
          setValue("");
        }}
      />
      <InputOTP value={value} onChange={setValue} invalid={invalid} disabled={scenario === "disabled"} />
      {scenario === "wrong" ? (
        <p className="m-0 flex items-center gap-1.5 text-[12px] text-destructive" role="alert">
          <AlertIcon size={13} strokeWidth={2} aria-hidden />
          That code does not match. Check the SMS and try again.
        </p>
      ) : correct ? (
        <p className="m-0 flex items-center gap-1.5 text-[12px] text-emerald-700 dark:text-emerald-400">
          <CheckIcon size={13} strokeWidth={2.5} aria-hidden />
          Code confirmed. You are signed in.
        </p>
      ) : (
        <p className="m-0 text-[11px] leading-4 text-neutral-500">
          {scenario === "disabled"
            ? "Boxes stay visible but take no input while the session is locked."
            : `Demo code is ${CODE}. Type it, or paste it, to finish.`}
        </p>
      )}
    </div>
  );
}
