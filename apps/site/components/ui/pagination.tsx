"use client";

import { useState, type HTMLAttributes } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

type PageItem = number | "ellipsis";
type PaginationVariant = "numbers" | "info" | "go-to" | "range";

interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Current page, 1-based. */
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Accessible name for the navigation landmark. */
  label?: string;
  /** Pages shown on each side of the current page. Default 1. */
  siblings?: number;
  /** Layout: numbered strip, with page info, with a go-to field, or with a range readout. */
  variant?: PaginationVariant;
  /** Needed for the range readout. Falls back to totalPages × pageSize. */
  totalItems?: number;
  /** Required for the page-size selector and the range readout. */
  pageSize?: number;
  pageSizes?: readonly number[];
  onPageSizeChange?: (size: number) => void;
}

/** The first and last page always appear. A one-page gap becomes a real page
 *  number so the reader never sees an ellipsis standing in for one choice. */
function pageItems(page: number, totalPages: number, siblings: number): PageItem[] {
  const visible = new Set<number>([1, totalPages]);
  const from = Math.max(1, page - siblings);
  const to = Math.min(totalPages, page + siblings);
  for (let value = from; value <= to; value += 1) visible.add(value);

  const sorted = [...visible].sort((a, b) => a - b);
  const items: PageItem[] = [];
  sorted.forEach((value, index) => {
    if (index > 0) {
      const gap = value - sorted[index - 1];
      if (gap === 2) items.push(sorted[index - 1] + 1);
      else if (gap > 2) items.push("ellipsis");
    }
    items.push(value);
  });
  return items;
}

function Pagination({
  page,
  totalPages,
  onPageChange,
  label = "Pagination",
  siblings = 1,
  variant = "numbers",
  totalItems,
  pageSize,
  pageSizes,
  onPageSizeChange,
  className,
  ...props
}: PaginationProps) {
  const icons = useIcons();
  const PreviousIcon = icons["arrow-left"];
  const NextIcon = icons["arrow-right"];
  const [goTo, setGoTo] = useState("");

  if (totalPages <= 1) return null;

  const showNumbers = variant === "numbers" || variant === "info" || variant === "go-to";
  const sizeSelector =
    pageSizes && pageSize && onPageSizeChange ? (
      <Select value={String(pageSize)} onValueChange={(value) => onPageSizeChange(Number(value))}>
        <SelectTrigger size="compact" aria-label="Rows per page" className="w-20" />
        <SelectContent>
          {pageSizes.map((size, index) => (
            <SelectItem key={size} index={index} value={String(size)}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ) : null;

  const controls = (
    <>
      <Button
        type="button"
        variant="tertiary"
        size="icon"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <PreviousIcon size={16} strokeWidth={1.5} aria-hidden />
      </Button>
      {showNumbers ? (
        <ul className="flex items-center gap-1">
          {pageItems(page, totalPages, siblings).map((item, index) =>
            item === "ellipsis" ? (
              <li key={`ellipsis-${index}`} className="flex size-9 items-center justify-center text-[12px] text-neutral-400 dark:text-neutral-500" aria-hidden="true">
                …
              </li>
            ) : (
              <li key={item}>
                <Button
                  type="button"
                  size="compact"
                  variant={item === page ? "primary" : "tertiary"}
                  aria-current={item === page ? "page" : undefined}
                  aria-label={`Page ${item}`}
                  onClick={() => onPageChange(item)}
                >
                  {item}
                </Button>
              </li>
            )
          )}
        </ul>
      ) : null}
      <Button
        type="button"
        variant="tertiary"
        size="icon"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <NextIcon size={16} strokeWidth={1.5} aria-hidden />
      </Button>
    </>
  );

  const rangeStart = pageSize ? (page - 1) * pageSize + 1 : 1;
  const rangeEnd = pageSize
    ? Math.min(page * pageSize, totalItems ?? totalPages * pageSize)
    : totalItems ?? totalPages;

  return (
    <nav {...props} aria-label={label} className={cn("flex flex-wrap items-center gap-2", className)}>
      {variant === "info" ? (
        <span className="font-mono text-[11px] text-muted-foreground">
          Page {page} of {totalPages}
        </span>
      ) : null}
      {variant === "range" ? (
        <>
          {sizeSelector}
          <span className="font-mono text-[11px] text-muted-foreground">
            {rangeStart}-{rangeEnd} of {totalItems ?? totalPages}
          </span>
        </>
      ) : null}
      {controls}
      {variant === "go-to" ? (
        <form
          className="flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const target = Number(goTo);
            if (Number.isInteger(target) && target >= 1 && target <= totalPages) {
              onPageChange(target);
              setGoTo("");
            }
          }}
        >
          <label htmlFor="pagination-go-to" className="text-[12px] text-muted-foreground">
            Go to page
          </label>
          <Input
            id="pagination-go-to"
            type="number"
            inputMode="numeric"
            min={1}
            max={totalPages}
            value={goTo}
            onChange={(event) => setGoTo(event.target.value)}
            className="w-16"
          />
        </form>
      ) : null}
      {variant === "info" ? sizeSelector : null}
    </nav>
  );
}

Pagination.displayName = "Pagination";

export { Pagination };
export type { PaginationProps, PaginationVariant };
