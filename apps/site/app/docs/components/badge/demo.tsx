"use client";

import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { useIcons } from "@/lib/icon-context";
import { ShapeProvider } from "@/lib/shape-context";

const COLORS = [
  "accent",
  "gray",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
] as const;

/** Opening canvas: the three variants on realistic status labels. */
export function BadgeDemo() {
  return (
    <>
      <Badge color="amber">For review</Badge>
      <Badge color="emerald">Published</Badge>
      <Badge color="blue">Budget approved</Badge>
      <Badge color="red" variant="dot">
        Delinquent
      </Badge>
      <Badge color="accent" variant="dot">
        Tracking
      </Badge>
      <Badge color="gray" variant="ghost">
        Archived
      </Badge>
    </>
  );
}

export function BadgeWorkflowDemo() {
  const icons = useIcons();
  const review = [
    { label: "Draft", color: "gray", icon: icons.circle },
    { label: "In progress", color: "orange", icon: icons.clock },
    { label: "In review", color: "blue", icon: icons["circle-alert"] },
    { label: "Completed", color: "emerald", icon: icons.check },
  ] as const;
  const tasks = [
    { label: "Todo", color: "gray", icon: icons.circle },
    { label: "In progress", color: "orange", icon: icons.clock },
    { label: "Testing", color: "blue", icon: icons.loader },
    { label: "Done", color: "emerald", icon: icons.check },
  ] as const;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-2">
        <p className="m-0 font-mono text-micro uppercase tracking-wide text-muted-foreground">
          Review
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {review.map(({ label, color, icon }) => (
            <Badge key={label} color={color} leadingIcon={icon}>
              {label}
            </Badge>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="m-0 font-mono text-micro uppercase tracking-wide text-muted-foreground">
          Task
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {tasks.map(({ label, color, icon }) => (
            <Badge key={label} color={color} leadingIcon={icon}>
              {label}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BadgeColorsDemo() {
  return (
    <>
      {COLORS.map((color) => (
        <Badge key={color} color={color}>
          {color}
        </Badge>
      ))}
    </>
  );
}

export function BadgeSizesDemo() {
  return (
    <>
      <Badge color="blue">Default · 24px</Badge>
      <Badge color="blue" size="compact">
        Compact · 20px
      </Badge>
      <Badge color="emerald" variant="dot">
        Default dot
      </Badge>
      <Badge color="emerald" variant="dot" size="compact">
        Compact dot
      </Badge>
    </>
  );
}

export function BadgeIconsDemo() {
  const icons = useIcons();
  return (
    <>
      <Badge color="emerald" leadingIcon={icons.check}>
        Ready
      </Badge>
      <Badge color="amber" leadingIcon={icons.clock}>
        Needs review
      </Badge>
      <Badge color="red" variant="dot" leadingIcon={icons["circle-alert"]}>
        Failed
      </Badge>
      <TooltipProvider>
        <Tooltip content="Submitted November 20, 2026">
          <Badge color="blue" leadingIcon={icons.search}>
            Tracked
          </Badge>
        </Tooltip>
      </TooltipProvider>
    </>
  );
}

export function BadgeBorderlessDemo() {
  return (
    <>
      <div className="flex w-full max-w-sm flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <span className="text-body text-foreground">Scholarship application</span>
          <Badge color="emerald" variant="ghost">
            Published
          </Badge>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-body text-foreground">Barangay clearance</span>
          <Badge color="amber" variant="ghost">
            For review
          </Badge>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-body text-foreground">Old application</span>
          <Badge color="gray" variant="ghost">
            Archived
          </Badge>
        </div>
      </div>
      <ShapeProvider defaultShape="sharp">
        <Badge color="gray" variant="ghost">
          Sharp ghost
        </Badge>
      </ShapeProvider>
    </>
  );
}
