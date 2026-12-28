import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Create a System Study",
  description:
    "How to contribute a contextual System study. Research an institution, build its profile, palette, preview and agent prompt, like OP PH.",
};

const STEPS = [
  {
    title: "1. Pick an institution people actually use",
    body: "Strong candidates are already on the Systems roster as coming-soon (SSS, PhilHealth, Pag-IBIG, DFA, LTO, DSWD, PhilSys) or are widely used in daily Filipino life. Write the admission sentence: what breaks today for the people who use that institution's screens, and who is the prime user?",
  },
  {
    title: "2. Research before styling",
    body: "Study the institution's real screens, requirements and vocabulary. Note the friction concretely. The jargon, the missing due dates, the silent failures. Respectful and unattributed: describe what the interface does to people, never mock the agency.",
  },
  {
    title: "3. Write the SystemProfile",
    body: "Create lib/systems/<slug>.ts following SystemProfile: agency + legal instrument line, lede, intro (prime user, friction list, brief), palette with roles per swatch, typography direction, scale decisions (radius, space, elevation, motion, iconography), anti-slop rules, an agent prompt, preview copy for the three archetypes (banner, record, field), skin tokens, and an honest disclaimer that this is a proposed direction, not an official brand.",
  },
  {
    title: "4. Join the roster",
    body: "Add the profile to SYSTEM_ORDER and SYSTEM_STATUS in lib/systems/index.ts as coming-soon, plus its descriptor line on the Systems page. Coming-soon cards deliberately have no route. The idea is visible. The unfinished study is not half-shipped.",
  },
  {
    title: "5. Preview like a specimen",
    body: "The gallery renders your skin through the shared preview archetypes: a banner, a record and a field in your system's voice, with a faux window on its declared ground and accent. If it reads as a reskin of another system, the palette or type direction is not differentiated enough yet.",
  },
  {
    title: "6. Ship the study, then the implementation",
    body: "OP PH is the template: a system entry route with scenes, a studio study, documented foundations, and a working implementation kept separate from the study. Your study should end with the same honest label OP PH carries, an independent exploration linked to its public sources.",
  },
] as const;

export default function SystemContributePage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        Systems · Contribute
      </p>
      <h1 className="mt-3 max-w-[20ch] font-display text-[clamp(2.6rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-foreground [text-wrap:balance]">
        Create your own System study
      </h1>
      <p className="mt-5 max-w-[62ch] text-[15px] leading-7 text-muted-foreground">
        One person cannot redesign every Philippine institution&rsquo;s website. And should not have to. A System is a contextual design language for one institution, built on the shared
        foundations. OP PH is the flagship study; this guide is how the next one gets made, by you.
      </p>

      <ol className="m-0 mt-10 flex max-w-[72ch] list-none flex-col gap-8 p-0">
        {STEPS.map((step) => (
          <li key={step.title}>
            <h2 className="m-0 text-[17px] font-semibold text-foreground">{step.title}</h2>
            <p className="m-0 mt-2 text-[14px] leading-6 text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>

      <section className="mt-12 max-w-[72ch] border-t border-border pt-8" aria-labelledby="guardrails">
        <h2 id="guardrails" className="m-0 text-[17px] font-semibold text-foreground">
          Guardrails
        </h2>
        <ul className="mt-3 list-disc pl-5 text-[14px] leading-6 text-muted-foreground">
          <li>Never imply official status, affiliation or endorsement. Every study carries its disclaimer.</li>
          <li>Never invent documents, numbers, rates or dates. Link the public source; label summaries as summaries.</li>
          <li>No seal or logo misuse: institutional marks appear only as documented specimens with provenance.</li>
          <li>A System is not a reskin. Foundations stay shared. Identity must be earned per institution.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Button render={<Link href="/systems" />}>Browse the Systems roster</Button>
          <Button variant="secondary" render={<Link href="/systems/op-ph" />}>
            Study the OP PH flagship
          </Button>
          <Button variant="ghost" render={<Link href="/contribute" />}>
            All contribution pipelines
          </Button>
        </div>
      </section>
    </main>
  );
}
