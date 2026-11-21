import type { ReactNode } from "react";
import { EntrySystemNav } from "@/components/systems/entry-system-nav";

/** Shell for system entry and foundation pages: left nav plus one reading
 *  column. Component docs own the only On-this-page rail. */
export function EntrySystemShell({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <div data-toc-scope className="mx-auto flex w-full max-w-[1232px] items-start gap-10 px-6 py-8 md:px-10">
      <EntrySystemNav slug={slug} />
      <main className="typeset min-w-0 w-full max-w-[880px]">{children}</main>
    </div>
  );
}
