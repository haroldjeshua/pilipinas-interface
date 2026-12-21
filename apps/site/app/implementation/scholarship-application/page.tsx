import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { ApplicationDemo } from "./demo";

export const metadata: Metadata = {
  title: "Scholarship Application",
  description: "A barangay scholarship application composed entirely from the registry.",
};

export default function ImplementationPage() {
  return (
    <DocsArticle
      title="Scholarship Application"
      lede="A barangay scholarship application composed entirely from the registry. Every component below installs into your project with one shadcn command."
    >
      <h2>The flow</h2>
      <p>
        About you, Location, Eligibility, Review and submit. Every control below is a real component from <code>@pilipinas/*</code>, composed the same way it composes in your codebase — the one deliberate seam is the submit itself, which is illustrative only (see “How this would ship to production”).
      </p>
      <div className="not-typeset my-6">
        <ApplicationDemo />
      </div>

      <h2>Install what this uses</h2>
      <div className="not-typeset my-4 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/input" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/field" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/location-selector" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/checkbox" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/radio-group" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/switch" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/badge" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/banner" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/accordion" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/card" />
      </div>

      <h2>How this would ship to production</h2>
      <ul>
        <li>Swap the illustrative <code>DEMO_DATA</code> feed for your verified PSA PSGC export; see <Link href="/patterns/ph-address-input">Location Selector</Link>.</li>
        <li>Keep the disclosure <code>accordion</code> as the place to record where the data goes; every Philippine government service should answer that question statically.</li>
        <li>Replace the fake submit with your own server action or endpoint; the components carry no state of their own beyond what you pass in.</li>
        <li>The <code>Banner</code> post-submit branch is where a real reference-number and timestamp would come from your backend.</li>
      </ul>
      <p>
        Every pattern here was drafted from research, not invented: the PSGC failure-mode list in <em>note 04</em>, Filipino-first labels, Listahanan certification flows. If your government program should be the next one in this gallery, tell us; the admission rule lives in <code>CONTRIBUTING.md</code>.
      </p>
    </DocsArticle>
  );
}
