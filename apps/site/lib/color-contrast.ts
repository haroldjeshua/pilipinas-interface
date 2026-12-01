/** WCAG contrast helpers shared by the foundation labs and token pages. */
export function luminance(hex: string): number {
  const clean = hex.replace("#", "");
  const channel = (offset: number) => {
    const value = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

export function contrastRatio(a: string, b: string): number {
  const first = luminance(a);
  const second = luminance(b);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

export function contrastLabel(ratio: number): string {
  if (ratio >= 4.5) return "AA text";
  if (ratio >= 3) return "AA large only";
  return "decorative only";
}
