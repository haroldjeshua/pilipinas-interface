"use client";

import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";

const frame = "rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900";
const caption = "mb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400";

export function DatePickerDemo() {
  const [fil, setFil] = useState<Date | undefined>();
  const [en, setEn] = useState<Date | undefined>(new Date(2026, 10, 19));
  const [dual, setDual] = useState<Date | undefined>();
  const [locale, setLocale] = useState<"fil-PH" | "en-PH">("fil-PH");
  const [switched, setSwitched] = useState<Date | undefined>();

  return (
    <div className="not-typeset grid w-full gap-3 md:grid-cols-2">
      <div className={frame}>
        <p className={caption}>Field · Filipino</p>
        <Field>
          <FieldLabel>Petsa ng aplikasyon</FieldLabel>
          <DatePicker
            aria-label="Petsa ng aplikasyon"
            value={fil}
            onValueChange={setFil}
            locale="fil-PH"
            placeholder="Pumili ng petsa"
          />
          <FieldDescription>Buwan at araw sa Filipino.</FieldDescription>
        </Field>
      </div>
      <div className={frame}>
        <p className={caption}>Ghost · English</p>
        <Field>
          <FieldLabel>Application date</FieldLabel>
          <DatePicker
            variant="ghost"
            aria-label="Application date"
            value={en}
            onValueChange={setEn}
            locale="en-PH"
          />
          <FieldDescription>Inline trigger without a field border.</FieldDescription>
        </Field>
      </div>
      <div className={frame}>
        <p className={caption}>Two months</p>
        <Field>
          <FieldLabel>Petsa ng simula</FieldLabel>
          <DatePicker
            aria-label="Petsa ng simula"
            value={dual}
            onValueChange={setDual}
            locale="fil-PH"
            numberOfMonths={2}
            placeholder="Pumili ng petsa"
          />
          <FieldDescription>Two adjacent months under one hover.</FieldDescription>
        </Field>
      </div>
      <div className={frame}>
        <p className={caption}>Switch locale</p>
        <SegmentedControl
          label="Calendar locale"
          options={[
            { value: "fil-PH", label: "Filipino" },
            { value: "en-PH", label: "English" },
          ]}
          value={locale}
          onChange={(value) => setLocale(value as "fil-PH" | "en-PH")}
        />
        <Field className="mt-3">
          <FieldLabel>{locale === "fil-PH" ? "Petsa" : "Date"}</FieldLabel>
          <DatePicker
            aria-label={locale === "fil-PH" ? "Petsa" : "Date"}
            value={switched}
            onValueChange={setSwitched}
            locale={locale}
            placeholder={locale === "fil-PH" ? "Pumili ng petsa" : "Pick a date"}
          />
          <FieldDescription>The trigger and grid change together.</FieldDescription>
        </Field>
      </div>
    </div>
  );
}
