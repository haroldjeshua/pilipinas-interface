"use client";

import { useState } from "react";
import { EmptyState, type EmptyStateVariant } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";

const VARIANTS: EmptyStateVariant[] = [
  "illustration",
  "spot",
  "tiles",
  "badge",
  "preview",
  "icon",
  "text",
];

export function EmptyStateDemo() {
  const [variant, setVariant] = useState<EmptyStateVariant>("illustration");

  return (
    <div className="not-typeset flex w-full flex-col gap-4">
      <SegmentedControl
        label="Empty state variant"
        options={VARIANTS.map((item) => ({ value: item, label: item }))}
        value={variant}
        onChange={(value) => setVariant(value as EmptyStateVariant)}
      />
      <div className="grid w-full gap-3 md:grid-cols-2">
        <EmptyState
          variant={variant}
          title="No applications yet"
          description="Start an application and it will appear here."
          action={<Button size="compact">Start application</Button>}
        />
        <EmptyState
          variant={variant}
          size="card"
          icon="search"
          title="No matching records"
          description="Try a different reference number or clear the filter."
          action={<Button size="compact" variant="tertiary">Clear filter</Button>}
        />
        <div className="md:col-span-2">
          <EmptyState
            variant={variant}
            size="inline"
            title="No dependents added"
            description="Add one to continue."
            action={<Button size="compact" variant="tertiary">Add dependent</Button>}
          />
        </div>
      </div>
    </div>
  );
}
