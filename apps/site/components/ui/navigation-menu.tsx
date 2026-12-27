"use client";

import { createContext, forwardRef, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring, exitFallbackMs } from "@/lib/springs";
import { useIcons } from "@/lib/icon-context";
import { usePopupShape } from "@/lib/shape-context";

// ---------------------------------------------------------------------------
// NavigationMenu — Base UI's NavigationMenu primitive in the PH-INT voice.
//
// Motion wiring follows FF's Base UI dialog pattern:
// - Root is controlled and gets actionsRef.
// - Closing calls details.preventUnmountOnClose() so Base UI doesn't unmount
//   before the Motion exit finishes; onAnimationComplete calls unmount().
// - Popup uses a render callback and reads state.transitionStatus === "ending"
//   to drive Motion animate/transition (Motion owns opacity/transform).
// ---------------------------------------------------------------------------

type NavigationMenuActions = NavigationMenuPrimitive.Root.Actions;
type NavigationMenuOpenContextValue = {
  open: boolean;
  actionsRef: React.RefObject<NavigationMenuActions | null>;
};
const NavigationMenuOpenContext = createContext<NavigationMenuOpenContextValue | null>(null);

const NavigationMenu = forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, value: controlledValue, defaultValue, onValueChange, ...props }, ref) => {
  const [uncontrolledValue, setUncontrolledValue] = useState<string | null>(
    (defaultValue as string | null | undefined) ?? null
  );
  const value = controlledValue !== undefined ? (controlledValue as string | null) : uncontrolledValue;
  const open = value != null;

  // FF Base UI pattern: hold unmount so Motion exit can finish.
  const actionsRef = useRef<NavigationMenuActions | null>(null);
  const [rootOpen, setRootOpen] = useState(open);
  if (open && !rootOpen) setRootOpen(true);
  useLayoutEffect(() => {
    if (open || !rootOpen) return;
    if (actionsRef.current) actionsRef.current.close();
    else setRootOpen(false);
  }, [open, rootOpen]);

  const handleValueChange = (
    next: string | null,
    eventDetails: { preventUnmountOnClose?: () => void } & Record<string, unknown>
  ) => {
    const nextOpen = next != null;
    if (!nextOpen) {
      eventDetails.preventUnmountOnClose?.();
      setRootOpen(false);
    }
    if (controlledValue === undefined) setUncontrolledValue(next);
    if (next !== value) onValueChange?.(next as never, eventDetails as never);
  };

  const exit = useMemo(() => ({ open, actionsRef }), [open, actionsRef]);

  return (
    <NavigationMenuOpenContext.Provider value={exit}>
      <NavigationMenuPrimitive.Root
        ref={ref}
        className={cn("relative flex items-center", className)}
        value={(rootOpen ? value : null) as never}
        onValueChange={handleValueChange as never}
        actionsRef={actionsRef}
        {...props}
      />
    </NavigationMenuOpenContext.Provider>
  );
});
NavigationMenu.displayName = "NavigationMenu";

const NavigationMenuList = forwardRef<
  HTMLUListElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn("flex items-center gap-6", className)}
    {...props}
  />
));
NavigationMenuList.displayName = "NavigationMenuList";

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const NavigationMenuTrigger = forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => {
  const icons = useIcons();
  const ChevronDown = icons["chevron-down"];
  return (
    <NavigationMenuPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex items-center gap-1.5 text-[13px] text-muted-foreground outline-none",
        "transition-colors duration-150 hover:text-foreground focus-visible:text-foreground",
        "focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden
        size={14}
        strokeWidth={2}
        className="shrink-0 transition-transform duration-200 group-data-[popup-open]:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  );
});
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

const NavigationMenuLink = forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Link>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Link
    ref={ref}
    className={cn(
      "rounded-sm text-body text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground",
      "focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
      className
    )}
    {...props}
  />
));
NavigationMenuLink.displayName = "NavigationMenuLink";

const NavigationMenuContent = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const reduceMotion = useReducedMotion();
  return (
    <NavigationMenuPrimitive.Content
      ref={ref}
      render={(contentProps, state) => {
        const {
          className: contentClassName,
          onDrag: _onDrag,
          onDragStart: _onDragStart,
          onDragEnd: _onDragEnd,
          onAnimationStart: _onAnimationStart,
          onAnimationEnd: _onAnimationEnd,
          onAnimationIteration: _onAnimationIteration,
          ...rest
        } = contentProps as React.HTMLAttributes<HTMLDivElement> & Record<string, unknown>;
        const dir = state.activationDirection;
        const fromX =
          reduceMotion || !dir
            ? 0
            : dir === "right"
              ? -12
              : dir === "left"
                ? 12
                : 0;
        const toX =
          reduceMotion || !dir
            ? 0
            : dir === "right"
              ? 12
              : dir === "left"
                ? -12
                : 0;
        const exiting = !state.open;
        return (
          <motion.div
            {...(rest as Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration">)}
            className={cn("w-full outline-none", contentClassName as string | undefined)}
            initial={{ opacity: 0, x: fromX, y: reduceMotion ? 0 : 4 }}
            animate={
              exiting
                ? { opacity: 0, x: toX, y: 0 }
                : { opacity: 1, x: 0, y: 0 }
            }
            transition={reduceMotion ? { duration: 0 } : exiting ? spring.slow.exit : spring.slow}
          >
            {children}
          </motion.div>
        );
      }}
      className={className}
      {...props}
    />
  );
});
NavigationMenuContent.displayName = "NavigationMenuContent";

const NavigationMenuViewport = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, children, ...props }, ref) => {
  const reduceMotion = useReducedMotion();
  const shape = usePopupShape();
  const exit = useContext(NavigationMenuOpenContext);
  const exitOpen = exit?.open ?? true;
  const exitActionsRef = exit?.actionsRef;
  const popupRadius = shape.bgRadius + 4;

  useEffect(() => {
    if (exitOpen) return;
    const id = setTimeout(
      () => exitActionsRef?.current?.unmount(),
      exitFallbackMs(spring.slow)
    );
    return () => clearTimeout(id);
  }, [exitOpen, exitActionsRef]);

  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        sideOffset={8}
        align="center"
        collisionPadding={{ top: 8, right: 16, bottom: 8, left: 16 }}
        className="z-50 outline-none"
      >
        <NavigationMenuPrimitive.Popup
          render={(popupProps, state) => {
            const exiting = state.transitionStatus === "ending";
            const {
              style: baseStyle,
              className: popupClassName,
              onDrag: _onDrag,
              onDragStart: _onDragStart,
              onDragEnd: _onDragEnd,
              onAnimationStart: _onAnimationStart,
              onAnimationEnd: _onAnimationEnd,
              onAnimationIteration: _onAnimationIteration,
              ...rest
            } = popupProps as React.HTMLAttributes<HTMLDivElement> & Record<string, unknown>;
            return (
              <motion.div
                {...(rest as Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration">)}
                className={cn(
                  "overflow-hidden border border-border bg-popover text-popover-foreground shadow-[var(--shadow-8)] outline-none",
                  "transition-[width,height] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                  "data-[starting-style]:transition-none data-[ending-style]:transition-none",
                  popupClassName as string | undefined
                )}
                style={{
                  ...(baseStyle as React.CSSProperties | undefined),
                  transformOrigin: "var(--transform-origin)",
                  borderRadius: popupRadius,
                  width: "var(--popup-width)",
                  height: "var(--popup-height)",
                  maxWidth: "var(--available-width)",
                }}
                initial={{ opacity: 0, transform: reduceMotion ? "none" : "translateY(-6px) scale(0.98)" }}
                animate={{
                  opacity: exiting ? 0 : 1,
                  transform: exiting
                    ? (reduceMotion ? "none" : "translateY(-6px) scale(0.96)")
                    : "translateY(0px) scale(1)",
                }}
                transition={exiting ? spring.slow.exit : spring.slow}
                onAnimationComplete={() => {
                  if (exiting) exitActionsRef?.current?.unmount();
                }}
              >
                <NavigationMenuPrimitive.Viewport
                  ref={ref}
                  className={cn("relative h-full w-full", className)}
                  {...props}
                >
                  {children}
                </NavigationMenuPrimitive.Viewport>
              </motion.div>
            );
          }}
        />
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
});
NavigationMenuViewport.displayName = "NavigationMenuViewport";

function NavigationMenuPanel({
  className,
  children,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  variant?: "default" | "framed";
}) {
  return (
    <div
      className={cn(
        variant === "framed" ? "bg-surface-1 p-2.5" : "p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function NavigationMenuGroup({
  className,
  children,
  style,
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  const shape = usePopupShape();
  return (
    <div
      style={{ borderRadius: Math.max(1, shape.bgRadius - 2), ...style }}
      className={cn("border border-border bg-popover p-5", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport,
  NavigationMenuPanel,
  NavigationMenuGroup,
};
