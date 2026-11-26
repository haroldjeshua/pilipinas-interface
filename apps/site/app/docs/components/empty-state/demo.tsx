import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

export function EmptyStateDemo() {
  return (
    <div className="not-typeset grid w-full gap-3 md:grid-cols-2">
      <EmptyState
        title="No applications yet"
        description="Start a scholarship application and it will appear here."
        action={<Button size="compact">Start application</Button>}
      />
      <EmptyState
        size="compact"
        icon="search"
        title="No matching records"
        description="Try a different reference number or clear the filter."
        action={<Button size="compact" variant="tertiary">Clear filter</Button>}
      />
    </div>
  );
}
