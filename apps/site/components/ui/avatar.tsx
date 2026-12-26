"use client";

import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactElement,
} from "react";
import { cn } from "@/lib/utils";
import { useIcons, type IconComponent } from "@/lib/icon-context";
import { useShape } from "@/lib/shape-context";

// ---------------------------------------------------------------------------
// Avatar — an identity mark with an image, initials or an icon fallback.
// The image is plain: it shows once it loads and falls back on error, so a
// broken URL never leaves an empty circle. Group handles overlap and overflow.
// ---------------------------------------------------------------------------

type AvatarSize = "xs" | "sm" | "md" | "default" | "lg" | "xl" | "2xl";
type AvatarShape = "circle" | "square";
type AvatarStatus = "online" | "away" | "busy" | "offline";

const STATUS_COLOR: Record<AvatarStatus, string> = {
  online: "color-mix(in oklab, var(--success) 70%, var(--foreground))",
  away: "color-mix(in oklab, var(--warning) 70%, var(--foreground))",
  busy: "color-mix(in oklab, var(--destructive) 70%, var(--foreground))",
  offline: "var(--muted-foreground)",
};

const STATUS_LABEL: Record<AvatarStatus, string> = {
  online: "Online",
  away: "Away",
  busy: "Busy",
  offline: "Offline",
};

const SIZE_PX: Record<AvatarSize, number> = {
  xs: 24,
  sm: 28,
  md: 32,
  default: 36,
  lg: 40,
  xl: 48,
  "2xl": 64,
};

const FONT_PX: Record<AvatarSize, number> = {
  xs: 9,
  sm: 10,
  md: 11,
  default: 12,
  lg: 13,
  xl: 15,
  "2xl": 20,
};

interface AvatarContextValue {
  size: AvatarSize;
  shape: AvatarShape;
  /** The accessible name, so a fallback with no children can derive initials. */
  name?: string;
}

/** Up to two initials from a name: first letters of the first and last words. */
function initialsFromName(name: string | undefined): string | undefined {
  const words = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  const first = words[0];
  if (!first) return undefined;
  if (words.length === 1) return first.charAt(0).toUpperCase();
  const last = words[words.length - 1] ?? first;
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

const AvatarContext = createContext<AvatarContextValue>({
  size: "default",
  shape: "circle",
});

interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: AvatarSize;
  shape?: AvatarShape;
  /** Accessible name. Use the person's name when the image is meaningful. */
  name?: string;
  /** Presence state. The label is added to the accessible name. */
  status?: AvatarStatus;
  /** Decorative avatar: hides it from assistive technology. */
  decorative?: boolean;
}

const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      size = "default",
      shape,
      name,
      status,
      decorative = false,
      className,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const shapeContext = useShape();
    const resolvedShape = shape ?? (shapeContext.variant === "sharp" ? "square" : "circle");
    const dimension = SIZE_PX[size];
    const indicatorSize = size === "xs" ? 8 : size === "sm" ? 9 : 10;
    const accessibleLabel = [name, status ? STATUS_LABEL[status] : undefined]
      .filter(Boolean)
      .join(", ");

    return (
      <AvatarContext.Provider value={{ size, shape: resolvedShape, name }}>
        <span
          ref={ref}
          data-slot="avatar"
          role={decorative ? undefined : "img"}
          aria-label={decorative ? undefined : accessibleLabel || undefined}
          aria-hidden={decorative || undefined}
          className={cn("relative inline-flex shrink-0 select-none align-middle", className)}
          style={{ width: dimension, height: dimension, ...style }}
          {...props}
        >
          <span
            data-slot="avatar-surface"
            className={cn(
              "relative flex size-full items-center justify-center overflow-hidden bg-[var(--selected)] text-[var(--muted-foreground)]",
              resolvedShape === "circle" ? "rounded-full" : shapeContext.item
            )}
          >
            {children}
          </span>
          {status ? (
            <span
              data-slot="avatar-indicator"
              data-status={status}
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 z-10 rounded-full ring-2 ring-[var(--surface-1)]"
              style={{
                width: indicatorSize,
                height: indicatorSize,
                backgroundColor: STATUS_COLOR[status],
              }}
            />
          ) : null}
        </span>
      </AvatarContext.Provider>
    );
  }
);
Avatar.displayName = "Avatar";

type AvatarImageProps = ImgHTMLAttributes<HTMLImageElement>;

const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(
  ({ className, alt = "", onLoad, onError, ...props }, ref) => {
    const imageRef = useRef<HTMLImageElement>(null);
    const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
    useImperativeHandle(ref, () => imageRef.current as HTMLImageElement, []);
    useEffect(() => {
      const image = imageRef.current;
      if (!image) return;
      if (!image.complete) {
        setStatus("loading");
        return;
      }
      setStatus(image.naturalWidth > 0 ? "loaded" : "error");
    }, [props.src, props.srcSet]);
    return (
      // oxlint-disable-next-line nextjs/no-img-element
      <img
        ref={imageRef}
        data-slot="avatar-image"
        alt={alt}
        onLoad={(event) => {
          setStatus("loaded");
          onLoad?.(event);
        }}
        onError={(event) => {
          setStatus("error");
          onError?.(event);
        }}
        className={cn(
          "absolute inset-0 z-10 size-full object-cover",
          status === "loaded" ? "opacity-100" : "opacity-0",
          className
        )}
        {...props}
      />
    );
  }
);
AvatarImage.displayName = "AvatarImage";

type AvatarFallbackVariant = "default" | "accent";

interface AvatarFallbackProps extends HTMLAttributes<HTMLSpanElement> {
  delayMs?: number;
  /** Neutral gray by default; accent tint follows a national or system scope. */
  variant?: AvatarFallbackVariant;
}

const AvatarFallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  ({ className, children, delayMs = 0, variant = "default", style, ...props }, ref) => {
    const { size, name } = useContext(AvatarContext);
    // With no children, initials derive from the avatar's name. With neither,
    // the fallback is fill only — the quiet placeholder while an image loads.
    const text = children ?? initialsFromName(name);
    const [visible, setVisible] = useState(delayMs <= 0);
    useEffect(() => {
      if (delayMs <= 0) return;
      const timer = setTimeout(() => setVisible(true), delayMs);
      return () => clearTimeout(timer);
    }, [delayMs]);
    return (
      <span
        ref={ref}
        data-slot="avatar-fallback"
        data-variant={variant}
        className={cn(
          "absolute inset-0 z-0 flex items-center justify-center font-medium leading-none",
          delayMs > 0 && "transition-opacity duration-200 ease-out motion-reduce:transition-none",
          delayMs > 0 && (visible ? "opacity-100" : "opacity-0"),
          className
        )}
        style={{
          fontSize: FONT_PX[size],
          backgroundColor:
            variant === "accent"
              ? "color-mix(in oklab, var(--system-accent, var(--fluid-accent, var(--selected))) 22%, var(--surface-1, var(--background)))"
              : "var(--selected)",
          color: "var(--foreground)",
          ...style,
        }}
        {...props}
      >
        {text}
      </span>
    );
  }
);
AvatarFallback.displayName = "AvatarFallback";

interface AvatarIconProps {
  icon?: IconComponent;
  className?: string;
}

function AvatarIcon({ icon: Icon, className }: AvatarIconProps) {
  const { size } = useContext(AvatarContext);
  const icons = useIcons();
  const Glyph = Icon ?? icons.user;
  return (
    <span
      data-slot="avatar-icon"
      className={cn("absolute inset-0 flex items-center justify-center", className)}
    >
      <Glyph size={Math.round(SIZE_PX[size] * 0.5)} strokeWidth={2} aria-hidden />
    </span>
  );
}
AvatarIcon.displayName = "AvatarIcon";

interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize;
  shape?: AvatarShape;
  /** Maximum avatars to show before a +N overflow chip. */
  max?: number;
}

const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ size = "default", shape, max, className, children, ...props }, ref) => {
    const globalShape = useShape();
    const items = Children.toArray(children).filter(isValidElement);
    const shown = max ? items.slice(0, max) : items;
    const extra = max ? Math.max(0, items.length - max) : 0;
    const resolvedShape =
      shape ?? (globalShape.variant === "sharp" ? "square" : "circle");

    return (
      <div
        ref={ref}
        data-slot="avatar-group"
        className={cn("flex items-center", className)}
        {...props}
      >
        {shown.map((child, index) => (
          <span
            key={index}
            className={cn(
              "relative -ml-2 first:ml-0",
              // The ring separates overlapping avatars on any surface, and its
              // radius follows the avatar shape so square groups stay square.
              resolvedShape === "circle" ? "rounded-full" : globalShape.item,
              "ring-2 ring-[var(--surface-1)] dark:ring-[var(--surface-1)]"
            )}
            style={{ zIndex: shown.length - index }}
          >
            {isValidElement(child)
              ? cloneElement(child as ReactElement<{ size?: AvatarSize; shape?: AvatarShape }>, {
                  size: (child.props as { size?: AvatarSize }).size ?? size,
                  shape: (child.props as { shape?: AvatarShape }).shape ?? resolvedShape,
                })
              : child}
          </span>
        ))}
        {extra > 0 ? (
          <span
            className={cn(
              "relative -ml-2 inline-flex items-center justify-center bg-[var(--surface-3)] font-medium text-[var(--muted-foreground)] ring-2 ring-[var(--surface-1)] dark:ring-[var(--surface-1)]",
              resolvedShape === "circle" ? "rounded-full" : globalShape.item
            )}
            style={{
              width: SIZE_PX[size],
              height: SIZE_PX[size],
              fontSize: FONT_PX[size],
              zIndex: 0,
            }}
            role="img"
            aria-label={`${extra} more`}
          >
            +{extra}
          </span>
        ) : null}
      </div>
    );
  }
);
AvatarGroup.displayName = "AvatarGroup";

export { Avatar, AvatarImage, AvatarFallback, AvatarIcon, AvatarGroup };
export type {
  AvatarProps,
  AvatarImageProps,
  AvatarFallbackProps,
  AvatarGroupProps,
  AvatarSize,
  AvatarShape,
  AvatarFallbackVariant,
  AvatarStatus,
};
