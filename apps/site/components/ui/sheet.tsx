"use client";

import {
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { cn } from "@/lib/utils";
import { overlayBackdropClass, type OverlayBackdrop } from "@/lib/overlay-backdrop";
import { useIcons } from "@/lib/icon-context";

type SheetSide = "bottom" | "top" | "left" | "right";

type SheetSize = "sm" | "md" | "lg" | number | string;

interface SheetProps {
  /** Edge the panel enters from. @default "bottom" */
  side?: SheetSide;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Base UI Drawer modal mode. @default true */
  modal?: boolean | "trap-focus";
  /** Set false to disable outside press and swipe dismissal. @default true */
  dismissible?: boolean;
  /** Bottom-side snap points. Fractions are viewport heights; numbers above 1 are pixels. */
  snapPoints?: (number | string)[];
  snapPoint?: number | string | null;
  onSnapPointChange?: (point: number | string | null) => void;
  children?: ReactNode;
}

const SWIPE: Record<SheetSide, "up" | "down" | "left" | "right"> = {
  bottom: "down",
  top: "up",
  left: "left",
  right: "right",
};

const SheetSideContext = createContext<SheetSide>("bottom");


interface SheetContentProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Preset or custom length. @default "md" */
  size?: SheetSize;
  /** Visual presentation. `inset` floats the panel with margin from edges. @default "edge" */
  presentation?: "edge" | "inset";
  /** Treatment behind the panel. @default "scrim" */
  backdrop?: OverlayBackdrop;
  /** Scope the panel to a bounded region instead of the viewport. */
  container?: HTMLElement | null;
  /** The ✕ in the panel header. @default true */
  showCloseButton?: boolean;
}

interface SheetSlotProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  render?: ReactElement;
  asChild?: boolean;
}

function slotRender(render: ReactElement | undefined, asChild: boolean | undefined, children: ReactNode) {
  if (render) return render;
  return asChild && isValidElement(children) ? (children as ReactElement) : undefined;
}

function Sheet({
  side = "bottom",
  open,
  defaultOpen,
  onOpenChange,
  modal = true,
  dismissible = true,
  snapPoints,
  snapPoint,
  onSnapPointChange,
  children,
}: SheetProps) {
  return (
    <SheetSideContext.Provider value={side}>
      <DrawerPrimitive.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        modal={modal}
        disablePointerDismissal={!dismissible}
        swipeDirection={SWIPE[side]}
        snapPoints={snapPoints}
        snapPoint={snapPoint}
        onSnapPointChange={onSnapPointChange}
      >
        {children}
      </DrawerPrimitive.Root>
    </SheetSideContext.Provider>
  );
}
Sheet.displayName = "Sheet";

const SheetTrigger = forwardRef<HTMLButtonElement, SheetSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const element = slotRender(render, asChild, children);
    return element ? (
      <DrawerPrimitive.Trigger ref={ref} render={element} {...props} />
    ) : (
      <DrawerPrimitive.Trigger ref={ref} {...props}>{children}</DrawerPrimitive.Trigger>
    );
  }
);
SheetTrigger.displayName = "SheetTrigger";

const SheetClose = forwardRef<HTMLButtonElement, SheetSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const element = slotRender(render, asChild, children);
    return element ? (
      <DrawerPrimitive.Close ref={ref} render={element} {...props} />
    ) : (
      <DrawerPrimitive.Close ref={ref} {...props}>{children}</DrawerPrimitive.Close>
    );
  }
);
SheetClose.displayName = "SheetClose";

const sizeValue = (size: SheetSize) =>
  typeof size === "number" ? `${size}px` : size === "sm" ? "320px" : size === "lg" ? "640px" : "480px";

const SheetContent = forwardRef<HTMLDivElement, SheetContentProps>(
  ({ className, children, size = "md", presentation = "edge", backdrop = "scrim", container, showCloseButton = true, style, ...props }, ref) => {
    const icons = useIcons();
    const XIcon = icons.x;
    const side = useContext(SheetSideContext);

    const vars = { ...style, "--sheet-size": sizeValue(size) } as CSSProperties;

    return (
      <DrawerPrimitive.Portal container={container ?? undefined}>
        {backdrop !== "none" ? (
          <DrawerPrimitive.Backdrop
            className={cn("sheet-backdrop", overlayBackdropClass(backdrop, !!container))}
          />
        ) : null}
        <DrawerPrimitive.Viewport className={cn(container ? "absolute inset-0" : "fixed inset-0", "z-[var(--z-modal,50)]")}>
          <DrawerPrimitive.Popup
            ref={ref}
            data-side={side}
            data-inset={container ? "" : undefined}
            data-presentation={presentation === "inset" ? "inset" : undefined}
            className={cn("sheet-popup", className)}
            style={vars}
            {...props}
          >
            <DrawerPrimitive.Content className="flex h-full max-h-full flex-col p-5">
              {showCloseButton ? (
                <DrawerPrimitive.Close
                  aria-label="Close panel"
                  className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <XIcon size={16} strokeWidth={2} aria-hidden />
                </DrawerPrimitive.Close>
              ) : null}
              {children}
            </DrawerPrimitive.Content>
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    );
  }
);
SheetContent.displayName = "SheetContent";

function SheetHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn("mb-3 flex flex-col gap-1 pr-8", className)} />;
}

const SheetTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>((props, ref) => (
  <DrawerPrimitive.Title ref={ref} {...props} className={cn("font-display text-[18px] leading-6 text-foreground", props.className)} />
));
SheetTitle.displayName = "SheetTitle";

const SheetDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>((props, ref) => (
  <DrawerPrimitive.Description ref={ref} {...props} className={cn("text-[13px] leading-5 text-muted-foreground", props.className)} />
));
SheetDescription.displayName = "SheetDescription";

function SheetFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn("mt-auto flex flex-wrap justify-end gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800", className)} />;
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
};
