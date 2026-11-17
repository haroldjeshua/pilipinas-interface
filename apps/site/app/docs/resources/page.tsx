import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Resources",
};

export default function ResourcesPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="Resources"
      lede="Everything outside the components and patterns catalog: distribution, upstream, and where the project is going."
    >
      <h2>For installs</h2>
      <ul>
        <li><Link href="/docs/registry">Registry</Link>: the install contract. What installing <code>@pilipinas/*</code> does to your project, plus the upstream fallback when something we ship is missing.</li>
        <li><Link href="/docs/get-started">Get started</Link>: register the namespace, install your first component.</li>
      </ul>

      <h2>Project</h2>
      <ul>
        <li>
          <a href="https://github.com/haroldjeshua/pilipinas-interface" rel="noreferrer" target="_blank">
            github.com/haroldjeshua/pilipinas-interface
          </a>
          : source, issues, and the installation smoke-test harness.
        </li>
        <li>
          Roadmap and ideas are coming to this page. Until then, the direction lives in the repo
          (<code>docs/PIVOT-2026-11-16.md</code>) and on{" "}
          <a href="https://github.com/haroldjeshua/pilipinas-interface/issues" rel="noreferrer" target="_blank">
            the issue tracker
          </a>
          .
        </li>
        <li>
          Contributing opens with the first external contribution. The floor rules are the same as
          the admission rule for components: a Philippine-context sentence, or evidence you found a
          gap.
        </li>
      </ul>

      <h2>Upstream</h2>
      <p>
        Pilipinas Interface builds on{" "}
        <a href="https://www.fluidfunctionalism.com/" rel="noreferrer" target="_blank">
          Fluid Functionalism
        </a>
        , which ships an MIT-licensed shadcn-compatible registry of its own. Components we do not
        ship can still be installed by you using the commands on the Registry page. License and
        attribution for the borrowed source live in the repository.
      </p>
    </DocsArticle>
  );
}
