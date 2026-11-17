"use client";

import { useIcons } from "@/lib/icon-context";

/**
 * Site byline: "by harv · open source and MIT" plus a GitHub glyph that
 * links to the repository. Lowercase on purpose.
 */
export function SiteByline() {
  const GitHubIcon = useIcons()["github"];
  return (
    <span className="inline-flex items-center gap-1.5">
      <span>
        by{" "}
        <a
          href="https://harv.computer"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-neutral-800 dark:hover:text-neutral-200"
        >
          harv
        </a>
        {" · "}open source and MIT
      </span>
      <a
        href="https://github.com/haroldjeshua/pilipinas-interface"
        target="_blank"
        rel="noreferrer"
        aria-label="Pilipinas Interface on GitHub"
        className="inline-flex h-5 w-5 items-center justify-center rounded-sm transition-colors hover:text-neutral-800 dark:hover:text-neutral-200"
      >
        <GitHubIcon size={13} strokeWidth={2} />
      </a>
    </span>
  );
}
