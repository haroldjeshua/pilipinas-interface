"use client";

import { useState } from "react";
import { useIcons } from "@/lib/icon-context";
import { installPayload } from "@/lib/page-context";
import { cn } from "@/lib/utils";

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
        <CopyIcon size={14} strokeWidth={2} className="size-3.5" />
      )}
    </button>
  );
}

export function CopyBlock({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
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
      className={cn(
        "rounded-md border border-neutral-200 px-2.5 py-1 text-center text-[11px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
        className
      )}
    >
      {copied ? "Copied" : label}
    </button>
  );
}

export function InstallCommand({ command, docsPath }: { command: string; docsPath?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 font-mono text-[12px] text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200">
      <code className="scroll-fade-x overflow-x-auto whitespace-nowrap">{command}</code>
      {/* The visible command stays short; the clipboard gets the full
          install sequence (namespace registration, verify step, docs). */}
      <CopyButton value={installPayload(command, { docsPath })} label="Copy install instructions" />
    </div>
  );
}
