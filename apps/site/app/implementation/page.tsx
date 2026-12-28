import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "Implementations",
  description:
    "Worked examples built entirely from the @pilipinas registry, with install commands for every component they use.",
};

const tileClass =
  "group flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";
const plannedTileClass =
  "relative flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/30";

const soonBadgeClass = "absolute right-4 top-4 z-10";

/** A blurred, no-detail preview. Not a skeleton: nothing is loading here.
 *  The low contrast says "direction only" without asking to be read. */
function PlannedPreview({ kind }: { kind: "document" | "intake" }) {
  return (
    <div aria-hidden className="flex h-28 flex-col justify-center gap-2 rounded-xl bg-white/60 p-4 opacity-60 dark:bg-neutral-900/50">
      {kind === "document" ? (
        <>
          <span className="h-3 w-2/3 rounded bg-[var(--selected)]" />
          <span className="h-2 w-full rounded bg-[var(--selected)]" />
          <span className="h-2 w-4/5 rounded bg-[var(--selected)]" />
          <span className="mt-1 h-5 w-24 rounded bg-[var(--selected)]" />
        </>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((cell) => (
            <div key={cell} className="h-10 rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700" />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ImplementationsIndexPage() {
  return (
    <DocsArticle
      title="Implementations"
      lede="Complete flows assembled end to end from the registry, the way a real product would ship them. A pattern isolates one reusable solution. An implementation shows many components and patterns working together in a single finished flow. Clickable cards are real flows; cards marked Soon are planned directions with nothing to open yet."
    >
      <div className="not-typeset my-6">
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Still under construction</AlertTitle>
            <AlertDescription>
              These implementations are drafts. They have not been fully audited, refined, or
              polished yet. Contributions are open through the same pipelines as the rest of the
              taxonomy.
            </AlertDescription>
          </AlertContent>
        </Alert>
      </div>
      <div className="not-typeset my-6 grid gap-3 sm:grid-cols-2">
        <Link href="/implementation/scholarship-application" className={tileClass} aria-label="Scholarship Application">
          <div className="flex h-28 flex-col justify-center gap-2 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
            {[
              { label: "About you", done: true },
              { label: "Location", done: true },
              { label: "Eligibility", done: true },
              { label: "Review", done: false },
            ].map(({ label, done }) => (
              <div key={label} className="flex items-center gap-2">
                <span
                  aria-hidden
                  className={`flex size-3.5 items-center justify-center rounded-full border text-[8px] ${
                    done
                      ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
                      : "border-neutral-300 dark:border-neutral-700"
                  }`}
                >
                  {done ? "✓" : null}
                </span>
                <span className="text-[10px] text-neutral-500 dark:text-neutral-400">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
            Scholarship Application
          </p>
          <p className="mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            A barangay scholarship flow: form, location cascade, review gate, submit. Field by field from <code>@pilipinas/*</code>.
          </p>
          <p className="mt-3 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
            11 registry items · read-only walkthrough
          </p>
        </Link>

        <div className={plannedTileClass} aria-label="Document request flow, planned, not built">
          <Badge size="compact" color="blue" variant="solid" className={soonBadgeClass}>Soon</Badge>
          <PlannedPreview kind="document" />
          <div className="mt-4">
            <p className="text-[13px] font-semibold text-neutral-700 dark:text-neutral-200">
              Document request, end to end
            </p>
          </div>
          <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            Request, pay and receive a reference number you can read aloud at a window.
          </p>
          <p className="mt-3 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
            Planned · not built · no public link yet
          </p>
        </div>

        <div className={plannedTileClass} aria-label="Barangay permit intake, planned, not built">
          <Badge size="compact" color="blue" variant="solid" className={soonBadgeClass}>Soon</Badge>
          <PlannedPreview kind="intake" />
          <div className="mt-4">
            <p className="text-[13px] font-semibold text-neutral-700 dark:text-neutral-200">
              Barangay permit intake
            </p>
          </div>
          <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            One screen with the PSGC cascade, a document checklist and a status a resident can trust.
          </p>
          <p className="mt-3 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
            Planned · not built · no public link yet
          </p>
        </div>
      </div>

      <p>
        Cards marked Soon are directions, not working implementations. They have no demo and no public
        link yet, and they are not clickable. New implementations get added as they prove useful, not
        as marketing. If you shipped one against this registry, open a pull request; the admission
        rules live in <code>CONTRIBUTING.md</code>.
      </p>
    </DocsArticle>
  );
}
