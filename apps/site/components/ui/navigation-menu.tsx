"use client";

import {
  forwardRef,
  useEffect,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/springs";
import { useIcons } from "@/lib/icon-context";
import { usePopupShape } from "@/lib/shape-context";

// ---------------------------------------------------------------------------
// NavigationMenu — Base UI's NavigationMenu primitive in the PH-INT voice.
//
// Base UI owns hover intent, switching between triggers without flicker,
// viewport collision, outside press, Escape and keyboard movement. This layer
// owns the shape, the Keyline chevron and the shared spring transition.
//
//   <NavigationMenu>
//     <NavigationMenuList>
//       <NavigationMenuItem value="office">
//         <NavigationMenuTrigger>The office</NavigationMenuTrigger>
//         <NavigationMenuContent>...your links...</NavigationMenuContent>
//       </NavigationMenuItem>
//     </NavigationMenuList>
//     <NavigationMenuViewport />
//   </NavigationMenu>
// ---------------------------------------------------------------------------

const NavigationMenu = forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn("relative flex items-center", className)}
    {...props}
  />
));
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
      "rounded-sm text-body text-foreground underline-offset-4 outline-none",
      "hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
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
      className={cn("w-full outline-none", className)}
      {...props}
    >
      {/* Each content mounts fresh on switch, so this enter is the switch
          easing: a short rise under the shared spring while the viewport
          springs to the new size. */}
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring.moderate}
      >
        {children}
      </motion.div>
    </NavigationMenuPrimitive.Content>
  );
});
NavigationMenuContent.displayName = "NavigationMenuContent";

/**
 * The single viewport all contents switch inside. Base UI keeps it mounted
 * while the open value changes, so moving between triggers swaps content
 * without unmounting the surface or flashing an empty frame.
 */
const NavigationMenuViewport = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Portal>
>(({ children, ...props }, ref) => {
  const reduceMotion = useReducedMotion();
  const shape = usePopupShape();
  const popupRadius = shape.bgRadius + 4;
  const [viewportNode, setViewportNode] = useState<HTMLDivElement | null>(
    null
  );
  const [contentSize, setContentSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  // Measure the active content (scroll size, so the measurement stays honest
  // while the wrapper is mid-resize) and spring the surface between sizes when
  // the open item changes, instead of jumping. Reduced motion keeps auto size.
  useEffect(() => {
    if (!viewportNode || reduceMotion) return;
    const measure = () =>
      setContentSize({
        width: viewportNode.scrollWidth,
        height: viewportNode.scrollHeight,
      });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewportNode);
    return () => observer.disconnect();
  }, [viewportNode, reduceMotion]);

  return (
    <NavigationMenuPrimitive.Portal {...props}>
      <NavigationMenuPrimitive.Positioner
        sideOffset={8}
        align="center"
        className="z-50 outline-none"
      >
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : -6, scale: reduceMotion ? 1 : 0.98 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            ...(contentSize && !reduceMotion ? contentSize : null),
          }}
          transition={spring.moderate}
          style={{ transformOrigin: "center top", borderRadius: popupRadius }}
          className="overflow-hidden border border-border bg-popover text-popover-foreground shadow-[var(--shadow-8)]"
        >
          <NavigationMenuPrimitive.Viewport
            ref={(node) => {
              setViewportNode(node);
              if (typeof ref === "function") ref(node);
              else if (ref) (ref as { current: HTMLDivElement | null }).current = node;
            }}
            className="relative"
          >
            {children}
          </NavigationMenuPrimitive.Viewport>
        </motion.div>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
});
NavigationMenuViewport.displayName = "NavigationMenuViewport";

/**
 * Convenience panel for one content column inside NavigationMenuContent.
 * variant="framed" recesses the panel one surface step and insets it, so
 * NavigationMenuGroup cards inside sit as separate bordered tiles divided
 * by gaps over the recessed ground — the nested-borders treatment.
 */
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

/** One bordered tile inside a framed panel, with its own surface and padding. */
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
