import type { Metadata } from "next";
import { EntrySystemShell } from "@/components/systems/entry-system-shell";
import { philsys } from "@/lib/systems/philsys";

export const metadata: Metadata = {
  title: "PhilSys · Anti-slop",
  description: "Rules PhilSys refuses to break, ever.",
};

export default function PhilsysAntiSlop() {
  return (
    <EntrySystemShell slug="philsys" agentPrompt={philsys.agentPrompt}>
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
        PhilSys · Rules
      </p>
      <h1 className="font-display">Anti-slop</h1>
      <p className="lede">Four things PhilSys never does, no matter how persuasive the mockup.</p>
      <ol className="mt-8 space-y-4 pl-5 list-decimal">
        {philsys.antiSlop.map((line) => (
          <li key={line} className="text-[14px] leading-6 text-neutral-800 dark:text-neutral-200 pl-1.5">
            {line}
          </li>
        ))}
      </ol>
    </EntrySystemShell>
  );
}
