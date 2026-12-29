"use client";

import {
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { fontWeights } from "@/lib/font-weight";
import { overlayBackdropClass, type OverlayBackdrop } from "@/lib/overlay-backdrop";
import { spring, exitFallbackMs } from "@/lib/springs";
import { usePopupExit } from "@/hooks/use-popup-exit";
import { omit } from "@/lib/omit";
import { useShape } from "@/lib/shape-context";
import { useSize, useSizeVariant, typeClass } from "@/lib/size-context";
import { SurfaceProvider, useSurface } from "@/lib/surface-context";
import { surfaceClasses } from "@/lib/surface-classes";
import { Button } from "@/components/ui/button";

const DIALOG_OFFSET = 4;

interface AlertDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

type AlertDialogActions = AlertDialogPrimitive.Root.Actions;

const AlertDialogExitContext = createContext<{
  open: boolean;
  actionsRef: React.RefObject<AlertDialogActions | null>;
} | null>(null);

function AlertDialog({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: AlertDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const { actionsRef, rootOpen, onOpenChange: handleOpenChange } = usePopupExit<AlertDialogActions>(
    open,
    setOpen
  );
  const exit = useMemo(() => ({ open, actionsRef }), [open, actionsRef]);

  return (
    <AlertDialogExitContext.Provider value={exit}>
      <AlertDialogPrimitive.Root
        open={rootOpen}
        onOpenChange={handleOpenChange}
        actionsRef={actionsRef}
      >
        {children}
      </AlertDialogPrimitive.Root>
    </AlertDialogExitContext.Provider>
  );
}

interface AlertDialogSlotProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  render?: ReactElement;
  asChild?: boolean;
}

function slotRender(
  render: ReactElement | undefined,
  asChild: boolean | undefined,
  children: ReactNode
) {
  if (render) return render;
  return asChild && isValidElement(children) ? (children as ReactElement) : undefined;
}

const AlertDialogTrigger = forwardRef<HTMLButtonElement, AlertDialogSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const el = slotRender(render, asChild, children);
    return el ? (
      <AlertDialogPrimitive.Trigger ref={ref} render={el} {...props} />
    ) : (
      <AlertDialogPrimitive.Trigger ref={ref} {...props}>
        {children}
      </AlertDialogPrimitive.Trigger>
    );
  }
);
AlertDialogTrigger.displayName = "AlertDialogTrigger";

const AlertDialogClose = forwardRef<HTMLButtonElement, AlertDialogSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const el = slotRender(render, asChild, children);
    return el ? (
      <AlertDialogPrimitive.Close ref={ref} render={el} {...props} />
    ) : (
      <AlertDialogPrimitive.Close ref={ref} {...props}>
        {children}
      </AlertDialogPrimitive.Close>
    );
  }
);
AlertDialogClose.displayName = "AlertDialogClose";

interface AlertDialogContentProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "lg";
  backdrop?: OverlayBackdrop;
}

const AlertDialogContent = forwardRef<HTMLDivElement, AlertDialogContentProps>(
  ({ className, children, size = "sm", backdrop = "scrim", ...props }, ref) => {
    const shape = useShape();
    const substrate = useSurface();
    const dialogLevel = Math.min(substrate + DIALOG_OFFSET, 8);
    const compact = useSize().variant === "compact";
    const exit = useContext(AlertDialogExitContext);
    const exitOpen = exit?.open ?? true;
    const exitActionsRef = exit?.actionsRef;

    useEffect(() => {
      if (exitOpen) return;
      const id = setTimeout(
        () => exitActionsRef?.current?.unmount(),
        exitFallbackMs(spring.slow)
      );
      return () => clearTimeout(id);
    }, [exitOpen, exitActionsRef]);

    return (
      <AlertDialogPrimitive.Portal>
        {backdrop !== "none" ? (
          <AlertDialogPrimitive.Backdrop
            render={(backdropProps, state) => {
              const exiting = state.transitionStatus === "ending";
              const rest = omit(
                backdropProps as React.HTMLAttributes<HTMLDivElement>,
                ["style", "onDrag", "onDragStart", "onDragEnd", "onAnimationStart", "onAnimationEnd", "onAnimationIteration"]
              );
              return (
                <motion.div
                  {...rest}
                  className={cn(overlayBackdropClass(backdrop), exiting && "pointer-events-none")}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: exiting ? 0 : 1 }}
                  transition={exiting ? spring.slow.exit : spring.slow}
                />
              );
            }}
          />
        ) : null}
        <AlertDialogPrimitive.Popup
          ref={ref}
          render={(popupProps, state) => {
            const exiting = state.transitionStatus === "ending";
            const { style: baseStyle, ...baseProps } =
              popupProps as React.HTMLAttributes<HTMLDivElement>;
            const rest = omit(baseProps, ["onDrag", "onDragStart", "onDragEnd", "onAnimationStart", "onAnimationEnd", "onAnimationIteration"]);
            return (
              <motion.div
                {...rest}
                {...(props as Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration">)}
                className={cn(
                  "fixed left-1/2 top-1/2 z-[var(--z-modal,50)] w-[calc(100%-2rem)]",
                  surfaceClasses(dialogLevel),
                  "p-6 focus:outline-none",
                  size === "sm" && (compact ? "max-w-[360px]" : "max-w-[400px]"),
                  size === "lg" && (compact ? "max-w-[480px]" : "max-w-[540px]"),
                  shape.container,
                  className
                )}
                style={{ ...(baseStyle as React.CSSProperties | undefined), ...(props.style as React.CSSProperties | undefined) }}
                initial={{ opacity: 0, scale: 0.97, x: "-50%", y: "-50%" }}
                animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 0.97 : 1, x: "-50%", y: "-50%" }}
                transition={exiting ? spring.slow.exit : spring.slow}
                onAnimationComplete={() => { if (exiting) exitActionsRef?.current?.unmount(); }}
              >
                <SurfaceProvider value={dialogLevel}>
                  {children}
                </SurfaceProvider>
              </motion.div>
            );
          }}
        />
      </AlertDialogPrimitive.Portal>
    );
  }
);
AlertDialogContent.displayName = "AlertDialogContent";

function AlertDialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5 mb-4", className)} {...props} />;
}

function AlertDialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex justify-end gap-2 mt-6", className)} {...props} />;
}

const AlertDialogTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    const compact = useSizeVariant() === "compact";
    return (
      <AlertDialogPrimitive.Title
        ref={ref}
        className={cn(typeClass("title", compact ? "compact" : "default"), "text-foreground", className)}
        style={{ fontVariationSettings: fontWeights.semibold }}
        {...props}
      />
    );
  }
);
AlertDialogTitle.displayName = "AlertDialogTitle";

const AlertDialogDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const compact = useSizeVariant() === "compact";
    return (
      <AlertDialogPrimitive.Description
        ref={ref}
        className={cn(typeClass("body", compact ? "compact" : "default"), "text-muted-foreground", className)}
        {...props}
      />
    );
  }
);
AlertDialogDescription.displayName = "AlertDialogDescription";

const AlertDialogAction = forwardRef<HTMLButtonElement, AlertDialogSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const el = slotRender(render, asChild, children);
    return el ? (
      <AlertDialogPrimitive.Close ref={ref} render={el} {...props} />
    ) : (
      <AlertDialogPrimitive.Close ref={ref} {...props}>{children}</AlertDialogPrimitive.Close>
    );
  }
);
AlertDialogAction.displayName = "AlertDialogAction";

const AlertDialogCancel = forwardRef<HTMLButtonElement, AlertDialogSlotProps>(
  ({ render, asChild, children, ...props }, ref) => {
    const el = slotRender(render, asChild, children);
    return el ? (
      <AlertDialogPrimitive.Close ref={ref} render={el} {...props} />
    ) : (
      <AlertDialogPrimitive.Close ref={ref} {...props}>{children}</AlertDialogPrimitive.Close>
    );
  }
);
AlertDialogCancel.displayName = "AlertDialogCancel";

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogClose,
};
export type { AlertDialogProps, AlertDialogContentProps };
