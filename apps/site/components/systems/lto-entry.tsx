import Link from "next/link";
import { Scene } from "@/components/systems/scene";
import { SystemTheme } from "@/components/systems/system-theme";
import { Badge } from "@/components/ui/badge";

const CHARTER = "https://www.lto.gov.ph/wp-content/uploads/2023/09/3-CC2024-MV-RENEW.pdf";
const LTMS = "https://portal.lto.gov.ph/ords/f?p=PUBLIC_PORTAL:HOME::::::";

export function LtoEntry() {
  return (
    <SystemTheme slug="lto">
      <p className="font-mono text-caption uppercase tracking-wider text-muted-foreground">LTO · Independent exploration</p>
      <h1 className="mt-2 font-display text-display text-foreground">LTO</h1>
      <p className="text-title text-muted-foreground">Know what to prepare before renewal day.</p>
      <p className="mt-3 max-w-[60ch] text-body leading-7 text-muted-foreground">A proposed guide for private vehicle owners with a previous LTMS renewal. It helps organize preparation; the actual transaction remains with official LTO channels.</p>
      <div className="my-5 flex items-center gap-2"><Badge color="amber" variant="dot">In progress</Badge><span className="text-caption text-muted-foreground">Five scenes · no live data</span></div>

      <Scene id="service-home" label="Start here" caption="Begin with the task and its boundary." footer={{meta:"Independent concept"}}>
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div><p className="font-display text-title text-foreground">Prepare for your vehicle registration renewal.</p><p className="mt-2 max-w-[55ch] text-body leading-6 text-muted-foreground">Check what may apply, gather your records, then continue through the official channel.</p></div>
          <Link href="#renewal-overview" className="inline-flex min-h-11 items-center justify-center rounded-md bg-[var(--system-accent)] px-4 text-body font-medium text-[var(--system-accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]">See the steps</Link>
        </div>
      </Scene>

      <Scene id="renewal-overview" label="Renewal overview" caption="A map before the checklist." footer={{meta:"Source: LTO Citizen’s Charter",actions:[{label:"Read official guidance",href:CHARTER}]}} rule="Official portal steps and walk-in steps differ; this concept does not merge them into one promise.">
        <ol className="grid gap-3 sm:grid-cols-3">{[["01","Check what applies"],["02","Prepare your records"],["03","Choose an official channel"]].map(([n,label])=><li key={n} className="border-t border-border pt-3"><span className="font-mono text-caption text-muted-foreground">{n}</span><p className="mt-2 text-body font-medium text-foreground">{label}</p></li>)}</ol>
        <p className="mt-4 text-caption leading-5 text-muted-foreground">The Charter lists a prior LTMS renewal transaction for its online-renewal case. Other vehicle categories may require additional documents or office steps.</p>
      </Scene>

      <Scene id="checklist" label="Preparation checklist" caption="General requirements, then exceptions." footer={{meta:"Verify current details with LTO"}}>
        <div className="space-y-4"><div><p className="font-medium text-foreground">Listed in the Charter</p><ul className="mt-2 list-disc space-y-1 pl-5 text-body leading-6 text-muted-foreground"><li>Appropriate insurance Certificate of Cover (COC).</li><li>Inspection report or electronically transmitted inspection record, where applicable.</li><li>Certificate of Emission Compliance for applicable vehicles not inspected at a PMVIC.</li></ul></div><div className="border-t border-border pt-3"><p className="font-medium text-foreground">May require additional records</p><p className="mt-1 text-body leading-6 text-muted-foreground">For-hire, exempt, government, diplomatic, stored, or stolen-and-recovered vehicles have separate requirements. Confirm your category with LTO.</p></div></div>
      </Scene>

      <Scene id="renewal-prototype" label="Proposed flow" caption="A product concept, not an LTO transaction." footer={{meta:"Prototype only"}}>
        <div className="rounded-lg border border-dashed border-border p-4"><p className="font-mono text-caption uppercase tracking-wide text-muted-foreground">Step 2 of 3 · Proposed</p><p className="mt-2 font-display text-title text-foreground">Review what you have prepared</p><p className="mt-2 text-body leading-6 text-muted-foreground">This sample state demonstrates a review screen. It does not check eligibility, validate documents, calculate fees, or submit information.</p><div className="mt-4 flex flex-wrap gap-3"><span className="rounded-md border border-border px-3 py-2 text-body text-muted-foreground">Insurance record · sample</span><span className="rounded-md border border-border px-3 py-2 text-body text-muted-foreground">Inspection record · sample</span></div></div>
      </Scene>

      <Scene id="completion" label="Next step" caption="Finish with a clear handoff." footer={{meta:"External official service",actions:[{label:"Open LTMS Portal",href:LTMS,emphasis:"signature"}]}}>
        <div className="space-y-2"><p className="font-display text-title text-foreground">Continue with LTO.</p><p className="max-w-[58ch] text-body leading-6 text-muted-foreground">The official portal handles the transaction. Confirm requirements, fees, and available steps there before submitting.</p><p className="text-caption text-muted-foreground">This concept does not create an application or confirmation.</p></div>
      </Scene>

      <section className="mt-10 border-t border-border pt-6"><h2 id="direction" className="font-display text-title text-foreground">Direction</h2><p className="mt-2 max-w-[65ch] text-body leading-7 text-muted-foreground">A preparation-first service: a route map for the task, a checklist that separates general from conditional requirements, and a visible handoff to the official transaction.</p><p className="mt-4 text-caption leading-5 text-muted-foreground">Sources: <a className="underline underline-offset-2" href={CHARTER} target="_blank" rel="noopener noreferrer">LTO Citizen’s Charter, MV renewal</a> · <a className="underline underline-offset-2" href={LTMS} target="_blank" rel="noopener noreferrer">LTMS Portal</a></p><p className="mt-3 text-caption text-muted-foreground">A proposed design exploration by Pilipinas Interface. Not an official LTO product or redesign.</p></section>
    </SystemTheme>
  );
}
