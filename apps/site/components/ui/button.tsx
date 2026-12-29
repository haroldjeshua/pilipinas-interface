"use client";

import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { IconComponent } from "@/lib/icon-context";
import { cn } from "@/lib/utils";
import { omit } from "@/lib/omit";
import { useShape } from "@/lib/shape-context";
import { Spinner } from "@/components/ui/spinner";
import { useSizeVariant } from "@/lib/size-context";

const buttonVariants = cva(
  [
    // whitespace-nowrap: a label never breaks onto 2 lines. It also makes
    // the label the button's narrowest width, so a tight row moves the
    // button (or overflows) instead of squeezing it.
    "group relative isolate inline-flex items-center justify-center outline-none cursor-pointer select-none whitespace-nowrap",
    "transition-colors duration-80",
    // A loading button is disabled too, but stays at full strength: aria-busy
    // marks it as working, not unavailable.
    "disabled:not-aria-busy:opacity-50 disabled:pointer-events-none",
    "focus-visible:ring-1 focus-visible:ring-[color:var(--focus-ring,#6B97FF)]",
  ],
  {
    variants: {
      variant: {
        primary: "text-background",
        // Brand ink comes from the accent pair the surrounding scope declares:
        // a sector theme sets --system-accent-ink; otherwise the fluid accent
        // pair (--fluid-accent-ink) answers. #141310 is the built-in ink for
        // the default accent, which passes AA on --fluid-accent in both themes.
        brand: "text-[color:var(--system-accent-ink,var(--fluid-accent-ink,#141310))]",
        // Brand Soft inks itself with the accent pulled toward the foreground:
        // on a 12% accent wash the paired brand ink would be near-invisible
        // in light mode, while the raw accent fails text contrast. Mixing
        // toward --foreground darkens in light mode and lightens in dark.
        "brand-soft":
          "text-[color:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_72%,var(--foreground))]",
        // Gradient and Raised fill from the same accent gradient as each
        // other; they ink with the brand pair, exactly like `brand`.
        "brand-gradient":
          "text-[color:var(--system-accent-ink,var(--fluid-accent-ink,#141310))]",
        "brand-raised":
          "text-[color:var(--system-accent-ink,var(--fluid-accent-ink,#141310))]",
        secondary: "text-foreground",
        outline: "text-foreground",
        tertiary: "text-foreground",
        link: "text-foreground underline underline-offset-4 hover:underline",
        ghost: "text-muted-foreground hover:text-foreground",
        // Tailwind reds, with their values as fallbacks for projects that
        // haven't emitted them. A red-500 wash in both themes under a
        // red-700 label (light) or a red-400 label (dark).
        destructive:
          "[--btn-red:var(--color-red-500,oklch(63.7%_0.237_25.331))] text-[color:light-dark(var(--color-red-700,oklch(50.5%_0.213_27.518)),var(--color-red-400,oklch(70.4%_0.191_22.216)))]",
      },
      // The two-step size ladder shared by every control — see /docs/sizes.
      // default = 36px control height, compact = 28px for dense surfaces.
      size: {
        default: "h-9 px-4 text-[length:var(--fs-body,13px)] leading-[var(--lh-body,20px)] gap-1.5",
        compact: "h-7 px-3 text-[length:var(--fs-body-compact,12px)] leading-[var(--lh-body-compact,18px)] gap-1",
        icon: "h-9 w-9 p-0 [&_svg]:h-4 [&_svg]:w-4",
        "icon-compact": "h-7 w-7 p-0 [&_svg]:h-3.5 [&_svg]:w-3.5",
      },
      iconLeft: { true: "" },
      iconRight: { true: "" },
    },
    // An icon sits 4px closer to its edge than text does: 12px default and
    // 8px compact, against the 16px / 12px base padding.
    compoundVariants: [
      { size: "compact", iconLeft: true, className: "pl-2" },
      { size: "default", iconLeft: true, className: "pl-3" },
      { size: "compact", iconRight: true, className: "pr-2" },
      { size: "default", iconRight: true, className: "pr-3" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

type ButtonSizeCanonical = "default" | "compact" | "icon" | "icon-compact";

/** Public size values: the canonical two-size scale plus the pre-sizes-system
 *  aliases, kept so existing call sites keep compiling. Aliases resolve onto
 *  the canonical ladder (sm → compact; md/lg → default). */
type ButtonSize =
  | ButtonSizeCanonical
  | "sm"
  | "md"
  | "lg"
  | "icon-sm"
  | "icon-lg";

const legacySizeAliases: Partial<Record<ButtonSize, ButtonSizeCanonical>> = {
  sm: "compact",
  md: "default",
  lg: "default",
  "icon-sm": "icon-compact",
  "icon-lg": "icon",
};

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<VariantProps<typeof buttonVariants>, "size"> {
  /** Omitted, the button follows the surrounding SizeProvider (default 36px,
   *  compact 28px). Legacy sm/md/lg values still resolve. */
  size?: ButtonSize;
  /** When true, the given single React-element child becomes the rendered element (slot-style). */
  asChild?: boolean;
  /** Base UI's spelling of `asChild`: the element to render as, with the
   *  button's children as its label. Accepted so code written either way
   *  works, including the shadcn CLI's asChild-to-render rewrite in Base UI
   *  projects. */
  render?: ReactElement;
  /** Accepted for Base UI parity and ignored: the button already knows
   *  whether it renders a native button. */
  nativeButton?: boolean;
  loading?: boolean;
  leadingIcon?: IconComponent;
  trailingIcon?: IconComponent;
  /** Force the visual pressed/held state. Useful when the button drives an
   *  external open piece of UI (a popover, dropdown, etc.) so it reads as
   *  engaged while the menu is showing. */
  active?: boolean;
}

/* Press effect: the surface layer sits 1px inside the button and a
   same-color box-shadow spread fills it back out to the full bounds.
   Pressing collapses the spread, shrinking the surface by exactly 1px per
   side at any width — a scale would warp (2% of a 400px button is 8px
   sideways but under 1px vertically). Primary's fills are opaque
   color-mix()es. Secondary's are see-through (--tint), so it takes on the
   surface or tinted banner under it; its fill and spread ring still never
   double up, since an outer shadow renders only outside the surface box. */
// Accent-derived gradient recipe for the gradient treatments: a top stop
// lightened toward white, the accent itself mid-way, a bottom stop darkened
// toward black — all mixes of the one accent the scope declares, so every
// scope (neutral, national, sector) gets a coherent gradient with no
// per-theme code. Hover/active deepen each stop the way `brand` deepens its
// fill. The spread ring cannot paint a gradient, so it reads --btn-ring
// (a solid mix of the same accent) instead. Class strings are written out
// in full: Tailwind generates utilities from source text, so assembled
// template values would never reach the CSS.
const bgVariants: Record<string, string> = {
  primary:
    "[--btn-bg:var(--foreground)] group-hover:[--btn-bg:color-mix(in_oklab,var(--foreground)_90%,var(--background))] group-active:[--btn-bg:color-mix(in_oklab,var(--foreground)_80%,var(--background))] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  // Brand fills with the accent the scope declares (sector accent first, then
  // the fluid accent). Unlike primary it darkens toward black on hover and
  // press: brand fills are mid-tone with a paired ink at either extreme, so
  // lightening toward the background would erode that ink's contrast.
  brand:
    "[--btn-bg:var(--system-accent,var(--fluid-accent,#6B97FF))] group-hover:[--btn-bg:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))] group-active:[--btn-bg:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_85%,oklch(0_0_0))] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  // Brand Soft: the accent-based secondary. A translucent accent wash (the
  // destructive/secondary pattern) that strengthens on hover; pressing
  // returns to the rest wash while the spread ring collapses as usual.
  "brand-soft":
    "[--btn-bg:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_12%,transparent)] group-hover:[--btn-bg:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_20%,transparent)] group-active:[--btn-bg:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_12%,transparent)] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  // Brand Gradient: gradient surface, restrained inset top highlight, flat.
  // The ring rides --btn-ring because a box-shadow cannot paint a gradient.
  "brand-gradient":
    "[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_78%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_88%,oklch(1_0_0))_55%,var(--system-accent,var(--fluid-accent,#6B97FF))_100%)] [--btn-ring:var(--system-accent,var(--fluid-accent,#6B97FF))] group-hover:[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_74%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(1_0_0))_55%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_96%,oklch(0_0_0))_100%)] group-hover:[--btn-ring:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_96%,oklch(0_0_0))] group-active:[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_70%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_88%,oklch(1_0_0))_55%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))_100%)] group-active:[--btn-ring:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))] bg-[image:var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent)] group-active:shadow-[0_0_0_0px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent)]",
  // Brand Raised: the gradient plus a defined lower edge and controlled
  // external elevation in the --shadow-color token. Hover lifts the
  // elevation; press collapses the ring spread and drops the elevation
  // back; disabled (and therefore loading) sheds the elevation entirely.
  "brand-raised":
    "[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_90%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_100%,oklch(0_0_0))_55%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))_100%)] [--btn-ring:var(--system-accent,var(--fluid-accent,#6B97FF))] group-hover:[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_84%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_96%,oklch(0_0_0))_55%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_88%,oklch(0_0_0))_100%)] group-hover:[--btn-ring:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_96%,oklch(0_0_0))] group-active:[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_80%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))_55%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_84%,oklch(0_0_0))_100%)] group-active:[--btn-ring:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))] bg-[image:var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent),inset_0_-1px_0_color-mix(in_oklab,oklch(0_0_0)_14%,transparent),0_1px_2px_var(--shadow-color),0_6px_16px_-6px_var(--shadow-color)] group-hover:shadow-[0_0_0_1px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent),inset_0_-1px_0_color-mix(in_oklab,oklch(0_0_0)_14%,transparent),0_1px_2px_var(--shadow-color),0_10px_24px_-8px_var(--shadow-color)] group-active:shadow-[0_0_0_0px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent),inset_0_-1px_0_color-mix(in_oklab,oklch(0_0_0)_14%,transparent),0_1px_1px_var(--shadow-color)] group-disabled:shadow-[0_0_0_1px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent)]",
  secondary:
    "[--btn-bg:var(--tint)] group-hover:[--btn-bg:var(--tint-hover)] group-active:[--btn-bg:var(--tint)] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  // The border ring is an outer 1px shadow at rest that hands off to an
  // inset 1px shadow when pressed, so the ring moves inward with the
  // surface. Tertiary keeps that ring but fills with --tint so it reads on
  // busy surfaces; outline stays transparent.
  tertiary:
    "bg-[var(--tint)] shadow-[0_0_0_1px_var(--border),inset_0_0_0_0px_var(--border)] group-hover:bg-[var(--tint-hover)] group-active:bg-[var(--tint)] group-active:shadow-[0_0_0_0px_var(--border),inset_0_0_0_1px_var(--border)]",
  outline:
    "bg-transparent shadow-[0_0_0_1px_var(--border),inset_0_0_0_0px_var(--border)] group-hover:bg-hover group-active:bg-active group-active:shadow-[0_0_0_0px_var(--border),inset_0_0_0_1px_var(--border)]",
  // A link keeps its text decoration and never paints a surface or ring.
  link: "bg-transparent shadow-[0_0_0_1px_transparent] group-hover:bg-transparent group-active:bg-transparent",
  // Translucent fill + same-color spread never double up: outer shadows
  // render only outside the surface box.
  ghost:
    "bg-transparent shadow-[0_0_0_1px_transparent] group-hover:bg-hover group-hover:shadow-[0_0_0_1px_var(--hover)] group-active:bg-active group-active:shadow-[0_0_0_0px_var(--active)]",
  // shadcn's destructive, a red wash under red text, a step stronger:
  // 15% at rest and 25% on hover, 20/30 in dark mode. Pressing returns
  // to the rest wash, as secondary does.
  destructive:
    "[--btn-bg:light-dark(color-mix(in_oklab,var(--btn-red)_15%,transparent),color-mix(in_oklab,var(--btn-red)_20%,transparent))] group-hover:[--btn-bg:light-dark(color-mix(in_oklab,var(--btn-red)_25%,transparent),color-mix(in_oklab,var(--btn-red)_30%,transparent))] group-active:[--btn-bg:light-dark(color-mix(in_oklab,var(--btn-red)_15%,transparent),color-mix(in_oklab,var(--btn-red)_20%,transparent))] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
};

/* A loading button's fill: each variant above minus its group-hover: and
   group-active: overrides, so it holds the rest colors while the pointer is
   still over the button that was just clicked. */
const loadingBgVariants: Record<string, string> = Object.fromEntries(
  Object.entries(bgVariants).map(([variant, classes]) => [
    variant,
    classes
      .split(" ")
      .filter((c) => !c.startsWith("group-hover:") && !c.startsWith("group-active:"))
      .join(" "),
  ])
);

/* Forced-active (`active` prop): pressed colors at full size; the
   geometric press-collapse still reacts on top. */
const activeBgVariants: Record<string, string> = {
  primary:
    "[--btn-bg:color-mix(in_oklab,var(--foreground)_80%,var(--background))] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  brand:
    "[--btn-bg:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_85%,oklch(0_0_0))] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  "brand-soft":
    "[--btn-bg:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_12%,transparent)] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  "brand-gradient":
    "[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_70%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_88%,oklch(1_0_0))_55%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))_100%)] [--btn-ring:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))] bg-[image:var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent)] group-active:shadow-[0_0_0_0px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent)]",
  "brand-raised":
    "[--btn-bg:linear-gradient(180deg,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_80%,oklch(1_0_0))_0%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))_55%,color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_84%,oklch(0_0_0))_100%)] [--btn-ring:color-mix(in_oklab,var(--system-accent,var(--fluid-accent,#6B97FF))_92%,oklch(0_0_0))] bg-[image:var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent),inset_0_-1px_0_color-mix(in_oklab,oklch(0_0_0)_14%,transparent),0_1px_1px_var(--shadow-color)] group-active:shadow-[0_0_0_0px_var(--btn-ring),inset_0_1px_0_color-mix(in_oklab,oklch(1_0_0)_16%,transparent),inset_0_-1px_0_color-mix(in_oklab,oklch(0_0_0)_14%,transparent),0_1px_1px_var(--shadow-color)]",
  secondary:
    "[--btn-bg:var(--tint)] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
  tertiary:
    "bg-[var(--tint)] shadow-[0_0_0_1px_var(--border),inset_0_0_0_0px_var(--border)] group-active:shadow-[0_0_0_0px_var(--border),inset_0_0_0_1px_var(--border)]",
  outline:
    "bg-active shadow-[0_0_0_1px_var(--border),inset_0_0_0_0px_var(--border)] group-active:shadow-[0_0_0_0px_var(--border),inset_0_0_0_1px_var(--border)]",
  link: "bg-transparent shadow-[0_0_0_1px_transparent]",
  ghost:
    "bg-active shadow-[0_0_0_1px_var(--active)] group-active:shadow-[0_0_0_0px_var(--active)]",
  destructive:
    "[--btn-bg:light-dark(color-mix(in_oklab,var(--btn-red)_25%,transparent),color-mix(in_oklab,var(--btn-red)_30%,transparent))] bg-[var(--btn-bg)] shadow-[0_0_0_1px_var(--btn-bg)] group-active:shadow-[0_0_0_0px_var(--btn-bg)]",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      render,
      loading = false,
      leadingIcon: LeadingIcon,
      trailingIcon: TrailingIcon,
      active = false,
      disabled,
      children,
      style,
      ...rest
    },
    ref
  ) => {
    // nativeButton is accepted for Base UI parity and ignored (see its doc).
    const props = omit(rest, ["nativeButton"]);

    // asChild: the user's element becomes the root while the button's internal
    // structure (bg layer, content wrapper, spinner, icons) survives as its
    // children — the element's own children become the label. We clone the
    // element directly instead of routing through ButtonPrimitive's `render`:
    // Base UI would bolt button semantics (role="button", Space activation)
    // onto e.g. a link, where plain-link output is wanted.
    // `render` is the same thing written the Base UI way, and takes the same
    // path: its element is the root and the children, when given, are the
    // label (otherwise the element keeps its own).
    type SlotElement = ReactElement<{
      children?: ReactNode;
      className?: string;
      style?: React.CSSProperties;
      ref?: React.Ref<HTMLButtonElement>;
    }>;
    const asChildElement =
      render && isValidElement(render)
        ? children === undefined
          ? (render as SlotElement)
          : cloneElement(render as SlotElement, undefined, children)
        : asChild && isValidElement(children)
          ? (children as SlotElement)
          : null;
    const label = asChildElement ? asChildElement.props.children : children;
    // Resolve the size: explicit prop (legacy aliases mapped onto the
    // canonical ladder) > surrounding SizeProvider > default.
    const contextSize = useSizeVariant();
    const resolvedSize: ButtonSizeCanonical = size
      ? legacySizeAliases[size] ?? (size as ButtonSizeCanonical)
      : contextSize === "compact"
        ? "compact"
        : "default";
    const isIconOnly = resolvedSize === "icon" || resolvedSize === "icon-compact";
    const isCompact =
      resolvedSize === "compact" || resolvedSize === "icon-compact";
    const iconSize = isCompact ? 14 : 16;
    const shape = useShape();
    // The trigger of an open popup holds the pressed look: the pointer has
    // left it for the popup, so :hover and :active can't. A dialog is not
    // such a popup: it covers its trigger rather than hanging from it.
    const expanded = (props as { "aria-expanded"?: boolean | "true" | "false" })["aria-expanded"];
    const haspopup = (props as { "aria-haspopup"?: unknown })["aria-haspopup"];
    const held =
      active ||
      (!!haspopup && haspopup !== "dialog" && (expanded === true || expanded === "true"));
    const bgClass = held
      ? activeBgVariants[variant ?? "primary"]
      : loading
        ? loadingBgVariants[variant ?? "primary"]
        : bgVariants[variant ?? "primary"];

    const internals = (
      <>
        <span
          aria-hidden
          className={cn(
            "absolute inset-px rounded-[inherit] transition-[box-shadow,background-color] [transition-duration:180ms,80ms] [transition-timing-function:cubic-bezier(0.23,1,0.32,1),ease] group-active:[transition-duration:80ms,80ms]",
            bgClass
          )}
        />
        <span className="relative inline-flex items-center justify-center gap-[inherit]">
          {loading ? (
            <>
              <span className="flex items-center justify-center gap-[inherit] opacity-0">
                {LeadingIcon && !isIconOnly && (
                  <LeadingIcon size={iconSize} strokeWidth={2} />
                )}
                {label}
                {TrailingIcon && !isIconOnly && (
                  <TrailingIcon size={iconSize} strokeWidth={2} />
                )}
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <Spinner decorative size={iconSize} />
              </span>
            </>
          ) : isIconOnly ? (
            <span className="[&_svg]:stroke-[1.5] [&_svg]:transition-[stroke-width] [&_svg]:duration-80 group-hover:[&_svg]:stroke-[2]">
              {label}
            </span>
          ) : (
            <>
              {LeadingIcon && (
                <LeadingIcon
                  size={iconSize}
                  strokeWidth={2}
                  className="transition-[stroke-width] duration-80 group-hover:stroke-[2]"
                />
              )}
              {/* text-box only applies to block containers, so the trim lives
                  on the label span (a blockified flex item), not the flex root.
                  The button's height is fixed (h-*), so this doesn't change
                  layout — it just centers the cap-to-baseline box optically. */}
              <span className="[text-box:trim-both_cap_alphabetic]">{label}</span>
              {TrailingIcon && (
                <TrailingIcon
                  size={iconSize}
                  strokeWidth={2}
                  className="transition-[stroke-width] duration-80 group-hover:stroke-[2]"
                />
              )}
            </>
          )}
        </span>
      </>
    );

    const rootClassName = cn(
      buttonVariants({
        variant,
        size: resolvedSize,
        iconLeft: !isIconOnly && !!LeadingIcon,
        iconRight: !isIconOnly && !!TrailingIcon,
      }),
      shape.button,
      className
    );

    if (asChildElement) {
      const childProps = asChildElement.props;
      return cloneElement(
        asChildElement,
        {
          ...props,
          ref,
          className: cn(rootClassName, childProps.className),
          style: { ...style, ...childProps.style },
        },
        internals
      );
    }

    return (
      <ButtonPrimitive
        // Base UI's `ButtonPrimitive` forwards to an HTMLButtonElement;
        // keep the public ref type narrow so consumers see the right type.
        ref={ref as React.Ref<HTMLButtonElement>}
        className={rootClassName}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        style={style}
        {...props}
      >
        {internals}
      </ButtonPrimitive>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
export type { ButtonProps, ButtonSize };
