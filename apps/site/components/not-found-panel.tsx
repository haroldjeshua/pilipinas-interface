import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/site-header";
import { cn } from "@/lib/utils";

/**
 * The 404 composition, shared by the site's not-found route and its docs
 * specimen so the documented version cannot drift from the real one.
 */
export function NotFoundPanel({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center px-6 text-center", className)}>
      <LogoMark size={56} />
      <p className="m-0 mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
        404
      </p>
      <h1 className="m-0 mt-3 max-w-[20ch] text-balance font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-neutral-900 sm:text-[44px] dark:text-neutral-50">
        This page doesn&apos;t exist.
      </h1>
      <p className="m-0 mt-4 text-[14px] leading-6 text-neutral-500 dark:text-neutral-400">
        The link may be old or mistyped.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
        <Button asChild>
          <Link href="/">Go home</Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link href="/docs">Browse docs</Link>
        </Button>
      </div>
    </div>
  );
}
