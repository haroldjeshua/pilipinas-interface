"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type FormEvent,
  type Ref,
} from "react";

import { cn } from "@/lib/utils";

type Language = "fil" | "en";
type BilingualText = Record<Language, string>;

const nameError: BilingualText = {
  fil: "Kinakailangan ang buong pangalan",
  en: "Full name is required",
};
const emailRequiredError: BilingualText = {
  fil: "Kinakailangan ang email address",
  en: "Email address is required",
};
const emailFormatError: BilingualText = {
  fil: "Kinakailangan ang wastong format ng email",
  en: "Enter a valid email address",
};

const inputClasses =
  "w-full rounded-md border bg-surface-base px-3 py-2 text-sm text-text-primary outline-none transition-colors placeholder:text-text-tertiary hover:border-border-strong focus-visible:ring-2 focus-visible:ring-[var(--ph-focus-ring)]";

type BilingualInputProps = Omit<ComponentPropsWithoutRef<"input">, "id" | "ref"> & {
  id: string;
  language: Language;
  label: BilingualText;
  helper?: BilingualText;
  error?: BilingualText;
  invalid?: boolean;
  ref?: Ref<HTMLInputElement>;
};

function BilingualInput({
  id,
  language,
  label,
  helper,
  error,
  invalid = false,
  ref,
  ...inputProps
}: BilingualInputProps) {
  const secondary = language === "fil" ? "en" : "fil";
  const describedBy = [
    invalid && error ? `${id}-error` : undefined,
    !invalid && helper ? `${id}-helper` : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="flex flex-wrap items-baseline gap-x-1 text-sm font-medium text-text-primary"
      >
        <span lang={language}>{label[language]}</span>
        <span lang={secondary} className="text-xs font-normal text-text-tertiary">
          ({label[secondary]})
        </span>
        {inputProps.required && (
          <span aria-hidden="true" className="text-status-error">
            *
          </span>
        )}
      </label>
      <input
        {...inputProps}
        id={id}
        lang={language}
        ref={ref}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy || undefined}
        className={cn(inputClasses, invalid && "border-status-error")}
      />
      {!invalid && helper ? (
        <p id={`${id}-helper`} lang={language} className="text-xs leading-5 text-text-tertiary">
          {helper[language]}
        </p>
      ) : null}
      {invalid && error ? (
        <p id={`${id}-error`} lang={language} className="text-xs leading-5 text-status-error-text">
          {error[language]}
        </p>
      ) : null}
    </div>
  );
}

type FieldErrors = { name?: boolean; email?: "required" | "format" };

export function BilingualFieldLabelsDemo() {
  const [language, setLanguage] = useState<Language>("fil");
  const [values, setValues] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState<Language | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  function toggleLanguage() {
    setLanguage((current) => (current === "fil" ? "en" : "fil"));
    setSubmitted(null);
  }

  function updateField(field: keyof typeof values) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      setSubmitted(null);
    };
  }

  function validate(next = values): FieldErrors {
    const nextErrors: FieldErrors = {};
    if (next.name.trim() === "") nextErrors.name = true;
    const email = next.email.trim();
    if (email === "") nextErrors.email = "required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "format";
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitted(null);
    if (nextErrors.name) nameRef.current?.focus();
    else if (nextErrors.email) emailRef.current?.focus();
    else {
      setValues({ name: "", email: "", phone: "" });
      setSubmitted(language);
    }
  }

  const emailError = errors.email === "format" ? emailFormatError : emailRequiredError;

  return (
    <div className="not-prose overflow-hidden rounded-xl border border-border-subtle">
      <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface-muted px-4 py-3">
        <span className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
          Live Demo — Bilingual Field Labels
        </span>
        <button
          type="button"
          onClick={toggleLanguage}
          className="rounded-md border border-border-default bg-surface-base px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-[var(--ph-focus-ring)]"
        >
          {language === "fil" ? "Switch to English" : "Lumipat sa Filipino"}
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 p-4">
        <BilingualInput
          id="demo-full-name"
          language={language}
          label={{ fil: "Buong Pangalan", en: "Full Name" }}
          helper={{ fil: "Tulad ng nakasulat sa iyong ID", en: "As shown on your ID" }}
          error={nameError}
          invalid={Boolean(errors.name)}
          required
          type="text"
          autoComplete="name"
          placeholder={{ fil: "Ilagay ang iyong pangalan", en: "Enter your full name" }[language]}
          value={values.name}
          onChange={updateField("name")}
          ref={nameRef}
        />
        <BilingualInput
          id="demo-email"
          language={language}
          label={{ fil: "Email", en: "Email Address" }}
          error={emailError}
          invalid={Boolean(errors.email)}
          required
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="halimbawa@email.com"
          value={values.email}
          onChange={updateField("email")}
          ref={emailRef}
        />
        <BilingualInput
          id="demo-phone"
          language={language}
          label={{ fil: "Telepono", en: "Phone Number" }}
          helper={{ fil: "Halimbawa: 09171234567", en: "Example: 09171234567" }}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+63 9XX XXX XXXX"
          value={values.phone}
          onChange={updateField("phone")}
        />

        <div className="flex items-center justify-end gap-3">
          {submitted ? (
            <p role="status" className="text-xs text-status-success-text">
              {submitted === "fil" ? "Naipadala ang form." : "Form submitted."}
            </p>
          ) : null}
          <button
            type="submit"
            className="rounded-md bg-ph-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ph-focus-ring)] hover:bg-ph-blue-700"
          >
            {language === "fil" ? "Isumite" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
