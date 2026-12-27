"use client";

import { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardGroup,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useIcons } from "@/lib/icon-context";
import { nestedRadius, useShape } from "@/lib/shape-context";

/** Opening canvas: one record as a metric summary. The framed step is a
 *  single inset surface inside the card (current surface +1), following the
 *  nesting law, not a Card inside a Card. */
export function CardDemo() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <Card>
        <CardHeader>
          <CardTitle>Scholarship applications</CardTitle>
          <CardAction>
            <Badge color="amber" variant="dot">For review</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border bg-surface-2 p-4">
            <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-[26px] leading-none tabular-nums text-foreground">214</span>
              <Badge color="emerald" variant="dot">96 forwarded</Badge>
            </p>
            <p className="m-0 mt-2 text-[12px] leading-5 text-muted-foreground">
              Received this intake. The rest are waiting on school endorsement before the district
              office can review them.
            </p>
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <span className="text-[11px] text-muted-foreground">Updated 2 hours ago</span>
          <Button size="compact" variant="tertiary">View list</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

/** Collections belong to CardGroup: separated outlined tiles in a 2-column
 *  grid, each tile still one record with one number and one next step. */
export function CardMetricsDemo() {
  const metrics = [
    { label: "Received", value: "214", delta: "+18 this week", scope: "cobalt" },
    { label: "Forwarded to district", value: "96", delta: "45% of intake", scope: "emerald" },
    { label: "On hold", value: "12", delta: "Missing school form", scope: "amber" },
    { label: "Released grants", value: "₱750.00", delta: "Per scholar · monthly", scope: "crimson" },
  ] as const;
  return (
    <div className="mx-auto w-full max-w-xl">
      <CardGroup columns={2} separated border="outlined" fluidHover={false}>
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                <span
                  aria-hidden
                  className="size-2 rounded-full"
                  style={{ background: `var(--ph-${metric.scope}-500, var(--ph-cobalt-500))` }}
                />
                {metric.label}
              </span>
            </CardHeader>
            <CardContent>
              <p className="m-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-mono text-[22px] leading-none tabular-nums text-foreground">{metric.value}</span>
                <span className="text-[11px] text-muted-foreground">{metric.delta}</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </CardGroup>
    </div>
  );
}

/** Inline orientation: rows for dense record lists. Media leads, the header
 *  is the text column, the footer trails right-aligned. */
export function CardInlineDemo() {
  const icons = useIcons();
  const FileIcon = icons.file;
  const rows = [
    { ref: "BRGY-2026-0041", name: "Maria Clara Santos", detail: "Barangay clearance · San Antonio", status: "Ready for pickup", color: "emerald" as const },
    { ref: "BRGY-2026-0042", name: "Jose Protacio Rizal", detail: "Certificate of indigency · Poblacion", status: "For signature", color: "amber" as const },
    { ref: "BRGY-2026-0043", name: "Ana Maria Luna", detail: "Barangay ID application · Bagong Silang", status: "Incomplete files", color: "red" as const },
  ];
  return (
    <div className="mx-auto w-full max-w-xl">
      <CardGroup orientation="inline" border="outlined" fluidHover={false}>
        {rows.map((row) => (
          <Card key={row.ref}>
            <CardMedia icon={FileIcon} />
            <CardHeader>
              <CardTitle>{row.name}</CardTitle>
              <CardDescription>{row.detail} · {row.ref}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Badge color={row.color} variant="dot">{row.status}</Badge>
            </CardFooter>
          </Card>
        ))}
      </CardGroup>
    </div>
  );
}

/** A card that asks for one decision: title and reason up top, price or
 *  consequence in the body, two actions in the footer. One brand action. */
export function CardCtaDemo() {
  return (
    <div className="mx-auto w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Link your school records</CardTitle>
          <CardDescription>
            Connect your Learner Reference Number so scholarship releases post without a trip to
            the district office. Takes about two minutes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="m-0 text-[13px] leading-6 text-muted-foreground">
            You can unlink anytime. The school keeps its own copy either way.
          </p>
        </CardContent>
        <CardFooter className="gap-2">
          <Button variant="brand" size="compact" className="flex-1">Link records</Button>
          <Button variant="secondary" size="compact" className="flex-1">Not now</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

/** Service rows: a media tile, the service name, its status, and what it
 *  does in one line. The row is the record; the link is the card. */
export function CardServicesDemo() {
  const icons = useIcons();
  const rows = [
    { icon: icons.file, name: "PSA birth certificate requests", status: "Available", color: "gray" as const, body: "Order a copy for enrollment requirements. Pickup at the municipal hall or delivery to your barangay." },
    { icon: icons.heart, name: "PhilHealth membership lookup", status: "Connected", color: "emerald" as const, body: "Check an active membership and contribution status before you file a claim or a hospital admission." },
    { icon: icons.users, name: "4Ps household schedule", status: "Scheduled", color: "amber" as const, body: "Health grant release dates and venue by barangay. Bring your 4Ps ID and the household notice." },
  ];
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
      {rows.map((row) => (
        <Card key={row.name} href="/docs/components/card" label={row.name}>
          <CardHeader>
            <CardMedia icon={row.icon} />
            <CardTitle>{row.name}</CardTitle>
            <CardAction>
              <Badge color={row.color} variant="dot">{row.status}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="m-0 text-[13px] leading-6 text-muted-foreground">{row.body}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/** Optional media-led tile: the media sits in a 4px frame inside the card
 *  shell, with its corners computed concentric (outer - inset - border).
 *  The plain card remains the default; this frame is a choice for tiles
 *  that lead with imagery, not a requirement. */
export function CardNestedDemo() {
  const icons = useIcons();
  const MailIcon = icons.mail;
  const shape = useShape();
  const innerRadius = nestedRadius(shape.containerRadius, 4, 1);
  return (
    <div className="mx-auto w-full max-w-[260px]">
      <Card>
        <div className="p-1">
          <div
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden"
            style={{
              borderRadius: innerRadius,
              backgroundImage: "linear-gradient(160deg, var(--ph-cobalt-400), var(--ph-cobalt-100))",
            }}
          >
            <MailIcon size={72} strokeWidth={1.5} className="text-white/90" aria-hidden />
            <span className="absolute right-2 top-2 rounded-full bg-white/85 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-neutral-700">
              DEMO
            </span>
          </div>
        </div>
        <CardHeader>
          <CardTitle>Liham</CardTitle>
          <CardDescription>Letter templates for barangay correspondence.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}

/** Persistent states live on the card itself: selected, disabled, and
 *  dismissible (the ✕ reveals on hover, focus, or touch press-and-hold via
 *  focus). Hover is not a state the card owns. */
export function CardStatesDemo() {
  const [dismissed, setDismissed] = useState(false);
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <div className="w-56">
        <Card selected label="Advisory selected">
          <CardHeader>
            <CardTitle>Signal advisory</CardTitle>
            <CardDescription>Quezon Province · gusts up to 85 km/h</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="m-0 text-[12px] leading-5 text-muted-foreground">Selected stays put when you move away.</p>
          </CardContent>
        </Card>
      </div>
      <div className="w-56">
        <Card disabled>
          <CardHeader>
            <CardTitle>Past release</CardTitle>
            <CardDescription>December 8 · Barangay Rizal hall</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="m-0 text-[12px] leading-5 text-muted-foreground">Disabled cards leave the tab order entirely.</p>
          </CardContent>
        </Card>
      </div>
      <div className="w-56">
        {dismissed ? (
          <button
            type="button"
            onClick={() => setDismissed(false)}
            className="w-full rounded-xl border border-dashed border-border p-4 text-[12px] text-muted-foreground outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--focus-ring,#6B97FF)]"
          >
            Dismissed. Undo.
          </button>
        ) : (
          <Card dismissible onDismiss={() => setDismissed(true)}>
            <CardHeader>
              <CardTitle>Office hours changed</CardTitle>
              <CardDescription>Assessor&apos;s office now closes at 4 PM</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="m-0 text-[12px] leading-5 text-muted-foreground">Hover or tab here, then use the ✕ in the corner.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
