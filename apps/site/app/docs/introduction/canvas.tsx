"use client";

import { useState, type ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputOTP } from "@/components/ui/input-otp";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsItem, TabsPanel } from "@/components/ui/tabs";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

function Item({ tag, children, bare = false }: { tag?: string; children: ReactNode; bare?: boolean }) {
  return (
    <div className="mb-4 break-inside-avoid">
      <div
        className={cn(
          !bare &&
            "rounded-2xl bg-white p-5 shadow-[var(--shadow-2)] ring-1 ring-black/[0.04] dark:bg-neutral-900 dark:ring-white/[0.06]"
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

const TABS = [
  { label: "Details", body: "Applicant name, reference number, and submission date." },
  { label: "Requirements", body: "One valid ID and a proof of address are required." },
  { label: "Status", body: "Documents are being checked. This usually takes a few days." },
] as const;

/** Live components canvas: real registry pieces on one ground. */
export function ComponentsCanvas({ registryCount }: { registryCount: number }) {
  const [receipts, setReceipts] = useState(true);
  const [remember, setRemember] = useState(false);
  const [otp, setOtp] = useState("4817");
  const [tab, setTab] = useState(0);
  const [household, setHousehold] = useState(3);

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

      <Item tag="@pilipinas/breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs">Records</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs">Scholarship grants</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>2026-0271</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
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

      <Item tag="@pilipinas/alert">
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Bring one valid ID</AlertTitle>
            <AlertDescription>
              Your application can be processed faster when the name on the ID matches the form.
            </AlertDescription>
          </AlertContent>
        </Alert>
      </Item>

      <Item tag="@pilipinas/input-otp">
        <Field>
          <FieldLabel>One-time code</FieldLabel>
          <InputOTP value={otp} onChange={setOtp} length={4} label="One-time code" />
          <FieldDescription>Enter the 4-digit code sent to your number.</FieldDescription>
        </Field>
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

      <Item tag="@pilipinas/tabs">
        <Tabs selectedIndex={tab} onSelect={setTab} idPrefix="canvas-tabs">
          {TABS.map((item, index) => (
            <TabsItem key={item.label} index={index} label={item.label} />
          ))}
        </Tabs>
        {TABS.map((item, index) => (
          <TabsPanel key={item.label} index={index} selectedIndex={tab} idPrefix="canvas-tabs">
            <p className="m-0 pt-3 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{item.body}</p>
          </TabsPanel>
        ))}
      </Item>

      <Item tag="@pilipinas/accordion">
        <Accordion type="multiple" defaultValue={["change", "verify"]} className="w-full">
          <AccordionItem value="change">
            <AccordionTrigger>Can I change a component after installing it?</AccordionTrigger>
            <AccordionContent>
              Yes. Source lands in your project and stays yours. Variants and tokens are the supported way to
              change it first.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="verify">
            <AccordionTrigger>What does the registry verify?</AccordionTrigger>
            <AccordionContent>
              Every item installs into a fresh project, type-checks, and builds in CI before it ships.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Item>

      <Item tag="@pilipinas/slider">
        <Slider
          label="Household size"
          value={household}
          onChange={(value) => setHousehold(value as number)}
          min={1}
          max={10}
          step={1}
        />
      </Item>
    </div>
  );
}
