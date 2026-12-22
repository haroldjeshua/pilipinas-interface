import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="Skills"
      lede="Pilipinas Interface structures its knowledge for agents: the registry is the foundation, and the skill, kept in drift-check sync with it, is how a builder agent learns to use the system without being told twice. What that measurably improves is still being tested; the structure itself is the shipped part."
    >
      <p className="flex flex-wrap items-center gap-2">
        <Badge color="emerald" variant="dot">
          In the repo today
        </Badge>
        <Badge color="amber" variant="dot">
          Work in progress
        </Badge>
      </p>
      <p>
        This page is deliberately unfinished. One skill exists and is kept honest by the drift
        check. How skills get distributed, split, and consumed by projects is still being worked
        out, and nothing below claims more than that.
      </p>
      <p>
        The canonical skill is <code>SKILL.md</code> in the repository root. It teaches an agent
        which registry item to install for a job, how to compose items, which tokens and variants
        are fixed, and how to verify an install. Point your agent&apos;s skills tooling at the{" "}
        <a href="https://github.com/haroldjeshua/pilipinas-interface/blob/main/SKILL.md" rel="noreferrer" target="_blank">
          repository
        </a>{" "}
        to load it. Until marketplace distribution lands, the repo file is the source to copy.
      </p>

      <h2>Three layers of skills</h2>
      <p>
        The layers are separate things with separate status, and only the first one is shipped.
      </p>
      <ol>
        <li>
          <strong>The canonical skill.</strong> <code>SKILL.md</code> at the repository root, the
          one file the drift check compares against the registry. Shipped.
        </li>
        <li>
          <strong>The consumer install.</strong> A visitor copies that skill into a project (for
          example into their agent&apos;s instructions) or into a global skills directory. That
          path exists because the file is plain text. There is no published package or marketplace
          listing yet, and there is no separate Foundations skill or Components skill today: the
          one skill covers both, and splitting it by layer is a direction, not a shipped feature.
        </li>
        <li>
          <strong>The working skills.</strong> The tools the maintainer reaches for while building
          this project, listed below as a resource for readers. They are not part of Pilipinas
          Interface and nothing here depends on them.
        </li>
      </ol>

      <h2>What the skill teaches</h2>
      <ul>
        <li>
          <strong>Install, do not reinvent.</strong> If a registry item covers the job, installing
          it is the correct action. Writing an equivalent button, wizard or dropdown from scratch
          is the anti-pattern the skill exists to prevent.
        </li>
        <li>
          <strong>The item map.</strong> Every shipped component with its variants, sizes and
          composition rules, kept beside the registry it describes.
        </li>
        <li>
          <strong>Verify every install.</strong> <code>npx tsc --noEmit</code> and{" "}
          <code>npx next build</code> after each <code>add</code>. A component is done when a
          clean project installs, type-checks and builds it.
        </li>
      </ul>

      <h2>Working skills, for reference</h2>
      <p>
        Used while writing and reviewing this project. They shape the work; they do not ship with
        it.
      </p>
      <ul>
        <li>
          <strong>Writing and review:</strong> unslop, slop-audit, design-against-the-average.
          They cut AI tells from copy and challenge the averaged first answer.
        </li>
        <li>
          <strong>Interface craft:</strong> better-ui, better-typography, layout-composition,
          surface-consistency. Press feedback, type scale, spacing rhythm, nested radii.
        </li>
        <li>
          <strong>Motion:</strong> animation-polish and emil-design-eng, from Emil Kowalski. The
          seven motion checks behind this project&apos;s durations, easing and press states. Read
          his writing at <a href="https://animations.dev/">animations.dev</a> and{" "}
          <a href="https://emilkowal.ski/">emilkowal.ski</a>.
        </li>
        <li>
          <strong>Illustration:</strong> stageshow and anatomy, for figures that read as real
          products and machines instead of boxes with arrows.
        </li>
      </ul>
      <p className="text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        Only the skills above with a link have a public site recorded. The rest are installed
        locally, so there is nothing honest to link yet.
      </p>

      <h2>What comes next</h2>
      <p>
        Custom skills and MCP servers are a possible distribution layer on top of the registry
        and its smoke-install harness, only if a concrete need appears; see the{" "}
        <a href="/docs/resources/mcp">MCP page</a> for the standing decision. The registry contract
        came first on purpose: an agent should only ever be taught to install things that are
        proven to install cleanly. Skills distribution through skills tooling and marketplaces
        follows once that contract is boring.
      </p>
    </DocsArticle>
  );
}
