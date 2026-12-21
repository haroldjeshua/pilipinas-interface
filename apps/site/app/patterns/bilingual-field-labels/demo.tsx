"use client";

import { useState } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Button } from "@/components/ui/button";

type Lang = "fil" | "en";

const COPY = {
  fil: {
    name: "Buong Pangalan",
    nameHint: "Tulad ng nakasulat sa iyong government ID",
    phone: "Numero ng Telepono",
    phoneHint: "Halimbawa: 09171234567",
    error: "Kinakailangan ang buong pangalan.",
    submit: "Isumite",
    secondary: "Full name",
    secondaryPhone: "Phone number",
  },
  en: {
    name: "Full name",
    nameHint: "As shown on your government ID",
    phone: "Phone number",
    phoneHint: "Example: 09171234567",
    error: "Full name is required.",
    submit: "Submit",
    secondary: "Buong pangalan",
    secondaryPhone: "Numero ng telepono",
  },
} as const;

export function BilingualLabelsDemo() {
  const [lang, setLang] = useState<Lang>("fil");
  const [name, setName] = useState("");
  const [tried, setTried] = useState(false);
  const copy = COPY[lang];
  const other = lang === "fil" ? COPY.en : COPY.fil;
  const nameInvalid = tried && name.trim().length < 2;

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <SegmentedControl
        label="Language / Wika"
        options={[
          { value: "fil", label: "Filipino" },
          { value: "en", label: "English" },
        ]}
        value={lang}
        onChange={(v) => setLang(v as Lang)}
      />
      <form
        noValidate
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setTried(true);
        }}
      >
        <Field data-invalid={nameInvalid ? true : undefined}>
          <FieldLabel htmlFor="bilingual-name">
            <span lang={lang}>{copy.name}</span>{" "}
            <span lang={lang === "fil" ? "en" : "fil"} className="text-muted-foreground">
              ({other.secondary})
            </span>
          </FieldLabel>
          <Input
            id="bilingual-name"
            value={name}
            aria-invalid={nameInvalid ? true : undefined}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
          {nameInvalid ? (
            <FieldError role="alert">
              <span lang={lang}>{copy.error}</span>
            </FieldError>
          ) : (
            <FieldDescription>
              <span lang={lang}>{copy.nameHint}</span>
            </FieldDescription>
          )}
        </Field>
        <Field>
          <FieldLabel htmlFor="bilingual-phone">
            <span lang={lang}>{copy.phone}</span>{" "}
            <span lang={lang === "fil" ? "en" : "fil"} className="text-muted-foreground">
              ({other.secondaryPhone})
            </span>
          </FieldLabel>
          <Input id="bilingual-phone" type="tel" autoComplete="tel" inputMode="tel" />
          <FieldDescription>
            <span lang={lang}>{copy.phoneHint}</span>
          </FieldDescription>
        </Field>
        <Button type="submit" variant="primary">
          {copy.submit}
        </Button>
      </form>
    </div>
  );
}
