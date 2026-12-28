import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "Research",
  description: "Field notes on the Filipino context: devices, light, language and geography.",
};

const tile =
  "group flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";
const tileCaption = "mt-4 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100";
const tileNote = "mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400";
const index = "font-mono text-[10px] text-neutral-400 dark:text-neutral-500";

export default function ResearchIndexPage() {
  return (
    <DocsArticle
      title="Research"
      lede="The assumptions behind this registry, written down before they became components. Internal field notes, not community consensus. They just happened to be true of the audience."
    >
      <div className="not-typeset my-6">
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Still under construction</AlertTitle>
            <AlertDescription>
              These notes are drafts. They have not been fully audited, refined, or polished yet,
              and the figures are planning baselines to re-measure, not final values.
              Contributions are open through the same pipelines as the rest of the taxonomy.
            </AlertDescription>
          </AlertContent>
        </Alert>
      </div>
      <p>
        How to read the numbers here: device, connectivity and screen-size figures are planning
        estimates synthesized from public PSA, DICT and DataReportal reporting plus field
        observation. Treat them as baselines to design against and re-measure, not census values. Each note
        credits its draft source (`content/research/`) at the foot of the page. Contradictions
        with better data are welcome as issues; that is what the notes are for.
      </p>
      <div className="not-typeset my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {/* 01 : Filipino Digital Context (spans two columns) */}
        <Link href="/research/01-context" className={`${tile} sm:col-span-2 lg:col-span-3`} aria-label="Filipino Digital Context">
          <div className="flex h-32 items-center justify-between gap-6 rounded-xl bg-neutral-50 p-5 dark:bg-neutral-900/40">
            <div>
              <p className={index}>01</p>
              <p className="mt-2 font-display text-[26px] font-medium leading-[1.15] tracking-[-0.01em] text-neutral-900 dark:text-neutral-100">
                Budget Android <br />
                is the baseline.
              </p>
            </div>
            {/* Phone outline, pure CSS */}
            <div aria-hidden className="flex h-24 w-14 shrink-0 flex-col items-center gap-1 rounded-[14px] border-2 border-neutral-300 bg-white p-1.5 dark:border-neutral-700 dark:bg-neutral-800">
              <span className="h-1 w-5 rounded-full bg-neutral-300 dark:bg-neutral-600" />
              <span className="mt-1 h-2 w-9 rounded-sm bg-neutral-200 dark:bg-neutral-700" />
              <span className="h-2 w-9 rounded-sm bg-neutral-200 dark:bg-neutral-700" />
              <span className="h-2 w-6 rounded-sm bg-neutral-200 dark:bg-neutral-700" />
            </div>
          </div>
          <p className={tileCaption}>Filipino Digital Context</p>
          <p className={tileNote}>
            5.5&Prime;&ndash;6.4&Prime; screens, variable LTE, expensive data. The baseline every token is measured against.
          </p>
        </Link>

        {/* 02 : Color & Contrast */}
        <Link href="/research/02-contrast" className={tile} aria-label="Color and Contrast">
          <div className="flex h-28 items-stretch overflow-hidden rounded-xl" aria-hidden>
            <div className="flex flex-1 flex-col justify-between bg-[#0e0f12] p-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-500">Direct sun</span>
              <span className="font-display text-[28px] font-medium leading-none text-[#f5f4ef]">Aa</span>
            </div>
            <div className="flex flex-1 flex-col justify-between bg-[#eceae4] p-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-500">Office, night</span>
              <span className="font-display text-[28px] font-medium leading-none text-[#141518]">Aa</span>
            </div>
          </div>
          <p className={tileCaption}>Color &amp; Contrast</p>
          <p className={tileNote}>
            Outdoor readability beats WCAG&rsquo;s floor. Jeepney terminals at noon are the design target.
          </p>
        </Link>

        {/* 03 : Multilingual Typography */}
        <Link href="/research/03-typography" className={tile} aria-label="Multilingual Typography">
          <div className="flex h-28 flex-col justify-center gap-1.5 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40" aria-hidden>
            {[{ w: "58%", label: "fil" }, { w: "38%", label: "en" }].map(({ w, label }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="w-5 font-mono text-[9px] text-neutral-400">{label}</span>
                <span className="h-2.5 rounded-sm bg-neutral-300 dark:bg-neutral-700" style={{ width: w }} />
              </div>
            ))}
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">6&ndash;8 chars / word</span>
          </div>
          <p className={tileCaption}>Multilingual Typography</p>
          <p className={tileNote}>
            Filipino runs long. Measure, leading and caps were derived from the language, not borrowed.
          </p>
        </Link>

        {/* 04 : PSGC */}
        <Link href="/research/04-psgc" className={tile} aria-label="Philippine Address Structure">
          <div className="flex h-28 flex-col items-center justify-center gap-1 rounded-xl bg-neutral-50 dark:bg-neutral-900/40" aria-hidden>
            {["Rehiyon", "Lalawigan", "Lungsod/Bayan", "Barangay"].map((label) => (
              <div key={label} className="w-40 rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-[10px] text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
                {label}
              </div>
            ))}
          </div>
          <p className={tileCaption}>Philippine Address Structure</p>
          <p className={tileNote}>
            PSGC mechanics and the five failure modes shared by public dropdowns.
          </p>
        </Link>

        {/* 05 : Service Flow UX */}
        <Link href="/research/05-service-flows" className={tile} aria-label="Service Flow UX">
          <div className="flex h-28 items-center justify-center rounded-xl bg-neutral-50 dark:bg-neutral-900/40" aria-hidden>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((n, i) => (
                <div key={n} className="flex items-center gap-1.5">
                  <span className={`flex size-5 items-center justify-center rounded-full font-mono text-[9px] ${i < 2 ? "bg-neutral-800 text-neutral-100 dark:bg-neutral-200 dark:text-neutral-900" : "border border-neutral-300 text-neutral-400 dark:border-neutral-700"}`}>
                    {n}
                  </span>
                  {i < 4 ? <span className="h-px w-3 bg-neutral-300 dark:bg-neutral-700" /> : null}
                </div>
              ))}
            </div>
          </div>
          <p className={tileCaption}>Service Flow UX</p>
          <p className={tileNote}>
            Five stages, save-and-resume as survival, no trapping wizards. Ever.
          </p>
        </Link>

        {/* 06 : More to come */}
        <div className="flex flex-col rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/30" aria-label="More notes coming as the system grows">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            More to come
          </p>
          <p className="mt-3 text-[13px] font-semibold text-neutral-700 dark:text-neutral-200">
            Notes get added as the system grows
          </p>
          <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            The bar for a note is evidence, not volume. New one lands when a measurement does.
          </p>
        </div>
      </div>

      <p>
        Notes cite notes. Components cite notes. You can walk from a registry install back to the
        raw measurement. If this page contradicts what the site does, file an issue.
      </p>
    </DocsArticle>
  );
}
