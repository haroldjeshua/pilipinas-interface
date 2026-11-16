"use client";

import { useState } from "react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function validateEmail(value: string): string | null {
  if (!value.trim()) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  return null;
}

export function FieldDemo() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const shown = touched && error ? error : null;

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        setError(validateEmail(email));
      }}
      noValidate
    >
      <Field data-invalid={shown ? true : undefined}>
        <FieldLabel htmlFor="demo-email">
          Email <span aria-hidden="true">*</span>
        </FieldLabel>
        <Input
          id="demo-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          aria-invalid={shown ? true : undefined}
          onBlur={() => {
            setTouched(true);
            setError(validateEmail(email));
          }}
          onChange={(e) => {
            const next = e.target.value;
            setEmail(next);
            if (touched) setError(validateEmail(next));
          }}
        />
        {shown ? (
          <FieldError>{shown}</FieldError>
        ) : (
          <FieldDescription>We only use it for account recovery.</FieldDescription>
        )}
      </Field>

      <Field>
        <FieldLabel htmlFor="demo-name">Full name</FieldLabel>
        <Input id="demo-name" autoComplete="name" placeholder="Maria Santos" />
        <FieldDescription>As shown on a government ID.</FieldDescription>
      </Field>

      <Field>
        <FieldLabel htmlFor="demo-disabled">Reference number</FieldLabel>
        <Input id="demo-disabled" value="2026-000-1234567" disabled readOnly />
        <FieldDescription>Assigned on submission.</FieldDescription>
      </Field>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="inline-flex h-9 items-center rounded-md bg-foreground px-4 text-[13px] font-medium text-background transition-colors hover:opacity-90 focus-visible:outline-none"
        >
          Save
        </button>
        <p className="text-[12px] text-neutral-500">
          {email ? `Hi ${email.split("@")[0] || "there"} —` : "Try leaving the email blank."}
        </p>
      </div>
    </form>
  );
}
