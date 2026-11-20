"use client";

import {
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "@/lib/utils";
import { Elevated } from "@/lib/elevated";
import { popupMotionClass } from "@/lib/popup";
import { usePopupShape } from "@/lib/shape-context";

// ---------------------------------------------------------------------------
// Popover — a small anchored surface for secondary content and actions.
// Base UI owns positioning, outside press and dismissal; this layer only adds
// the shared surface ladder, radius hierarchy and popup enter/exit classes.
// ---------------------------------------------------------------------------

interface PopoverProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** `false` by default. Use `trap-focus` when the panel must hold focus. */
  modal?: boolean | "trap-focus";
  children?: ReactNode;
}

function Popover({ open, defaultOpen, onOpenChange, modal, children }: PopoverProps) {
  return (
    <PopoverPrimitive.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => onOpenChange?.(next)}
      modal={modal}
    >
      {children}
    </PopoverPrimitive.Root>
  );
}

interface PopoverSlotProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Element to render as the control, e.g. a Button. */
  render?: ReactElement;
  /** Compose onto the single child element instead. */
  asChild?: boolean;
}

function slotElement(render: ReactElement | undefined, asChild: boolean | undefined, children: ReactNode) {
  if (render) return render;
  return asChild && isValidElement(children) ? children : undefined;
}

const PopoverTrigger = forwardRef<HTMLButtonElement, PopoverSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const element = slotElement(render, asChild, children);
    return element ? (
      <PopoverPrimitive.Trigger ref={ref} render={element} {...props} />
    ) : (
      <PopoverPrimitive.Trigger ref={ref} {...props}>
        {children}
      </PopoverPrimitive.Trigger>
    );
  }
);
PopoverTrigger.displayName = "PopoverTrigger";

const PopoverClose = forwardRef<HTMLButtonElement, PopoverSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const element = slotElement(render, asChild, children);
    return element ? (
      <PopoverPrimitive.Close ref={ref} render={element} {...props} />
    ) : (
      <PopoverPrimitive.Close ref={ref} {...props}>
        {children}
      </PopoverPrimitive.Close>
    );
  }
);
PopoverClose.displayName = "PopoverClose";

interface PopoverContentProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
}

const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  (
    {
      children,
      className,
      side = "bottom",
      align = "center",
      sideOffset = 8,
      ...props
    },
    ref
  ) => {
    const shape = usePopupShape();
    return (
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className="z-[var(--z-popover)]"
        >
          <PopoverPrimitive.Popup
            ref={ref}
            className={cn(
              "outline-none",
              popupMotionClass,
              "transition-[opacity,transform] duration-150 ease-out",
              "data-[starting-style]:translate-y-[var(--popup-enter-y)] data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0",
              "data-[ending-style]:translate-y-[var(--popup-enter-y)] data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0"
            )}
            {...props}
          >
            <Elevated
              offset={2}
              className={cn("w-72 p-4", shape.container, className)}
            >
              {children}
            </Elevated>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    );
  }
);
PopoverContent.displayName = "PopoverContent";

const PopoverTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <PopoverPrimitive.Title
      ref={ref}
      className={cn("m-0 text-[13px] font-semibold text-foreground", className)}
      {...props}
    />
  )
);
PopoverTitle.displayName = "PopoverTitle";

const PopoverDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <PopoverPrimitive.Description
      ref={ref}
      className={cn("m-0 mt-1 text-[12px] leading-5 text-muted-foreground", className)}
      {...props}
    />
  )
);
PopoverDescription.displayName = "PopoverDescription";

export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
  PopoverTitle,
  PopoverDescription,
};
export type {
  PopoverProps,
  PopoverSlotProps,
  PopoverContentProps,
};
