"use client";

import { useState } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextareaDemo() {
  const [value, setValue] = useState("");
  const max = 200;
  const tooLong = value.length > max;
  return (
    <div className="w-full max-w-md space-y-4">
      <Field data-invalid={tooLong || undefined}>
        <FieldLabel htmlFor="message">Message</FieldLabel>
        <Textarea
          id="message"
          placeholder="Describe what you need help with"
          value={value}
          aria-invalid={tooLong || undefined}
          onChange={(e) => setValue(e.target.value)}
        />
        {tooLong ? (
          <FieldError>Keep the message under {max} characters.</FieldError>
        ) : (
          <FieldDescription>{value.length}/{max} characters.</FieldDescription>
        )}
      </Field>
    </div>
  );
}
