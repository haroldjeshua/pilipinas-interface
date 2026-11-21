"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useIcons } from "@/lib/icon-context";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-neutral-200 py-4 first:border-0 first:pt-0 dark:border-neutral-800">
      <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">{label}</p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

export function ButtonDemo() {
  const icons = useIcons();
  const ArrowRight = icons["arrow-right"];
  const StarIcon = icons.star;

  return (
    <div className="not-typeset w-full">
      <Row label="Modifiers">
        <Button variant="primary">Contained</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="ghost">Flat</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Alert</Button>
      </Row>
      <Row label="States">
        <Button>Idle</Button>
        <Button loading>Working</Button>
        <Button active>Active</Button>
        <Button disabled>Unavailable</Button>
      </Row>
      <Row label="With icons">
        <Button leadingIcon={ArrowRight}>Continue</Button>
        <Button variant="outline" trailingIcon={ArrowRight}>Next step</Button>
        <Button size="icon" aria-label="Mark as important">
          <StarIcon size={16} strokeWidth={1.5} aria-hidden />
        </Button>
      </Row>
      <Row label="Sizes">
        <Button size="default">Default</Button>
        <Button size="compact">Compact</Button>
        <Button size="icon" aria-label="Add">
          <span aria-hidden>+</span>
        </Button>
        <Button size="icon-compact" aria-label="Add compact">
          <span aria-hidden>+</span>
        </Button>
      </Row>
    </div>
  );
}
