"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Banner,
  BannerDescription,
  BannerTitle,
} from "@/components/ui/banner";
import { LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { cn } from "@/lib/utils";

type StateKey =
  | "default"
  | "loading"
  | "empty"
  | "error"
  | "success"
  | "disabled"
  | "offline"
  | "pending";

interface StateInfo {
  key: StateKey;
  label: string;
  group: string;
  signal: string;
  tone: string;
  message: string;
  badge?: { color: "gray" | "red" | "emerald" | "amber" | "blue"; variant: "solid" | "dot"; label: string };
  action: string;
  actionVariant: "primary" | "secondary" | "tertiary";
  loading?: boolean;
  disabled?: boolean;
  says: string;
  keeps: string;
  next: string;
  announce: string;
}

const STATES: StateInfo[] = [
  {
    key: "default",
    label: "Default",
    group: "Known result",
    signal: "Next action visible",
    tone: "var(--foreground)",
    message: "One application is ready for review. Bring one valid ID when you claim it.",
    badge: { color: "amber", variant: "dot", label: "For review" },
    action: "View application",
    actionVariant: "primary",
    says: "Where things stand",
    keeps: "Nothing to recover",
    next: "The affirmative action",
    announce: "No announcement needed on load",
  },
  {
    key: "loading",
    label: "Loading",
    group: "Work in progress",
    signal: "Result unknown",
    tone: "var(--info)",
    message: "Checking your reference with the issuing office.",
    action: "Checking",
    actionVariant: "primary",
    loading: true,
    says: "Work is happening, not that it failed",
    keeps: "The request you just made",
    next: "Wait, or leave and come back",
    announce: "aria-busy on the control",
  },
  {
    key: "empty",
    label: "Empty",
    group: "Known result",
    signal: "Nothing to show yet",
    tone: "var(--muted-foreground)",
    message: "You have no applications yet. Your saved drafts will appear here.",
    action: "New application",
    actionVariant: "primary",
    says: "Why it is empty, not just that it is",
    keeps: "The surrounding page",
    next: "The one action that fills it",
    announce: "Read as ordinary content",
  },
  {
    key: "error",
    label: "Error",
    group: "Blocked",
    signal: "Failed, needs retry",
    tone: "var(--destructive)",
    message: "We could not reach the service. Your answers are still on this device.",
    badge: { color: "red", variant: "dot", label: "Could not submit" },
    action: "Retry submission",
    actionVariant: "secondary",
    says: "What failed and what survived",
    keeps: "Everything the person typed",
    next: "Retry beside the message",
    announce: "role=alert, linked to the field",
  },
  {
    key: "success",
    label: "Success",
    group: "Known result",
    signal: "Done, with a reference",
    tone: "var(--success)",
    message: "Reference 2026-0271-8891. Keep this number to check your status.",
    badge: { color: "emerald", variant: "solid", label: "Submitted" },
    action: "Copy reference",
    actionVariant: "tertiary",
    says: "Confirmation, then the durable detail",
    keeps: "The reference number",
    next: "Copy it or check status later",
    announce: "Polite, without stealing focus",
  },
  {
    key: "disabled",
    label: "Disabled",
    group: "Blocked",
    signal: "Exists, not yet usable",
    tone: "var(--muted-foreground)",
    message: "Online filing opens on 3 December. The form is shown for reference only.",
    badge: { color: "gray", variant: "solid", label: "Unavailable" },
    action: "Submit application",
    actionVariant: "primary",
    disabled: true,
    says: "The condition, with a date or reason",
    keeps: "The control in place",
    next: "When it opens, and where",
    announce: "Native disabled semantics",
  },
  {
    key: "offline",
    label: "Offline",
    group: "Work in progress",
    signal: "Connection interrupted",
    tone: "var(--warning)",
    message: "Your draft is saved on this device. We will submit it when the connection returns.",
    action: "Retry when online",
    actionVariant: "secondary",
    says: "A network failure, not a failed form",
    keeps: "The draft, locally",
    next: "Automatic retry on reconnect",
    announce: "Polite status, not a modal",
  },
  {
    key: "pending",
    label: "Pending",
    group: "Work in progress",
    signal: "Accepted, not final",
    tone: "var(--warning)",
    message: "Reference 2026-0271-8891 is under review. We will notify you when a decision is ready.",
    badge: { color: "amber", variant: "dot", label: "Under review" },
    action: "Check status",
    actionVariant: "tertiary",
    says: "Accepted, then what happens next",
    keeps: "The reference and the timeline",
    next: "Where and when to check back",
    announce: "No focus change",
  },
] as const;

function Mini({ state }: { state: StateInfo }) {
  if (state.key === "loading") {
    return (
      <span
        aria-hidden
        className="inline-block size-4 rounded-full border-2 border-current border-t-transparent"
        style={{ color: state.tone, animation: "spinner-turn 1s linear infinite" }}
      />
    );
  }
  if (state.key === "empty") {
    return <span className="h-4 w-8 rounded border border-dashed border-neutral-400 dark:border-neutral-600" />;
  }
  if (state.key === "default") {
    return <span className="h-3 w-12 rounded-sm bg-neutral-800 dark:bg-neutral-200" />;
  }
  return (
    <Badge color={state.badge?.color ?? "gray"} variant={state.badge?.variant ?? "dot"}>
      {state.badge?.label ?? state.label}
    </Badge>
  );
}

/** One vocabulary, eight conditions. The atlas is the selector; the panel
 *  below it keeps the layout still while the words and recovery action change. */
export function StatesExplorer() {
  const [active, setActive] = useState<StateKey>("default");
  const current = STATES.find((item) => item.key === active) ?? STATES[0];

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Interface conditions · not component variants
        </span>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
          {current.group}
        </span>
      </LabToolbar>

      <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4 lg:grid-cols-8">
        {STATES.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={active === item.key}
            onClick={() => setActive(item.key)}
            className={cn(
              "flex min-h-20 flex-col items-start justify-between gap-2 rounded-xl border p-2.5 text-left transition-[background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
              active === item.key
                ? "border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900/40"
                : "border-neutral-200 hover:bg-[var(--hover)] dark:border-neutral-800"
            )}
          >
            <span className="text-[12px] font-semibold capitalize text-neutral-900 dark:text-neutral-100">
              {item.label}
            </span>
            <Mini state={item} />
          </button>
        ))}
      </div>

      <div className="grid gap-4 border-t border-neutral-200 p-4 dark:border-neutral-800 md:grid-cols-[1fr_240px] md:p-5">
        <div className="flex min-h-44 flex-col justify-center gap-3 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
          {current.key === "offline" ? (
            <Banner status="warning" variant="inline" className="w-full">
              <BannerTitle>You are offline</BannerTitle>
              <BannerDescription>{current.message}</BannerDescription>
            </Banner>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  aria-hidden
                  className="inline-block size-2 rounded-full"
                  style={{ background: current.tone }}
                />
                <span className="text-[12px] font-medium text-neutral-700 dark:text-neutral-300">
                  {current.signal}
                </span>
                {current.badge ? (
                  <Badge color={current.badge.color} variant={current.badge.variant}>
                    {current.badge.label}
                  </Badge>
                ) : null}
              </div>
              <p className="m-0 text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
                {current.message}
              </p>
            </>
          )}
          <div>
            <Button
              size="compact"
              variant={current.actionVariant}
              loading={current.loading}
              disabled={current.disabled}
            >
              {current.action}
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          {[
            ["Says", current.says],
            ["Keeps", current.keeps],
            ["Next", current.next],
            ["Announce", current.announce],
          ].map(([label, value]) => (
            <div key={label} className="py-2 first:pt-0 last:pb-0 [&+&]:border-t [&+&]:border-neutral-200 dark:[&+&]:border-neutral-800">
              <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
                {label}
              </p>
              <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-600 dark:text-neutral-400">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <LabReadout>
        <span>state: {current.key}</span>
        <span>recovery action kept visible</span>
        <span>{current.announce}</span>
      </LabReadout>
    </LabFrame>
  );
}
