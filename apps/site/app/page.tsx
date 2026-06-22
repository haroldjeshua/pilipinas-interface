import { HomePageLayout } from "@/components/home-layout";
import Link from "next/link";
import Logo from "@/components/logo";

export default function Home() {
  return (
    <HomePageLayout>
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        <div className="mb-8">
          <Logo width={64} height={64} />
        </div>

        <h1 className="text-4xl font-semibold mb-3 text-pretty text-center">Pilipinas Interface</h1>

        <p
          className="text-base mb-8 text-balance text-center max-w-md"
          style={{ color: "var(--ph-text-secondary)" }}
        >
          A design and frontend foundation for Filipino builders
        </p>

        <span
          className="block w-12 h-px mb-8"
          style={{ backgroundColor: "var(--ph-border-default)" }}
        />

        <p
          className="text-sm text-center max-w-sm leading-relaxed text-pretty mb-10"
          style={{ color: "var(--ph-text-tertiary)" }}
        >
          Colors, typography, interaction patterns, foundational components and documented thinking
          — so the next Filipino builder doesn&apos;t start from zero.
        </p>

        <div className="flex items-center gap-3">
          <Link
            href="/docs/introduction/overview"
            className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-colors bg-fd-primary text-fd-primary-foreground hover:opacity-90"
          >
            Get started
          </Link>
          <Link
            href="/contributing"
            className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-colors border border-fd-border hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            How to contribute
          </Link>
        </div>

        <div className="mt-12">
          <span
            className="inline-flex items-center gap-2 text-xs"
            style={{ color: "var(--ph-text-tertiary)" }}
          >
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: "var(--ph-status-success)" }}
            />
            Foundations laid, contributions open
          </span>
        </div>
      </main>
    </HomePageLayout>
  );
}
