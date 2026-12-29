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
import { fontWeights } from "@/lib/font-weight";
import { overlayBackdropClass, type OverlayBackdrop } from "@/lib/overlay-backdrop";
import { useIcons } from "@/lib/icon-context";
import { useShape } from "@/lib/shape-context";
import { useSizeVariant, typeClass } from "@/lib/size-context";
import { SurfaceProvider, useSurface } from "@/lib/surface-context";
import { surfaceClasses } from "@/lib/surface-classes";
import { Button } from "@/components/ui/button";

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

const SHEET_OFFSET = 4;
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

function sizeValue(size: SheetSize) {
  if (typeof size === "number") return `${size}px`;
  if (size === "sm") return "320px";
  if (size === "lg") return "640px";
  return "480px";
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

const SheetContent = forwardRef<HTMLDivElement, SheetContentProps>(
  ({ className, children, size = "md", presentation = "edge", backdrop = "scrim", container, showCloseButton = true, style, ...props }, ref) => {
    const icons = useIcons();
    const XIcon = icons.x;
    const side = useContext(SheetSideContext);
    const shape = useShape();
    const substrate = useSurface();
    const sheetLevel = Math.min(substrate + SHEET_OFFSET, 8);

    const vars = { ...style, "--sheet-size": sizeValue(size) } as CSSProperties;

    return (
      <DrawerPrimitive.Portal container={container ?? undefined}>
        {backdrop !== "none" ? (
          <DrawerPrimitive.Backdrop
            className={cn("sheet-backdrop", overlayBackdropClass(backdrop, !!container))}
          />
        ) : null}
        <DrawerPrimitive.Viewport
          className={cn(container ? "absolute inset-0" : "fixed inset-0", "z-[var(--z-modal,50)]")}
        >
          <DrawerPrimitive.Popup
            ref={ref}
            data-side={side}
            data-contained={container ? "" : undefined}
            data-presentation={presentation === "inset" ? "inset" : undefined}
            className={cn(
              "sheet-popup",
              surfaceClasses(sheetLevel),
              shape.container,
              className
            )}
            style={vars}
            {...props}
          >
            <DrawerPrimitive.Content className="flex h-full max-h-full flex-col p-6">
              <SurfaceProvider value={sheetLevel}>
                {showCloseButton ? (
                  <DrawerPrimitive.Close
                    render={
                      <Button variant="ghost" size="icon-sm" className="absolute right-4 top-4">
                        <XIcon />
                        <span className="sr-only">Close</span>
                      </Button>
                    }
                  />
                ) : null}
                {children}
              </SurfaceProvider>
            </DrawerPrimitive.Content>
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    );
  }
);
SheetContent.displayName = "SheetContent";

function SheetHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4 flex flex-col gap-1.5 pr-8", className)} {...props} />;
}

const SheetTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    const compact = useSizeVariant() === "compact";
    return (
      <DrawerPrimitive.Title
        ref={ref}
        className={cn(typeClass("title", compact ? "compact" : "default"), "text-foreground", className)}
        style={{ fontVariationSettings: fontWeights.semibold }}
        {...props}
      />
    );
  }
);
SheetTitle.displayName = "SheetTitle";

const SheetDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const compact = useSizeVariant() === "compact";
    return (
      <DrawerPrimitive.Description
        ref={ref}
        className={cn(typeClass("body", compact ? "compact" : "default"), "text-muted-foreground", className)}
        {...props}
      />
    );
  }
);
SheetDescription.displayName = "SheetDescription";

function SheetFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-auto flex flex-wrap justify-end gap-2 pt-4", className)} {...props} />;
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
