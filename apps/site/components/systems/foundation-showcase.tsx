import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contrastLabel, contrastRatio } from "@/lib/color-contrast";
import type { FoundationKey, FoundationRow } from "@/lib/systems/philsys-foundations";

/** One illustration per foundation, built from the registered components the
 *  site already ships. Nothing here is a second component library. */
export function FoundationShowcase({
  foundation,
  rows,
}: {
  foundation: FoundationKey;
  rows: readonly FoundationRow[];
}) {
  return (
    <section aria-labelledby="usage">
      <h2 id="usage" className="scroll-mt-16 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
        Where it shows up
      </h2>
      <div className="not-typeset mt-4 rounded-xl border border-border bg-surface-1 p-4 sm:p-5">
        {foundation === "color" ? <ColorUsage rows={rows} /> : null}
        {foundation === "typography" ? <TypographyUsage /> : null}
        {foundation === "space" ? <SpaceUsage rows={rows} /> : null}
        {foundation === "radius" ? <RadiusUsage /> : null}
        {foundation === "elevation" ? <ElevationUsage /> : null}
        {foundation === "motion" ? <MotionUsage rows={rows} /> : null}
        {foundation === "iconography" ? <IconUsage rows={rows} /> : null}
      </div>
    </section>
  );
}

function hex(value: string): string {
  return /^#[0-9a-f]{6}$/i.test(value) ? value : "#6B6B6B";
}

const COLOR_GROUPS = [
  { title: "Surfaces", match: /stock|body|canvas|surface|line/i },
  { title: "Ink", match: /ink|graphite|text/i },
  { title: "Status", match: /green|alert|success|warn/i },
  { title: "Accent", match: /gold|oxide|accent/i },
];

function ColorUsage({ rows }: { rows: readonly FoundationRow[] }) {
  const ground = hex(rows.find((row) => /stock|body|canvas|surface/i.test(row.name))?.value ?? "#FFFFFF");
  const ink = hex(rows.find((row) => /ink/i.test(row.name))?.value ?? "#151515");
  const groups = COLOR_GROUPS.map((group) => ({
    title: group.title,
    items: rows.filter((row) => group.match.test(row.name)),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{group.title}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {group.items.map((row) => (
                <div key={row.name} className="w-24 rounded-lg border border-border bg-card p-1.5">
                  <div className="h-9 rounded-md border border-black/5" style={{ background: hex(row.value) }} />
                  <p className="mt-1.5 truncate text-[10px] font-medium text-foreground">{row.name}</p>
                  <p className="font-mono text-[9px] text-muted-foreground">{row.value}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        <Button size="compact">Primary action</Button>
        <Button size="compact" variant="tertiary">Secondary</Button>
        <Badge size="compact" color="gray" variant="dot">Sample status</Badge>
        <Input aria-label="Sample reference" placeholder="Reference" className="max-w-48" />
      </div>

      <div className="mt-5 overflow-x-auto border-t border-border pt-4">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="py-1.5 pr-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Pair</th>
              <th scope="col" className="py-1.5 pr-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">On ground</th>
              <th scope="col" className="py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">On ink</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 6).map((row) => {
              const onGround = contrastRatio(hex(row.value), ground);
              const onInk = contrastRatio(hex(row.value), ink);
              return (
                <tr key={row.name} className="border-b border-border last:border-0">
                  <td className="py-1.5 pr-3 text-[11px] text-foreground">{row.name}</td>
                  <td className="py-1.5 pr-3 font-mono text-[10px] tabular-nums text-muted-foreground">{onGround.toFixed(2)}:1 {contrastLabel(onGround)}</td>
                  <td className="py-1.5 font-mono text-[10px] tabular-nums text-muted-foreground">{onInk.toFixed(2)}:1 {contrastLabel(onInk)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function TypographyUsage() {
  return (
    <>
      <div className="space-y-3">
        <p className="font-display text-[30px] leading-tight text-foreground">Save for a trip</p>
        <p className="text-[16px] font-medium text-foreground">Send money</p>
        <p className="text-[14px] leading-6 text-muted-foreground">Move $50 to savings every Friday. The measure stays inside 68 characters.</p>
        <p className="font-mono text-[12px] tabular-nums text-foreground">1,240.00</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        <Button size="compact">Continue</Button>
        <Button size="compact" variant="tertiary">Back</Button>
        <Badge size="compact" color="gray" variant="dot">Verified</Badge>
      </div>
    </>
  );
}

function SpaceUsage({ rows }: { rows: readonly FoundationRow[] }) {
  const steps = rows
    .map((row) => parseInt(row.value, 10))
    .filter((value) => Number.isFinite(value))
    .slice(0, 6);
  return (
    <>
      <div className="space-y-2">
        {steps.map((step) => (
          <div key={step} className="flex items-center gap-3">
            <span className="w-20 shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">{step}px</span>
            <span className="h-2 rounded-sm bg-foreground" style={{ width: Math.min(step * 2, 240) }} />
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
        {["Compact", "Default"].map((label) => (
          <div key={label} className="rounded-lg border border-border bg-card p-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
            <div className={label === "Compact" ? "mt-2 space-y-1" : "mt-2 space-y-3"}>
              <Input aria-label={`${label} sample reference`} placeholder="Reference" />
              <Button size="compact" className="w-full">Continue</Button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function RadiusUsage() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {[
        { label: "Scene", className: "rounded-none" },
        { label: "Panel", className: "rounded-xl" },
        { label: "Pill", className: "rounded-full" },
      ].map((item) => (
        <div key={item.label} className={`border border-border bg-card p-3 ${item.className}`}>
          <p className="text-[12px] font-medium text-foreground">{item.label}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">One radius per role.</p>
        </div>
      ))}
    </div>
  );
}

function ElevationUsage() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {[
        { label: "Flat", className: "" },
        { label: "shadow-2", className: "shadow-2" },
        { label: "shadow-3", className: "shadow-3" },
        { label: "shadow-4", className: "shadow-4" },
      ].map((item) => (
        <div key={item.label} className={`rounded-lg border border-border bg-card p-3 ${item.className}`}>
          <p className="text-[12px] font-medium text-foreground">{item.label}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Depth only when it has a job.</p>
        </div>
      ))}
    </div>
  );
}

function MotionUsage({ rows }: { rows: readonly FoundationRow[] }) {
  return (
    <ul className="divide-y divide-border">
      {rows.map((row) => (
        <li key={row.name} className="flex items-baseline justify-between gap-3 py-2">
          <span className="text-[12px] text-foreground">{row.name}</span>
          <span className="font-mono text-[10px] tabular-nums text-muted-foreground">{row.value}</span>
        </li>
      ))}
    </ul>
  );
}

function IconUsage({ rows }: { rows: readonly FoundationRow[] }) {
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {["check", "search", "mail", "shield", "arrow-right", "copy"].map((slot) => (
          <span key={slot} className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[10px] text-foreground">
            {slot}
          </span>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-border border-t border-border">
        {rows.map((row) => (
          <li key={row.name} className="flex items-baseline justify-between gap-3 py-2">
            <span className="text-[12px] text-foreground">{row.name}</span>
            <span className="font-mono text-[10px] text-muted-foreground">{row.value}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
