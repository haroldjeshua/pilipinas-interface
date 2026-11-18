"use client";

import { useState } from "react";
import { useIcons } from "@/lib/icon-context";

export function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const icons = useIcons();
  const CheckIcon = icons.check;
  const CopyIcon = icons.copy;
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : label}
      className="flex size-7 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none dark:text-neutral-500 dark:hover:text-neutral-100"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1200);
        } catch {
          // clipboard unavailable — leave the state untouched
        }
      }}
    >
      {copied ? (
        <CheckIcon size={14} strokeWidth={2} className="size-3.5" />
      ) : (
        <CopyIcon size={14} strokeWidth={1.5} className="size-3.5" />
      )}
    </button>
  );
}

export function CopyBlock({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          // clipboard unavailable — leave the state untouched
        }
      }}
      className="rounded-md border border-neutral-200 px-2.5 py-1 text-[11px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
    >
      {copied ? "Copied" : label}
    </button>
  );
}

export function InstallCommand({ command }: { command: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 font-mono text-[12px] text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200">
      <code className="scroll-fade-x overflow-x-auto whitespace-nowrap">{command}</code>
      <CopyButton value={command} label="Copy install command" />
    </div>
  );
}
