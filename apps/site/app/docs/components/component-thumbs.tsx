"use client";

import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

const line = "h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-600";
const rowBox = "flex w-40 flex-col gap-1.5";

function ThumbShell({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-[var(--surface-2)] p-5 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[length:12px_12px]",
        wide ? "px-6" : ""
      )}
    >
      <div className="flex w-full min-w-0 items-center justify-center [&>*]:max-w-full">{children}</div>
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return <span className={cn(line, className)} />;
}

function RadioDot({ on }: { on?: boolean }) {
  return (
    <span
      className={cn(
        "flex size-3.5 shrink-0 items-center justify-center rounded-full border",
        on ? "border-neutral-900 dark:border-neutral-100" : "border-neutral-400 dark:border-neutral-500"
      )}
    >
      {on ? <span className="size-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100" /> : null}
    </span>
  );
}

function CheckBox({ state }: { state: "checked" | "indeterminate" | "empty" }) {
  return (
    <span
      className={cn(
        "flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border text-[9px] leading-none",
        state === "empty"
          ? "border-neutral-400 bg-transparent text-transparent dark:border-neutral-500"
          : "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
      )}
    >
      {state === "checked" ? "✓" : state === "indeterminate" ? "–" : "·"}
    </span>
  );
}

/** Miniature specimen per component for the overview catalog. Static by
 *  design: real components at compact sizes where they render closed,
 *  token-styled divs where a live widget would need a portal or state. */
export function ComponentThumb({ slug }: { slug: string }) {
  const icons = useIcons();
  const SearchIcon = icons.search;
  const ChevronIcon = icons["chevron-down"];
  const CalendarIcon = icons.calendar;

  switch (slug) {
    case "accordion":
      return (
        <ThumbShell>
          <div className={rowBox}>
            <div className="flex items-center justify-between border-b border-neutral-300 pb-1.5 dark:border-neutral-700">
              <span className="text-[11px] font-medium">Requirements</span>
              <ChevronIcon size={12} className="rotate-180 opacity-60" />
            </div>
            <Bar className="w-4/5" />
            <Bar className="w-3/5" />
            <div className="flex items-center justify-between border-b border-neutral-300 pb-1.5 pt-1 dark:border-neutral-700">
              <span className="text-[11px] font-medium">Fees</span>
              <ChevronIcon size={12} className="opacity-60" />
            </div>
          </div>
        </ThumbShell>
      );
    case "alert":
      return (
        <ThumbShell wide>
          <div className="flex w-full max-w-56 items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5 dark:border-amber-900 dark:bg-amber-950/40">
            <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
            <div className="flex flex-1 flex-col gap-1">
              <span className="text-[11px] font-semibold text-amber-900 dark:text-amber-200">Payment window closes Friday</span>
              <Bar className="w-4/5 bg-amber-300/70 dark:bg-amber-800" />
            </div>
          </div>
        </ThumbShell>
      );
    case "avatar":
      return (
        <ThumbShell>
          <AvatarGroup>
            <Avatar size="lg">
              <AvatarFallback>AB</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>CD</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>+3</AvatarFallback>
            </Avatar>
          </AvatarGroup>
        </ThumbShell>
      );
    case "badge":
      return (
        <ThumbShell>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <Badge color="emerald" variant="solid" size="compact">Approved</Badge>
            <Badge color="blue" variant="dot" size="compact">In review</Badge>
            <Badge color="gray" variant="ghost" size="compact">Draft</Badge>
          </div>
        </ThumbShell>
      );
    case "banner":
      return (
        <ThumbShell wide>
          <div className="flex w-full max-w-56 items-center gap-2 rounded-lg bg-neutral-900 px-2.5 py-2 dark:bg-neutral-100">
            <span className="flex-1 truncate text-[11px] font-medium text-white dark:text-neutral-900">Holiday schedule updated</span>
            <span className="text-[10px] text-white/70 dark:text-neutral-500">Dismiss</span>
          </div>
        </ThumbShell>
      );
    case "breadcrumb":
      return (
        <ThumbShell wide>
          <p className="m-0 flex items-center gap-1.5 text-[12px] text-neutral-500 dark:text-neutral-400">
            Home <span aria-hidden>/</span> Docs <span aria-hidden>/</span>{" "}
            <span className="font-medium text-neutral-900 dark:text-neutral-100">Button</span>
          </p>
        </ThumbShell>
      );
    case "button":
      return (
        <ThumbShell>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="compact">Submit</Button>
            <Button size="compact" variant="brand">Brand</Button>
            <Button size="compact" variant="outline">Outline</Button>
          </div>
        </ThumbShell>
      );
    case "card":
      return (
        <ThumbShell>
          <div className="w-44 rounded-lg border border-neutral-300 bg-white p-2.5 dark:border-neutral-700 dark:bg-neutral-900">
            <p className="m-0 text-[11px] font-semibold">Certificate of residency</p>
            <div className="mt-1.5 flex flex-col gap-1">
              <Bar className="w-full" />
              <Bar className="w-3/5" />
            </div>
          </div>
        </ThumbShell>
      );
    case "checkbox":
      return (
        <ThumbShell>
          <div className="flex flex-col gap-1.5">
            <span className="flex items-center gap-2 text-[11px]"><CheckBox state="checked" /> Valid ID</span>
            <span className="flex items-center gap-2 text-[11px]"><CheckBox state="indeterminate" /> Some selected</span>
            <span className="flex items-center gap-2 text-[11px]"><CheckBox state="empty" /> Consent</span>
          </div>
        </ThumbShell>
      );
    case "code-block":
      return (
        <ThumbShell wide>
          <div className="w-full max-w-56 rounded-lg bg-neutral-900 p-2.5 font-mono text-[9px] leading-4 text-neutral-300 dark:bg-neutral-800">
            <p className="m-0 text-neutral-500">{"// copy-in source"}</p>
            <p className="m-0"><span className="text-sky-400">const</span> form = useForm()</p>
          </div>
        </ThumbShell>
      );
    case "combobox":
      return (
        <ThumbShell>
          <div className={rowBox}>
            <div className="flex h-7 items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-2 text-[11px] text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900">
              <SearchIcon size={12} className="opacity-60" />
              <span className="flex-1">Search services…</span>
              <ChevronIcon size={12} className="opacity-60" />
            </div>
            <div className="rounded-md border border-neutral-300 bg-white px-2 py-1 text-[11px] font-medium dark:border-neutral-700 dark:bg-neutral-900">
              National ID, PhilSys
            </div>
          </div>
        </ThumbShell>
      );
    case "command-menu":
      return (
        <ThumbShell>
          <div className="w-40 rounded-lg border border-neutral-300 bg-white p-1.5 shadow-[var(--shadow-3)] dark:border-neutral-700 dark:bg-neutral-900">
            <p className="m-0 flex items-center gap-1.5 px-1.5 py-1 text-[11px] text-neutral-500">
              <SearchIcon size={12} className="opacity-60" /> Search…
            </p>
            <p className="m-0 rounded bg-neutral-100 px-1.5 py-1 text-[11px] font-medium dark:bg-neutral-800">Go to Button ↵</p>
            <p className="m-0 px-1.5 py-1 text-[11px] text-neutral-500">Toggle theme</p>
          </div>
        </ThumbShell>
      );
    case "date-picker":
      return (
        <ThumbShell>
          <div className="flex h-8 w-44 items-center gap-2 rounded-md border border-neutral-300 bg-white px-2.5 text-[12px] dark:border-neutral-700 dark:bg-neutral-900">
            <CalendarIcon size={14} className="opacity-60" />
            <span>Dec 16, 2026</span>
            <ChevronIcon size={12} className="ml-auto opacity-60" />
          </div>
        </ThumbShell>
      );
    case "dialog":
      return (
        <ThumbShell>
          <div className="flex flex-col items-center gap-2">
            <Button size="compact">Open dialog</Button>
            <div className="w-44 rounded-lg border border-neutral-300 bg-white p-2.5 shadow-[var(--shadow-3)] dark:border-neutral-700 dark:bg-neutral-900">
              <p className="m-0 text-[11px] font-semibold">Copy reference?</p>
              <div className="mt-1.5 flex justify-end gap-1.5">
                <span className="rounded border border-neutral-300 px-1.5 py-0.5 text-[9px] dark:border-neutral-700">Cancel</span>
                <span className="rounded bg-neutral-900 px-1.5 py-0.5 text-[9px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">Copy</span>
              </div>
            </div>
          </div>
        </ThumbShell>
      );
    case "empty-state":
      return (
        <ThumbShell wide>
          <div className="w-full max-w-48 origin-center scale-[0.85]">
            <EmptyState size="card" variant="icon" icon="inbox" title="No applications yet" description="Start one and it appears here." />
          </div>
        </ThumbShell>
      );
    case "field":
      return (
        <ThumbShell>
          <div className="flex w-44 flex-col gap-1">
            <span className="text-[11px] font-medium">Reference number</span>
            <Input aria-label="Reference number" placeholder="2026-…" className="h-7" />
            <span className="text-[10px] text-neutral-500">Found on your receipt.</span>
          </div>
        </ThumbShell>
      );
    case "file-upload":
      return (
        <ThumbShell wide>
          <div className="flex w-full max-w-56 flex-col items-center gap-1 rounded-lg border border-dashed border-neutral-400 bg-white/60 px-3 py-2.5 dark:border-neutral-600 dark:bg-neutral-900/60">
            <span className="text-[11px] font-medium">Drop files here</span>
            <span className="text-[10px] text-neutral-500">PDF or image, up to 5 MB</span>
          </div>
        </ThumbShell>
      );
    case "input-otp":
      return (
        <ThumbShell>
          <div className="flex gap-1">
            {["4", "8", "2", "9", "", ""].map((digit, i) => (
              <span
                key={i}
                className={cn(
                  "flex h-8 w-7 items-center justify-center rounded-md border bg-white font-mono text-[12px] font-medium dark:bg-neutral-900",
                  digit ? "border-neutral-400 dark:border-neutral-500" : "border-neutral-300 dark:border-neutral-700",
                  i === 3 && "mr-2"
                )}
              >
                {digit}
              </span>
            ))}
          </div>
        </ThumbShell>
      );
    case "input":
      return (
        <ThumbShell>
          <div className="w-44">
            <Input aria-label="Search" placeholder="Search services…" className="h-8" />
          </div>
        </ThumbShell>
      );
    case "on-this-page":
      return (
        <ThumbShell>
          <div className="w-36 border-l border-neutral-300 pl-3 dark:border-neutral-700">
            <p className="m-0 border-l-2 border-neutral-900 py-0.5 pl-2 text-[11px] font-medium dark:border-neutral-100">Usage</p>
            <p className="m-0 py-0.5 pl-2 text-[11px] text-neutral-500">Props</p>
            <p className="m-0 py-0.5 pl-2 text-[11px] text-neutral-500">Accessibility</p>
          </div>
        </ThumbShell>
      );
    case "pagination":
      return (
        <ThumbShell>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={cn(
                  "flex size-6 items-center justify-center rounded-md text-[11px]",
                  n === 2 ? "bg-neutral-900 font-medium text-white dark:bg-neutral-100 dark:text-neutral-900" : "text-neutral-600 dark:text-neutral-400"
                )}
              >
                {n}
              </span>
            ))}
            <span className="px-0.5 text-[11px] text-neutral-400">…</span>
            <span className="flex size-6 items-center justify-center rounded-md text-[11px] text-neutral-600 dark:text-neutral-400">9</span>
          </div>
        </ThumbShell>
      );
    case "popover":
      return (
        <ThumbShell>
          <div className="relative flex h-full w-full items-center justify-center">
            <Button size="compact" variant="outline">Details</Button>
            <div className="absolute right-2 top-2 w-36 rounded-lg border border-neutral-300 bg-white p-2 shadow-[var(--shadow-3)] dark:border-neutral-700 dark:bg-neutral-900">
              <p className="m-0 text-[11px] font-medium">Reference 2026-0271</p>
              <p className="m-0 mt-0.5 text-[10px] text-neutral-500">Valid for thirty days.</p>
            </div>
          </div>
        </ThumbShell>
      );
    case "progress":
      return (
        <ThumbShell>
          <div className="flex w-40 flex-col gap-2.5">
            <Progress label="Upload" value={65} showValue />
            <div className="h-1.5 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
              <div className="h-full w-1/3 animate-pulse rounded-full bg-neutral-500" />
            </div>
          </div>
        </ThumbShell>
      );
    case "radio-group":
      return (
        <ThumbShell>
          <div className="flex flex-col gap-1.5">
            <span className="flex items-center gap-2 text-[11px]"><RadioDot on /> Laguna</span>
            <span className="flex items-center gap-2 text-[11px]"><RadioDot /> Cavite</span>
            <span className="flex items-center gap-2 text-[11px]"><RadioDot /> Batangas</span>
          </div>
        </ThumbShell>
      );
    case "scroll-area":
      return (
        <ThumbShell>
          <div className="relative h-20 w-44 overflow-hidden rounded-md border border-neutral-300 bg-white px-2 py-1.5 dark:border-neutral-700 dark:bg-neutral-900">
            {["Birth certificate", "Passport renewal", "Driver's license", "Business permit"].map((label) => (
              <p key={label} className="m-0 py-0.5 text-[11px]">{label}</p>
            ))}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-white to-transparent dark:from-neutral-900" />
          </div>
        </ThumbShell>
      );
    case "segmented-control":
      return (
        <ThumbShell>
          <div className="flex rounded-lg border border-neutral-300 bg-white p-1 dark:border-neutral-700 dark:bg-neutral-900">
            <span className="rounded-md bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
              Default
            </span>
            <span className="px-2.5 py-1 text-[11px] text-neutral-500">Compact</span>
            <span className="px-2.5 py-1 text-[11px] text-neutral-500">Spacious</span>
          </div>
        </ThumbShell>
      );
    case "select":
      return (
        <ThumbShell>
          <div className="flex h-8 w-44 items-center justify-between rounded-md border border-neutral-300 bg-white px-2.5 text-[12px] dark:border-neutral-700 dark:bg-neutral-900">
            <span>Laguna</span>
            <ChevronIcon size={12} className="opacity-60" />
          </div>
        </ThumbShell>
      );
    case "sheet":
      return (
        <ThumbShell wide>
          <div className="flex h-full w-full items-stretch justify-end">
            <div className="w-40 border-l border-neutral-300 bg-white p-2.5 dark:border-neutral-700 dark:bg-neutral-900">
              <p className="m-0 text-[11px] font-semibold">Reference details</p>
              <div className="mt-1.5 flex flex-col gap-1">
                <Bar className="w-full" />
                <Bar className="w-2/3" />
              </div>
            </div>
          </div>
        </ThumbShell>
      );
    case "skeleton":
      return (
        <ThumbShell>
          <div className="flex w-44 flex-col gap-1.5">
            <Skeleton className="h-3 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </ThumbShell>
      );
    case "slider":
      return (
        <ThumbShell wide>
          <div className="w-full max-w-56">
            <Slider size="compact" label="Volume" value={60} onChange={() => {}} formatValue={(v) => `${v}%`} valuePosition="right" />
          </div>
        </ThumbShell>
      );
    case "switch":
      return (
        <ThumbShell>
          <Switch label="Notifications" checked onToggle={() => {}} />
        </ThumbShell>
      );
    case "table":
      return (
        <ThumbShell wide>
          <div className="w-full max-w-60 overflow-hidden rounded-md border border-neutral-300 bg-white text-[10px] dark:border-neutral-700 dark:bg-neutral-900">
            <div className="grid grid-cols-[1fr_auto] gap-2 border-b border-neutral-200 bg-neutral-50 px-2 py-1 font-medium dark:border-neutral-800 dark:bg-neutral-800/60">
              <span>Applicant</span>
              <span>Status</span>
            </div>
            {[
              ["Juan Dela Cruz", "Approved"],
              ["Maria Clara", "Pending"],
            ].map(([name, status]) => (
              <div key={name} className="grid grid-cols-[1fr_auto] gap-2 border-b border-neutral-100 px-2 py-1 last:border-b-0 dark:border-neutral-800">
                <span>{name}</span>
                <span className="text-neutral-500">{status}</span>
              </div>
            ))}
          </div>
        </ThumbShell>
      );
    case "tabs":
      return (
        <ThumbShell>
          <div className="flex rounded-lg bg-neutral-200/70 p-0.5 dark:bg-neutral-800">
            {["Details", "Documents", "Status"].map((label, i) => (
              <span
                key={label}
                className={cn(
                  "rounded-md px-2.5 py-1 text-[11px]",
                  i === 0 ? "bg-white font-medium shadow-[var(--shadow-1)] dark:bg-neutral-900" : "text-neutral-500"
                )}
              >
                {label}
              </span>
            ))}
          </div>
        </ThumbShell>
      );
    case "textarea":
      return (
        <ThumbShell>
          <div className="w-44">
            <Textarea aria-label="Notes" placeholder="Notes for the applicant…" rows={2} />
          </div>
        </ThumbShell>
      );
    case "tooltip":
      return (
        <ThumbShell>
          <div className="relative flex items-center justify-center">
            <div className="absolute -top-6 rounded-md bg-neutral-900 px-2 py-1 text-[10px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
              Copy reference
            </div>
            <span className="border-b border-dotted border-neutral-400 text-[12px]">Hover me</span>
          </div>
        </ThumbShell>
      );
    case "status-tracker":
      return (
        <ThumbShell>
          <div className="flex flex-col">
            {["done", "attention", "todo"].map((state, i) => (
              <div key={state} className="flex gap-2">
                <span className="flex flex-col items-center">
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full text-[10px] font-semibold",
                      state === "done" && "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900",
                      state === "attention" && "border-2 border-destructive text-destructive",
                      state === "todo" && "border border-neutral-300 text-neutral-400 dark:border-neutral-700"
                    )}
                  >
                    {state === "done" ? "✓" : i + 1}
                  </span>
                  {i < 2 ? <span className={cn("my-0.5 h-3 w-px", state === "done" ? "bg-neutral-400" : "bg-neutral-300 dark:bg-neutral-700")} /> : null}
                </span>
                <span className={cn("h-1.5 w-20 self-center rounded-full", state === "todo" ? "bg-neutral-200 dark:bg-neutral-800" : "bg-neutral-300 dark:bg-neutral-600")} />
              </div>
            ))}
          </div>
        </ThumbShell>
      );
    case "stepper":
      return (
        <ThumbShell>
          <div className="flex flex-col">
            {[
              { n: "✓", state: "done" },
              { n: "2", state: "current" },
              { n: "3", state: "todo" },
            ].map((step, i) => (
              <div key={step.n} className="flex gap-2">
                <span className="flex flex-col items-center">
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full text-[10px] font-semibold",
                      step.state === "done" && "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900",
                      step.state === "current" && "border-2 border-neutral-900 dark:border-neutral-100",
                      step.state === "todo" && "border border-neutral-300 text-neutral-400 dark:border-neutral-700"
                    )}
                  >
                    {step.n}
                  </span>
                  {i < 2 ? <span className={cn("my-0.5 h-3 w-px", step.state === "done" ? "bg-neutral-400" : "bg-neutral-300 dark:bg-neutral-700")} /> : null}
                </span>
                <span className={cn("h-1.5 w-20 self-center rounded-full", step.state === "todo" ? "bg-neutral-200 dark:bg-neutral-800" : "bg-neutral-300 dark:bg-neutral-600")} />
              </div>
            ))}
          </div>
        </ThumbShell>
      );
    default:
      return (
        <ThumbShell>
          <div className={rowBox}>
            <Bar className="w-2/3" />
            <Bar className="w-full" />
          </div>
        </ThumbShell>
      );
  }
}
