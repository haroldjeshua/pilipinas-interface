"use client";

/**
 * Government ID input — Philippine ID types with inline validation.
 * Consumer-injected defaults: you are not locked into any namespace.
 * Based on the `government-id-input` pattern from initial-vision's
 * patterns library; ported to the components registry alongside it.
 */

import { useCallback, useId, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";

export type GovernmentIdType = {
  id: string;
  label: string;
  labelFil: string;
  format: string;
  example: string;
  placeholder: string;
  issuingAuthority: string;
  pattern: RegExp | string;
};

export const DEFAULT_GOVERNMENT_IDS: readonly GovernmentIdType[] = [
  { id: "umid", label: "UMID", labelFil: "UMID", format: "12 digits", pattern: /^\d{12}$/, placeholder: "123456789012", issuingAuthority: "SSS / GSIS", example: "1234-5678-9012" },
  { id: "passport", label: "Passport", labelFil: "Pasaporte", format: "1 letter + 7 digits + optional letter", pattern: /^[A-Za-z]\d{7}[A-Za-z]?$/, placeholder: "P1234567M", issuingAuthority: "DFA", example: "P1234567M" },
  { id: "drivers-license", label: "Driver's License", labelFil: "Lisensiya sa Pagmamaneho", format: "2 letters + 6–7 digits", pattern: /^[A-Za-z]{2}\d{2}-?\d{2}-?\d{4,5}$/, placeholder: "AB12-34-567890", issuingAuthority: "LTO", example: "AB12-34-567890" },
  { id: "philhealth", label: "PhilHealth ID", labelFil: "PhilHealth", format: "12 digits (XX-XXXXXXX-X)", pattern: /^\d{2}-\d{7}-\d{1}$/, placeholder: "12-3456789-0", issuingAuthority: "PhilHealth", example: "12-3456789-0" },
  { id: "sss", label: "SSS ID", labelFil: "SSS", format: "10 digits (XX-XXXXXXX-X)", pattern: /^\d{2}-\d{7}-\d{1}$/, placeholder: "12-3456789-0", issuingAuthority: "SSS", example: "12-3456789-0" },
  { id: "gsis", label: "GSIS ID", labelFil: "GSIS", format: "8 digits", pattern: /^\d{8}$/, placeholder: "12345678", issuingAuthority: "GSIS", example: "1234-5678" },
  { id: "prc", label: "PRC ID", labelFil: "PRC", format: "7 digits", pattern: /^\d{7}$/, placeholder: "1234567", issuingAuthority: "PRC", example: "1234567" },
  { id: "postal", label: "Postal ID", labelFil: "Postal", format: "9 digits", pattern: /^\d{9}$/, placeholder: "123456789", issuingAuthority: "PHLPOST", example: "123-456-789" },
  { id: "philsys", label: "National ID (PhilSys)", labelFil: "Pambansang ID", format: "12 digits", pattern: /^\d{12}$/, placeholder: "123456789012", issuingAuthority: "PSA", example: "1234-5678-9012" },
];

export interface GovernmentIdSelection {
  type: string;
  number: string;
}

export interface GovernmentIdInputProps {
  value?: GovernmentIdSelection;
  defaultValue?: GovernmentIdSelection;
  onChange?: (value: GovernmentIdSelection) => void;
  /** Consumer override: shape and members of the ID registry. */
  types?: readonly GovernmentIdType[];
  labels?: Partial<{
    type: string;
    typePlaceholder: string;
    number: string;
    numberPlaceholder: string;
    formatHint: string;
    issuingAuthority: string;
  }>;
  lang?: "fil" | "en";
  /** Validate live instead of on blur. */
  live?: boolean;
  /** Hide the type select; render the number field only. */
  hideTypeSelect?: boolean;
  legend?: string;
}

const FIL = {
  type: "Uri ng ID",
  typePlaceholder: "Pumili ng uri ng ID",
  number: "Numero ng ID",
  numberPlaceholder: "Ilagay ang numero ng ID",
  formatHint: "Pormat",
  issuingAuthority: "Nagbigay",
};

const EN = {
  type: "ID type",
  typePlaceholder: "Select ID type",
  number: "ID number",
  numberPlaceholder: "Enter ID number",
  formatHint: "Format",
  issuingAuthority: "Issued by",
};

export function GovernmentIdInput({
  value,
  defaultValue,
  onChange,
  types,
  labels,
  lang = "fil",
  live = false,
  hideTypeSelect,
  legend,
}: GovernmentIdInputProps) {
  const list = types ?? DEFAULT_GOVERNMENT_IDS;
  const merged = { ...(lang === "fil" ? FIL : EN), ...labels };

  const [internal, setInternal] = useState<GovernmentIdSelection>(
    () => defaultValue ?? value ?? { type: "", number: "" },
  );
  const [touched, setTouched] = useState(false);

  const current = list.find((t) => t.id === selected);

  const id = useId();
  const numberId = useId();

  const selection = value ?? internal;
  const { type: selected, number } = selection;

  function commit(next: GovernmentIdSelection) {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  }

  const isValid = useCallback(
    (input: string, pattern: RegExp | string) => {
      if (!input) return false;
      const regex = typeof pattern === "string" ? new RegExp(pattern) : pattern;
      return regex.test(input);
    },
    [],
  );

  const showError = touched && current && number.length > 0 && !isValid(number, current.pattern);

  return (
    <div className="flex flex-col gap-4">
      {legend ? <span className="sr-only">{legend}</span> : null}

      {!hideTypeSelect && (
        <Field>
          <FieldContent>
            <FieldLabel htmlFor={`gid-type-${id}`}>{merged.type}</FieldLabel>
            <Select
              value={selected}
              onValueChange={(next: string) => commit({ type: next, number: "" })}
            >
              <SelectTrigger id={`gid-type-${id}`} placeholder={merged.typePlaceholder} aria-describedby={`format-${id}`} />
              <SelectContent>
                {list.map((t, index) => (
                  <SelectItem key={t.id} index={index} value={t.id}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FieldContent>
        </Field>
      )}

      {current ? (
        <Field>
          <FieldContent>
            <FieldLabel htmlFor={numberId}>{merged.number}</FieldLabel>
            <FieldDescription id={`format-${id}`}>
              {merged.formatHint}: {current.format} · {merged.issuingAuthority}: {current.issuingAuthority} · e.g. {current.example}
            </FieldDescription>
            <Input
              id={numberId}
              inputMode="text"
              autoComplete="off"
              spellCheck={false}
              placeholder={current.placeholder}
              value={number}
              aria-invalid={showError ? true : undefined}
              onChange={(e) => {
                const v = e.target.value;
                if (!touched && live) setTouched(true);
                commit({ type: current.id, number: v });
              }}
              onBlur={() => setTouched(true)}
            />
            {showError ? (
              <FieldError id="gid-error" role="alert">
                {lang === "fil"
                  ? `Ang numero ay hindi tama. Tamang format: ${current.format}`
                  : `The number is not valid. Expected format: ${current.format}`}
              </FieldError>
            ) : null}
          </FieldContent>
        </Field>
      ) : null}

      {selected && number.length === 0 ? (
        <p className="text-[11px] text-neutral-500">{lang === "fil" ? "Wala kang ID na ito? Pumili ng ibang uri." : "Don’t have this ID? Pick another."}</p>
      ) : null}
    </div>
  );
}
