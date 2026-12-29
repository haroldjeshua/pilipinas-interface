"use client";

import { forwardRef, type HTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { nestedRadius, useShape } from "@/lib/shape-context";
import { SizeProvider, useSize, type SizeVariant } from "@/lib/size-context";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button, type ButtonProps } from "@/components/ui/button";

type InputGroupAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Pins the group to one step of the size ladder. Omitted, it follows SizeProvider. */
  size?: SizeVariant;
}

const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(
  ({ className, size, children, ...props }, ref) => {
    const shape = useShape();
    const sizeClasses = useSize(size);
    const compact = sizeClasses.variant === "compact";
    return (
      <div
        ref={ref}
        data-slot="input-group"
        className={cn(
          "group/input-group relative flex w-full min-w-0 items-center border border-border bg-transparent text-foreground",
          "transition-[background-color,border-color,box-shadow] duration-80",
          "hover:bg-hover",
          "focus-within:border-foreground/40 focus-within:hover:bg-transparent",
          "focus-within:outline-none focus-within:[box-shadow:var(--focus-ring-shadow)]",
          "has-[[aria-invalid=true]]:border-destructive/50 has-[[aria-invalid=true]]:focus-within:border-foreground/40",
          "has-[:disabled]:opacity-50 has-[:disabled]:pointer-events-none",
          "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:items-stretch",
          "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:items-stretch",
          shape.input,
          sizeClasses.control,
          "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-end]]:h-auto",
          compact ? "gap-1.5 px-2.5" : "gap-2 px-3",
          compact
            ? "has-[>[data-align=block-start]]:py-2 has-[>[data-align=block-end]]:py-2"
            : "has-[>[data-align=block-start]]:py-2.5 has-[>[data-align=block-end]]:py-2.5",
          className
        )}
        {...props}
      >
        <SizeProvider size={sizeClasses.variant}>{children}</SizeProvider>
      </div>
    );
  }
);
InputGroup.displayName = "InputGroup";

interface InputGroupAddonProps extends HTMLAttributes<HTMLDivElement> {
  align?: InputGroupAlign;
}

const InputGroupAddon = forwardRef<HTMLDivElement, InputGroupAddonProps>(
  ({ className, align = "inline-start", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex shrink-0 items-center gap-1.5 text-muted-foreground [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
        align === "inline-start" && "order-first",
        align === "inline-end" && "order-last",
        align === "block-start" && "order-first w-full pb-1",
        align === "block-end" && "order-last w-full pt-1",
        className
      )}
      {...props}
    />
  )
);
InputGroupAddon.displayName = "InputGroupAddon";

const InputGroupText = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      data-slot="input-group-text"
      className={cn(
        "whitespace-nowrap text-[length:var(--fs-body-compact,12px)] leading-none text-muted-foreground",
        className
      )}
      {...props}
    />
  )
);
InputGroupText.displayName = "InputGroupText";

interface InputGroupInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: SizeVariant;
}

const InputGroupInput = forwardRef<HTMLInputElement, InputGroupInputProps>(
  ({ className, size, ...props }, ref) => {
    const sizeClasses = useSize(size);
    return (
      <Input
        ref={ref}
        ui="group"
        size={size}
        className={cn("order-2 h-full min-w-0 flex-1 px-0", sizeClasses.field, className)}
        {...props}
      />
    );
  }
);
InputGroupInput.displayName = "InputGroupInput";

interface InputGroupTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  size?: SizeVariant;
}

const InputGroupTextarea = forwardRef<HTMLTextAreaElement, InputGroupTextareaProps>(
  ({ className, size, ...props }, ref) => (
    <Textarea
      ref={ref}
      ui="group"
      size={size}
      className={cn("order-2", className)}
      {...props}
    />
  )
);
InputGroupTextarea.displayName = "InputGroupTextarea";

const InputGroupButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, size = "sm", variant = "ghost", type = "button", ...props }, ref) => {
    const shape = useShape();
    const sizeClasses = useSize();
    const compact = sizeClasses.variant === "compact";
    // Nest radius to the group curve (4px visual inset + 1px border).
    const inset = compact ? 3 : 4;
    const radius = nestedRadius(shape.bgRadius, inset, 1);
    return (
      <Button
        ref={ref}
        type={type}
        size={size}
        variant={variant}
        data-slot="input-group-button"
        className={cn("shrink-0", compact ? "-me-1.5" : "-me-2", className)}
        style={{ borderRadius: radius, ...((props as any).style || {}) }}
        {...props}
      />
    );
  }
);
InputGroupButton.displayName = "InputGroupButton";

export {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
  InputGroupButton,
};
export type { InputGroupProps, InputGroupAddonProps, InputGroupInputProps, InputGroupTextareaProps, InputGroupAlign };
