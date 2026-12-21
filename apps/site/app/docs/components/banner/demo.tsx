"use client";

import { useState } from "react";
import {
  Banner,
  BannerTitle,
  BannerDescription,
  BannerActions,
  BannerAction,
} from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { SystemTheme } from "@/components/systems/system-theme";

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-xl">{children}</div>;
}

/** Opening canvas: the inline advisory, full width. */
export function BannerDemo() {
  return (
    <Frame>
      <Banner status="info" variant="inline">
        <BannerTitle>Service advisory</BannerTitle>
        <BannerDescription>
          Barangay caravan rolls through NCR weekends 12–26. Bring any government-issued ID.
        </BannerDescription>
        <BannerActions>
          <BannerAction variant="primary">Full schedule</BannerAction>
        </BannerActions>
      </Banner>
    </Frame>
  );
}

export function BannerStatusDefaultDemo() {
  return (
    <Frame>
      <Banner status="default">
        <BannerTitle>Maintenance complete</BannerTitle>
        <BannerDescription>The registry is back to normal. No action needed.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerStatusInfoDemo() {
  return (
    <Frame>
      <Banner status="info">
        <BannerTitle>New registry URL</BannerTitle>
        <BannerDescription>Update your registry entry once; existing installs keep working.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerStatusSuccessDemo() {
  return (
    <Frame>
      <Banner status="success">
        <BannerTitle>Application received</BannerTitle>
        <BannerDescription>Reference PH-2026-0842. Keep the number for status checks.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerStatusWarningDemo() {
  return (
    <Frame>
      <Banner status="warning">
        <BannerTitle>Payment window closes Friday</BannerTitle>
        <BannerDescription>Processing takes three business days after payment.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerStatusErrorDemo() {
  return (
    <Frame>
      <Banner status="error">
        <BannerTitle>Submission did not go through</BannerTitle>
        <BannerDescription>Nothing was charged. Retry, or check the reference number first.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerContrastLowDemo() {
  return (
    <Frame>
      <Banner status="warning" contrast="low">
        <BannerTitle>Low contrast</BannerTitle>
        <BannerDescription>Neutral fill; only the icon carries the status color.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerContrastHighDemo() {
  return (
    <Frame>
      <Banner status="warning" contrast="high">
        <BannerTitle>High contrast</BannerTitle>
        <BannerDescription>A light wash of the status color behind the text.</BannerDescription>
      </Banner>
    </Frame>
  );
}

/** The announcement bar: full-bleed, square, sitting above the main nav on a
 *  marketing or product page. Its own dismiss collapses the height. */
export function BannerAnnouncementDemo() {
  return (
    <Frame>
      <div className="overflow-hidden rounded-xl border border-border">
        <Banner
          status="info"
          contrast="high"
          variant="fixed"
          dismissible
          dismissLabel="Dismiss announcement"
        >
          <BannerTitle>Pilipinas Interface v0.1 is out</BannerTitle>
          <BannerDescription>New patterns and a Code Block page. Read the release notes.</BannerDescription>
          <BannerActions>
            <BannerAction variant="ghost" href="#release-notes">Release notes</BannerAction>
          </BannerActions>
        </Banner>
        {/* Nav mock: the bar is only proven by what sits under it. */}
        <div className="flex items-center justify-between border-b border-border bg-[var(--surface-1)] px-4 py-2.5">
          <span className="text-[13px] font-semibold text-foreground">Pilipinas Interface</span>
          <nav aria-label="Example navigation" className="flex gap-3 text-[12px] text-muted-foreground">
            <span>Docs</span>
            <span>Systems</span>
            <span>Patterns</span>
          </nav>
        </div>
        <div className="bg-[var(--surface-1)] px-4 py-8">
          <p className="m-0 max-w-sm text-[13px] leading-6 text-muted-foreground">
            The page content scrolls under a fixed bar; an inline advisory sits at the top of
            this column instead.
          </p>
        </div>
      </div>
    </Frame>
  );
}

export function BannerDismissibleDemo() {
  const [open, setOpen] = useState(true);
  return (
    <Frame>
      <Banner status="warning" contrast="high" dismissible open={open} onDismiss={() => setOpen(false)}>
        <BannerTitle>API key expires soon</BannerTitle>
        <BannerDescription>
          Rotate it before requests start failing. Dismissing collapses the height; the content
          below slides up.
        </BannerDescription>
      </Banner>
      {!open && (
        <div className="mt-2 flex justify-end">
          <Button size="compact" variant="ghost" onClick={() => setOpen(true)}>
            Show banner again
          </Button>
        </div>
      )}
    </Frame>
  );
}

export function BannerActionsDemo() {
  return (
    <Frame>
      <Banner status="info">
        <BannerTitle>Registry update available</BannerTitle>
        <BannerDescription>Three components changed. Review before updating.</BannerDescription>
        <BannerActions>
          <BannerAction variant="primary">Review changes</BannerAction>
          <BannerAction variant="secondary">Changelog</BannerAction>
          <BannerAction variant="ghost">Ignore</BannerAction>
        </BannerActions>
      </Banner>
    </Frame>
  );
}

export function BannerLinkActionDemo() {
  return (
    <Frame>
      <Banner status="success">
        <BannerTitle>Release notes published</BannerTitle>
        <BannerDescription>The action renders an anchor when href is set.</BannerDescription>
        <BannerActions>
          <BannerAction variant="primary" href="#release-notes">Read notes</BannerAction>
        </BannerActions>
      </Banner>
    </Frame>
  );
}

export function BannerDefaultSizeDemo() {
  return (
    <Frame>
      <Banner status="info" size="default">
        <BannerTitle>Default size</BannerTitle>
        <BannerDescription>16px inset, 20px glyph, subtitle type.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerCompactSizeDemo() {
  return (
    <Frame>
      <Banner status="info" size="compact">
        <BannerTitle>Compact size</BannerTitle>
        <BannerDescription>12px inset, 16px glyph, denser for toolbars and sidebars.</BannerDescription>
      </Banner>
    </Frame>
  );
}

export function BannerSystemDemo() {
  return (
    <Frame>
      <SystemTheme slug="op-ph">
        <Banner status="default">
          <BannerTitle>Summaries are labelled</BannerTitle>
          <BannerDescription>Type, number and signed date travel with each issuance.</BannerDescription>
        </Banner>
      </SystemTheme>
    </Frame>
  );
}
