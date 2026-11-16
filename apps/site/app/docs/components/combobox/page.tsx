import type { Metadata } from "next";
import { InstallCommand } from "@/components/copy-button";
import { ComboboxDemo } from "./combobox-demo";
import { LocationDemo } from "./location-demo";

export const metadata: Metadata = {
  title: "Combobox",
};

export default function ComboboxPage() {
  return (
    <article className="typeset max-w-2xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">Components</p>
      <h1>Combobox</h1>
      <p>
        Type to filter, arrow to move, Enter to pick. The list lives one keyboard journey away —
        never a separate dialog, never a dead end with no results.
      </p>

      <div className="not-prose my-5 max-w-xs">
        <ComboboxDemo />
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add https://www.fluidfunctionalism.com/r/combobox.json" />
      </div>

      <h2>When to use</h2>
      <p>
        Use a combobox when the option set is large enough to warrant search — places, agencies,
        categories — but small enough to enumerate. For a closed set of three to seven, use a
        select or segmented control instead.
      </p>

      <h2>For Philippine locations</h2>
      <p>
        Administrative region selection from the PSGC hierarchy. Provinces, cities and barangays
        are injected by the consumer from a verified PSA export (quarterly, no official API) — they
        are never bundled stale.
      </p>
      <div className="not-prose my-4 w-72">
        <LocationDemo />
      </div>
    </article>
  );
}
