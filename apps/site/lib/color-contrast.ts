// Shared colour parsing for docs specimens. Pure so server and client render the
// same ratios; supports the OKLCH values the studies use plus hex and rgb().

export type Rgb = [number, number, number];

const clamp = (value: number) => Math.min(255, Math.max(0, Math.round(value)));

/** Parse a CSS colour to sRGB. Values are authored literally in the study data,
 *  so var() is intentionally not resolved here. */
export function parseColor(css: string): Rgb {
  const value = css.trim().toLowerCase();
  const hex = /^#([0-9a-f]{6})([0-9a-f]{2})?$/.exec(value);
  if (hex) {
    return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)) as Rgb;
  }
  const nums = value.match(/-?\d*\.?\d+(?:e[+-]?\d+)?/g)?.map(Number) ?? [];
  if (value.startsWith("oklch") && nums.length >= 3) {
    const [l, c, hue] = nums;
    const rad = (hue * Math.PI) / 180;
    const a = c * Math.cos(rad);
    const b = c * Math.sin(rad);
    const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = l - 0.0894841775 * a - 1.291485548 * b;
    const L = l_ ** 3;
    const M = m_ ** 3;
    const S = s_ ** 3;
    const linear = [
      4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
      -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
      -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
    ];
    return linear.map((channel) => {
      const encoded = channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
      return clamp(encoded * 255);
    }) as Rgb;
  }
  if (nums.length >= 3) return [nums[0], nums[1], nums[2]] as Rgb;
  return [0, 0, 0];
}

function luminance([r, g, b]: Rgb): number {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG 2.2 contrast ratio between two CSS colours. */
export function contrastRatio(a: string, b: string): number {
  const la = luminance(parseColor(a));
  const lb = luminance(parseColor(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export const formatRatio = (value: number) => `${value.toFixed(2)}:1`;

/** Short WCAG label for a measured ratio: the grade it clears, or fail. */
export function contrastLabel(value: number): string {
  if (value >= 7) return "AAA";
  if (value >= 4.5) return "AA";
  if (value >= 3) return "AA large";
  return "fail";
}

/** White ink when it clears 3:1 on a fill; otherwise the study's own ink. */
export function inkOn(fill: string, ink: string): string {
  return contrastRatio(fill, "#FFFFFF") >= 3 ? "#FFFFFF" : ink;
}
