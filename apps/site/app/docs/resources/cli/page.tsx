import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = { title: "CLI Tooling" };

export default function CliPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="CLI Tooling"
      lede="A first-party command line for Pilipinas Interface."
    >
      <div className="not-typeset my-8">
        <EmptyState
          variant="illustration"
          size="card"
          title="Coming soon"
          description="Planned, still under research. No CLI ships today: installs run through the shadcn CLI."
          action={
            <Button size="compact" variant="tertiary" asChild>
              <Link href="/docs/foundations/installation">Read Installation</Link>
            </Button>
          }
        />
      </div>
      <p>
        Anything this page could show would be a promise, so it shows nothing until the tooling
        exists.
      </p>
    </DocsArticle>
  );
}
