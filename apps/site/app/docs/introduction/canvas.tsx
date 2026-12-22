"use client";

import { useState, type ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

function Item({ tag, children, bare = false }: { tag?: string; children: ReactNode; bare?: boolean }) {
  return (
    <div className="mb-4 break-inside-avoid">
      <div
        className={cn(
          !bare && "rounded-2xl bg-white p-5 shadow-[var(--shadow-2)] ring-1 ring-black/[0.04] dark:bg-neutral-900 dark:ring-white/[0.06]"
        )}
      >
        {children}
      </div>
      {tag ? (
        <p className="m-0 mt-2 font-mono text-[10px] tracking-wide text-neutral-400 dark:text-neutral-500">{tag}</p>
      ) : null}
    </div>
  );
}

const CALENDAR_OFFSET = 1; // Dec 1, 2026 is a Tuesday
const CALENDAR_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

/** Live components canvas: real registry pieces on one ground, plus static faux specimens. */
export function ComponentsCanvas({ registryCount }: { registryCount: number }) {
  const [receipts, setReceipts] = useState(true);
  const [remember, setRemember] = useState(false);

  return (
    <div className="columns-1 gap-4 min-[560px]:columns-2 lg:columns-3" aria-label="Canvas of live Pilipinas Interface components">
      <Item tag={`${registryCount} registry items, still growing`} bare>
        <p className="m-0 font-display text-[64px] font-medium leading-none tabular-nums text-neutral-900 dark:text-neutral-50">
          {registryCount}
        </p>
        <p className="m-0 mt-2 max-w-[26ch] text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          Components, patterns, and themes. One registry, source you own.
        </p>
      </Item>

      <Item tag="@pilipinas/button">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="compact">Submit application</Button>
          <Button size="compact" variant="secondary">
            Cancel
          </Button>
          <Button size="compact" variant="tertiary">
            Skip for now
          </Button>
        </div>
      </Item>

      <Item tag="@pilipinas/field + input">
        <Field>
          <FieldLabel htmlFor="canvas-name">Full name</FieldLabel>
          <Input id="canvas-name" autoComplete="name" placeholder="Your full name" />
          <FieldDescription>As written on your ID.</FieldDescription>
        </Field>
      </Item>

      <Item tag="@pilipinas/badge">
        <div className="flex flex-wrap items-center gap-2">
          <Badge color="emerald" variant="dot">Active</Badge>
          <Badge color="amber" variant="dot">Proposed</Badge>
          <Badge color="blue" variant="solid">In progress</Badge>
          <Badge variant="ghost">Draft</Badge>
        </div>
      </Item>

      <Item tag="@pilipinas/switch + checkbox">
        <div className="flex flex-col gap-4">
          <Switch label="Email receipts" checked={receipts} onToggle={() => setReceipts((v) => !v)} />
          <label className="flex items-start gap-3 text-[13px] leading-5 text-neutral-800 dark:text-neutral-200">
            <Checkbox checked={remember} onCheckedChange={(next: boolean) => setRemember(next)} />
            Remember this device
          </label>
        </div>
      </Item>

      <Item tag="@pilipinas/input-otp — specimen">
        <div className="flex items-center gap-2" aria-hidden="true">
          {["4", "8", "1", "7"].map((digit, i) => (
            <span
              key={i}
              className={cn(
                "flex size-11 items-center justify-center rounded-lg border font-mono text-[15px] tabular-nums",
                i === 3
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-300 text-neutral-800 dark:border-neutral-600 dark:text-neutral-200"
              )}
            >
              {digit}
            </span>
          ))}
        </div>
        <p className="sr-only">One-time code, four digits entered.</p>
        <p className="m-0 mt-3 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">One-time code</p>
      </Item>

      <Item tag="@pilipinas/progress">
        <Progress label="Smoke installs in CI" value={100} max={100} showValue />
        <p className="m-0 mt-2 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          Every registry item, installed into a fresh project on every push.
        </p>
      </Item>

      <Item tag="@pilipinas/avatar">
        <AvatarGroup max={4}>
          {["Maria Santos", "Jose Reyes", "Ana Lim", "Carlo Dizon", "Rosa Porte", "Ben Aquino"].map((name) => (
            <Avatar key={name} name={name}>
              <AvatarFallback />
            </Avatar>
          ))}
        </AvatarGroup>
        <p className="m-0 mt-3 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          People and organizations, image or initials.
        </p>
      </Item>

      <Item tag="@pilipinas/calendar — specimen">
        <div aria-hidden="true">
          <div className="grid grid-cols-7 gap-1 text-center">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
              <span key={day} className="pb-1 text-[10px] font-medium text-neutral-400 dark:text-neutral-500">
                {day}
              </span>
            ))}
            {Array.from({ length: CALENDAR_OFFSET }, (_, i) => (
              <span key={`blank-${i}`} />
            ))}
            {CALENDAR_DAYS.map((day) => (
              <span
                key={day}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-full text-[11px] tabular-nums",
                  day === 22
                    ? "bg-neutral-900 font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
                    : "text-neutral-600 dark:text-neutral-300"
                )}
              >
                {day}
              </span>
            ))}
          </div>
        </div>
        <p className="sr-only">December 2026. The 22nd is selected.</p>
        <p className="m-0 mt-3 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">December 2026</p>
      </Item>

      <Item tag="@pilipinas/accordion — specimen">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800">
          <details className="group py-3">
            <summary className="cursor-pointer text-[13px] font-medium text-neutral-800 marker:hidden dark:text-neutral-200">
              Can I change a component after installing it?
            </summary>
            <p className="m-0 mt-2 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
              Yes. Source lands in your project and stays yours. Variants and tokens are the
              supported way to change it first.
            </p>
          </details>
          <details className="group py-3">
            <summary className="cursor-pointer text-[13px] font-medium text-neutral-800 marker:hidden dark:text-neutral-200">
              What does the registry verify?
            </summary>
            <p className="m-0 mt-2 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
              Every item installs into a fresh project, type-checks, and builds, in CI, before it
              ships.
            </p>
          </details>
        </div>
      </Item>
    </div>
  );
}
