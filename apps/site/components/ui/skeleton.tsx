"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useShape } from "@/lib/shape-context";

type SkeletonProps = HTMLAttributes<HTMLSpanElement>;

/** A non-announced placeholder. Use it only while real content is loading. */
const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(
  ({ className, ...props }, ref) => {
    const shape = useShape();
    return (
      <span
        ref={ref}
        aria-hidden
        className={cn(
          "block animate-pulse bg-[var(--selected)] motion-reduce:animate-none",
          shape.item,
          className
        )}
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";

/** A short block of placeholder lines. The last line is shorter so the
 *  group reads as text rather than a stack of identical bars. */
function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <span className={cn("flex flex-col gap-2", className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={cn("h-3", index === lines - 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </span>
  );
}

export { Skeleton, SkeletonText };
export type { SkeletonProps };
