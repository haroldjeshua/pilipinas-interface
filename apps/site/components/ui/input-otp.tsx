"use client";

import { forwardRef, useRef, type HTMLAttributes, type KeyboardEvent, type ClipboardEvent } from "react";
import { useShape } from "@/lib/shape-context";
import { useSize } from "@/lib/size-context";
import { cn } from "@/lib/utils";

interface InputOTPProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** The current code, up to `length` characters. Shorter values pad with
   *  empty boxes on the right. */
  value: string;
  onChange: (value: string) => void;
  /** Number of boxes. Default 6. */
  length?: number;
  /** Digits only (default). Set false for alphanumeric codes. */
  numeric?: boolean;
  /** Marks every box invalid. Pair with error text; tint never speaks alone. */
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  id?: string;
  /** Accessible name for the group of boxes. */
  label?: string;
}

/**
 * One-time code entry as discrete boxes over a single controlled string.
 * Typing advances, Backspace retreats to clear the previous box, paste
 * distributes across boxes, and arrow keys move between them. The first
 * box carries `autocomplete="one-time-code"` so password managers and
 * SMS autofill land in the right place.
 */
const InputOTP = forwardRef<HTMLDivElement, InputOTPProps>(
  (
    {
      value,
      onChange,
      length = 6,
      numeric = true,
      invalid = false,
      disabled = false,
      readOnly = false,
      name,
      id,
      label = "One-time code",
      className,
      ...props
    },
    ref
  ) => {
    const shape = useShape();
    const sizeClasses = useSize();
    const compact = sizeClasses.variant === "compact";
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const chars = Array.from({ length }, (_, i) => value[i] ?? "");
    const sanitize = (text: string) =>
      (numeric ? text.replace(/[^\d]/g, "") : text.replace(/\s+/g, "")).slice(0, length);

    const focusBox = (index: number) => {
      const el = inputRefs.current[Math.max(0, Math.min(length - 1, index))];
      el?.focus();
      el?.select();
    };

    const commit = (next: string[]) => {
      onChange(next.join("").slice(0, length));
    };

    const distribute = (from: number, text: string) => {
      const clean = sanitize(text);
      if (!clean) return;
      const next = [...chars];
      for (let k = 0; k < clean.length && from + k < length; k++) {
        next[from + k] = clean[k];
      }
      commit(next);
      focusBox(Math.min(from + clean.length, length - 1));
    };

    const handleChange = (index: number, raw: string) => {
      if (readOnly) return;
      const clean = sanitize(raw);
      if (!clean) {
        const next = [...chars];
        next[index] = "";
        commit(next);
        return;
      }
      distribute(index, clean);
    };

    const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
      if (readOnly && (event.key === "Backspace" || event.key.length === 1)) return;
      if (event.key === "ArrowLeft" && index > 0) {
        event.preventDefault();
        focusBox(index - 1);
      } else if (event.key === "ArrowRight" && index < length - 1) {
        event.preventDefault();
        focusBox(index + 1);
      } else if (event.key === "Backspace" && !chars[index] && index > 0) {
        event.preventDefault();
        const next = [...chars];
        next[index - 1] = "";
        commit(next);
        focusBox(index - 1);
      }
    };

    const handlePaste = (index: number, event: ClipboardEvent<HTMLInputElement>) => {
      event.preventDefault();
      if (readOnly) return;
      distribute(index, event.clipboardData.getData("text"));
    };

    return (
      <div ref={ref} role="group" aria-label={label} className={cn("flex items-center gap-1.5", className)} {...props}>
        {name ? <input type="hidden" name={name} value={value} /> : null}
        {chars.map((char, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            value={char}
            id={index === 0 ? id : undefined}
            disabled={disabled}
            readOnly={readOnly}
            inputMode={numeric ? "numeric" : "text"}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={invalid || undefined}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onFocus={(event) => event.target.select()}
            className={cn(
              "border bg-transparent text-center font-mono tabular-nums text-foreground transition-[background-color,border-color,box-shadow] duration-80 outline-none placeholder:text-muted-foreground hover:bg-hover focus-visible:ring-2 focus-visible:ring-(--focus-ring)",
              compact ? "h-9 w-8 text-[13px]" : "h-11 w-10 text-[15px]",
              shape.item,
              invalid ? "border-destructive/60" : "border-border focus:border-foreground/40",
              disabled && "pointer-events-none opacity-50",
              length % 2 === 0 && index === length / 2 - 1 && "mr-2"
            )}
          />
        ))}
      </div>
    );
  }
);

InputOTP.displayName = "InputOTP";

export { InputOTP };
export type { InputOTPProps };
