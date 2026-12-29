"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { fontWeights } from "@/lib/font-weight";
import { useShape } from "@/lib/shape-context";
import { useSize, type SizeVariant } from "@/lib/size-context";

// ---------------------------------------------------------------------------
// A multi-line text field with the Input's hairline: fixed --border at rest,
// the hover fill, and a neutral 40% border while focused. It grows with its
// content (field-sizing) from three lines to ten, then scrolls; browsers
// without field-sizing keep the minimum height and scroll.
// ---------------------------------------------------------------------------

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Pins the text and padding to one step of the size ladder. Omitted, it
   *  follows the surrounding SizeProvider. */
  size?: SizeVariant;
  /** `group` removes the control's own chrome so an InputGroup can provide it. */
  ui?: "default" | "group";
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size, ui = "default", style, ...props }, ref) => {
    const shape = useShape();
    const sizeClasses = useSize(size);
    const compact = sizeClasses.variant === "compact";

    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        className={cn(
          "w-full min-w-0 bg-transparent text-foreground outline-none",
          "field-sizing-content resize-none",
          "placeholder:text-muted-foreground",
          ui === "group" ? "disabled:pointer-events-none" : "disabled:opacity-50 disabled:pointer-events-none",
          compact ? "min-h-[64px] py-1" : "min-h-[76px] py-[7px]",
          compact ? "max-h-[190px]" : "max-h-[216px]",
          ui === "group"
            ? ["flex-1 px-0"]
            : [
                "border border-border",
                "transition-[background-color,border-color,box-shadow] duration-80",
                "hover:bg-hover",
                "aria-invalid:border-destructive/50",
                "focus:border-foreground/40 aria-invalid:focus:border-foreground/40 focus:hover:bg-transparent focus-visible:outline-none focus-visible:[box-shadow:var(--focus-ring-shadow)]",
                shape.variant === "pill" ? shape.mergedBg : shape.input,
                sizeClasses.px,
              ],
          sizeClasses.field,
          className
        )}
        style={{ fontVariationSettings: fontWeights.normal, ...style }}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
export type { TextareaProps };
export default Textarea;
