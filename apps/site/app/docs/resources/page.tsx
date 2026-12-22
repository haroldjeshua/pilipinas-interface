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
        <li><Link href="/docs/foundations/installation">Installation</Link>: three starting points, from an existing project to a manual copy.</li>
      </ul>

      <h2>For agents</h2>
      <ul>
        <li><Link href="/docs/resources/skills">Skills</Link>: the <code>SKILL.md</code> in the repo root that teaches builder agents the install pattern, the item map and the fixed rules.</li>
        <li><Link href="/docs/resources/mcp">MCP</Link>: under evaluation. No first-party server exists, and the standing decision is behavioral reference over runtime dependency.</li>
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

      <h2>Foundations</h2>
      <p>
        The token and type decisions behind every component live in{" "}
        <Link href="/docs/foundations/colors">Colors</Link>, <Link href="/docs/foundations/typography">Typography</Link> and{" "}
        <Link href="/docs/foundations/icons">Icons</Link>. The shared runtime those pages describe is installed
        by the <code>@pilipinas/core</code> item; see the <Link href="/docs/registry">Registry</Link>{" "}
        for the full install contract.
      </p>
    </DocsArticle>
  );
}
