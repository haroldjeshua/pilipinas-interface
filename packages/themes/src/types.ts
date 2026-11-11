export type PhTheme = "light" | "dark" | "system";

export interface PrimitiveColors {
  "--ph-blue-50": string;
  "--ph-blue-100": string;
  "--ph-blue-200": string;
  "--ph-blue-300": string;
  "--ph-blue-400": string;
  "--ph-blue-500": string;
  "--ph-blue-600": string;
  "--ph-blue-700": string;
  "--ph-blue-800": string;
  "--ph-blue-900": string;
  "--ph-red-50": string;
  "--ph-red-100": string;
  "--ph-red-300": string;
  "--ph-red-500": string;
  "--ph-red-600": string;
  "--ph-red-700": string;
  "--ph-red-900": string;
  "--ph-gold-50": string;
  "--ph-gold-100": string;
  "--ph-gold-300": string;
  "--ph-gold-500": string;
  "--ph-gold-600": string;
  "--ph-gold-700": string;
  "--ph-green-50": string;
  "--ph-green-100": string;
  "--ph-green-300": string;
  "--ph-green-500": string;
  "--ph-green-700": string;
  "--ph-green-900": string;
  "--ph-neutral-0": string;
  "--ph-neutral-50": string;
  "--ph-neutral-100": string;
  "--ph-neutral-200": string;
  "--ph-neutral-300": string;
  "--ph-neutral-400": string;
  "--ph-neutral-500": string;
  "--ph-neutral-600": string;
  "--ph-neutral-700": string;
  "--ph-neutral-800": string;
  "--ph-neutral-900": string;
  "--ph-neutral-950": string;
  "--ph-yellow-500": string;
  "--ph-success": string;
  "--ph-warning": string;
  "--ph-error": string;
  "--ph-info": string;
}

export interface PrimitiveSpacing {
  "--ph-space-0": string;
  "--ph-space-1": string;
  "--ph-space-2": string;
  "--ph-space-3": string;
  "--ph-space-4": string;
  "--ph-space-5": string;
  "--ph-space-6": string;
  "--ph-space-8": string;
  "--ph-space-10": string;
  "--ph-space-12": string;
  "--ph-space-16": string;
  "--ph-space-20": string;
  "--ph-space-24": string;
}

export interface PrimitiveTypography {
  "--ph-font-family": string;
  "--ph-text-xs": string;
  "--ph-text-sm": string;
  "--ph-text-base": string;
  "--ph-text-lg": string;
  "--ph-text-xl": string;
  "--ph-text-2xl": string;
  "--ph-text-3xl": string;
  "--ph-text-4xl": string;
  "--ph-leading-tight": string;
  "--ph-leading-snug": string;
  "--ph-leading-normal": string;
  "--ph-leading-relaxed": string;
  "--ph-font-weight-regular": string;
  "--ph-font-weight-medium": string;
  "--ph-font-weight-semibold": string;
  "--ph-font-weight-bold": string;
  "--ph-tracking-tight": string;
  "--ph-tracking-caps": string;
}

export interface PrimitiveRadii {
  "--ph-radius-none": string;
  "--ph-radius-sm": string;
  "--ph-radius-md": string;
  "--ph-radius-lg": string;
  "--ph-radius-xl": string;
  "--ph-radius-full": string;
}

export interface PrimitiveMotion {
  "--ph-duration-instant": string;
  "--ph-duration-fast": string;
  "--ph-duration-base": string;
  "--ph-duration-slow": string;
  "--ph-duration-slower": string;
  "--ph-easing-default": string;
  "--ph-easing-enter": string;
  "--ph-easing-exit": string;
  "--ph-easing-out": string;
  "--ph-easing-in-out": string;
}

export interface PrimitiveElevation {
  "--ph-shadow-sm": string;
  "--ph-shadow-md": string;
  "--ph-shadow-lg": string;
}

export interface PrimitiveTokens
  extends
    PrimitiveColors,
    PrimitiveSpacing,
    PrimitiveTypography,
    PrimitiveRadii,
    PrimitiveMotion,
    PrimitiveElevation {}

export interface SemanticSurface {
  "--ph-surface-base": string;
  "--ph-surface-subtle": string;
  "--ph-surface-muted": string;
  "--ph-surface-overlay": string;
  "--ph-surface-page": string;
  "--ph-surface-card": string;
  "--ph-surface-modal": string;
  "--ph-surface-tooltip": string;
  "--ph-surface-elevated": string;
  "--ph-surface-page-alt": string;
}

export interface SemanticText {
  "--ph-text-primary": string;
  "--ph-text-secondary": string;
  "--ph-text-tertiary": string;
  "--ph-text-disabled": string;
  "--ph-text-inverse": string;
  "--ph-text-link": string;
}

export interface SemanticBorder {
  "--ph-border-subtle": string;
  "--ph-border-default": string;
  "--ph-border-strong": string;
  "--ph-border-hover": string;
  "--ph-border-focus": string;
  "--ph-border-disabled": string;
}

export interface SemanticBrand {
  "--ph-brand-default": string;
  "--ph-brand-hover": string;
  "--ph-brand-muted": string;
  "--ph-brand-text": string;
}

export interface SemanticStatus {
  "--ph-status-success": string;
  "--ph-status-success-muted": string;
  "--ph-status-success-text": string;
  "--ph-status-warning": string;
  "--ph-status-warning-muted": string;
  "--ph-status-warning-text": string;
  "--ph-status-error": string;
  "--ph-status-error-muted": string;
  "--ph-status-error-text": string;
  "--ph-status-info": string;
  "--ph-status-info-muted": string;
  "--ph-status-info-text": string;
  "--ph-status-info-bg": string;
  "--ph-status-success-bg": string;
  "--ph-status-warning-bg": string;
  "--ph-status-error-bg": string;
}

export interface SemanticAlert {
  "--ph-alert-advisory": string;
  "--ph-alert-advisory-text": string;
  "--ph-alert-watch": string;
  "--ph-alert-watch-text": string;
  "--ph-alert-warning": string;
  "--ph-alert-warning-text": string;
  "--ph-alert-danger": string;
  "--ph-alert-danger-text": string;
}

export interface SemanticTrust {
  "--ph-trust-official": string;
  "--ph-trust-official-bg": string;
  "--ph-trust-verified": string;
  "--ph-trust-verified-bg": string;
  "--ph-trust-pending": string;
  "--ph-trust-pending-bg": string;
  "--ph-trust-unverified": string;
  "--ph-trust-unverified-bg": string;
}

export interface SemanticFocus {
  "--ph-focus-ring": string;
  "--ph-focus-ring-width": string;
}

export interface SemanticUrgency {
  "--ph-urgent-critical": string;
  "--ph-urgent-critical-bg": string;
  "--ph-urgent-high": string;
  "--ph-urgent-high-bg": string;
  "--ph-urgent-medium": string;
  "--ph-urgent-medium-bg": string;
  "--ph-urgent-low": string;
  "--ph-urgent-low-bg": string;
}

export interface SemanticTokens
  extends
    SemanticSurface,
    SemanticText,
    SemanticBorder,
    SemanticBrand,
    SemanticStatus,
    SemanticAlert,
    SemanticTrust,
    SemanticFocus,
    SemanticUrgency {}

export type ThemeTokens = PrimitiveTokens & SemanticTokens;
