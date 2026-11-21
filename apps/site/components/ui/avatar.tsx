"use client";

import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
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
  /** Decorative avatar: hides it from assistive technology. */
  decorative?: boolean;
}

const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      size = "default",
      shape,
      name,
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

    return (
      <AvatarContext.Provider value={{ size, shape: resolvedShape }}>
        <span
          ref={ref}
          data-slot="avatar"
          role={decorative ? undefined : "img"}
          aria-label={decorative ? undefined : name}
          aria-hidden={decorative || undefined}
          className={cn(
            "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden bg-[var(--selected)] align-middle text-[var(--muted-foreground)]",
            resolvedShape === "circle" ? "rounded-full" : shapeContext.item,
            className
          )}
          style={{ width: dimension, height: dimension, ...style }}
          {...props}
        >
          {children}
        </span>
      </AvatarContext.Provider>
    );
  }
);
Avatar.displayName = "Avatar";

type AvatarImageProps = ImgHTMLAttributes<HTMLImageElement>;

const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(
  ({ className, alt = "", onLoad, onError, ...props }, ref) => {
    const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={ref}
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
          "absolute inset-0 size-full object-cover",
          status === "loaded" ? "opacity-100" : "opacity-0",
          className
        )}
        {...props}
      />
    );
  }
);
AvatarImage.displayName = "AvatarImage";

interface AvatarFallbackProps extends HTMLAttributes<HTMLSpanElement> {
  delayMs?: number;
}

const AvatarFallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  ({ className, children, ...props }, ref) => {
    const { size } = useContext(AvatarContext);
    return (
      <span
        ref={ref}
        data-slot="avatar-fallback"
        className={cn(
          "absolute inset-0 flex items-center justify-center font-medium leading-none",
          className
        )}
        style={{ fontSize: FONT_PX[size] }}
        {...props}
      >
        {children}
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
      <Glyph size={Math.round(SIZE_PX[size] * 0.5)} strokeWidth={1.5} aria-hidden />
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
              // The ring separates overlapping avatars on any surface.
              "rounded-full ring-2 ring-[var(--surface-1)] dark:ring-[var(--surface-1)]"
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
              resolvedShape === "circle" ? "rounded-full" : "rounded-[3px]"
            )}
            style={{
              width: SIZE_PX[size],
              height: SIZE_PX[size],
              fontSize: FONT_PX[size],
              zIndex: 0,
            }}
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
};
