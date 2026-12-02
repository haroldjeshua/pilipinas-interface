import type { ReactNode } from "react";

export type SystemSlug = "philsys" | "philhealth" | "ootp-ph" | "pagibig" | "lto" | "dfa" | "dswd" | "pilipinas-gov";

/**
 * Wraps a subtree in the system's theme scope. Design system pages in `/systems/[slug]`
 * use this to apply the system's delta tokens without leaking them into the global scope.
 */
export function SystemTheme({ slug, children }: { slug: SystemSlug; children: ReactNode }) {
  return (
    <div className={`system-theme system-theme-${slug}`} data-system={slug}>
      {children}
    </div>
  );
}
