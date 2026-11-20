import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Filipino Digital Context",
};

export default function Research01FilipinoDigitalContextPage() {
  return (
    <DocsArticle
      kicker="Research"
      title="Filipino Digital Context"
      lede="Device, connectivity and usage realities that every token decision is measured against. The median Filipino device is not the developer's laptop."
    >
      <h2>Device realities</h2>
      <ul>
        <li><strong>Android dominance, wide spread.</strong> Budget tier (40–50% of devices): 2–4 GB RAM, 720p displays, Android 11–13. Mid-range (30–35%): 4–8 GB RAM, 1080p. Premium exists but is not our baseline.</li>
        <li><strong>Screen sizes.</strong> 5.5"–6.4" is the modal range (~55%), followed by smaller budget phones (~20%) and phablets (~20%); tablets and desktops share the remainder (~5%).</li>
        <li><strong>Type scale implication.</strong> Legibility must hold at small sizes on low-resolution screens; spacing cannot assume infinite viewport width; motion must not tax entry-level GPUs (prefer transform/opacity over filters).</li>
      </ul>

      <h2>Connectivity realities</h2>
      <ul>
        <li>Metro Manila, Cebu and Davao have workable 4G/5G (10–50 Mbps); provincial and rural areas stretch from inconsistent LTE to 3G fallback (1–10 Mbps, frequent dropouts, &gt;100 ms latency).</li>
        <li>Peak-hour congestion cuts effective throughput nationwide. Data costs remain high relative to purchasing power.</li>
        <li><strong>Data cost implication.</strong> CSS custom properties carry no runtime cost; JS is the real cost. Registry items ship no runtime dependencies beyond the components themselves; icons are inline SVG, fonts fall back to system stacks.</li>
      </ul>

      <h2>Browser and OS</h2>
      <ul>
        <li>Chrome ≈85%, Samsung Internet ≈8%, everything else long tail.</li>
        <li>Android 11–12 remains common (~40%); 13–14 growing (~35%); 14+ rare (15–20%).</li>
        <li><strong>CSS/JS implication.</strong> Modern primitives (<code>@container</code>, <code>:has</code>, <code>dvh</code>/<code>svh</code>) are usable with graceful fallbacks; leading-edge selectors are not yet safe as primary mechanisms.</li>
      </ul>

      <h2>Cited by</h2>
      <ul>
        <li><Link href="/docs/foundations/typography">Typography</Link>; measure and line-height reflect these devices, not English-first defaults.</li>
        <li><Link href="/research/02-contrast">02; Color &amp; Contrast</Link>; readability outside is calibrated against 400-nit budget displays.</li>
        <li><Link href="/research/05-service-flows">05; Service Flow UX</Link>; save-and-resume expectations come from these connectivity constraints.</li>
      </ul>
      <p className="text-[12px] text-neutral-500">Source: initial-vision, content/research/01-filipino-digital-context.mdx (2026-06-16, status draft).</p>
    </DocsArticle>
  );
}
