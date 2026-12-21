"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/springs";
import {
  Alert,
  AlertIcon,
  AlertContent,
  AlertTitle,
  AlertDescription,
  AlertClose,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { SystemTheme } from "@/components/systems/system-theme";
import { ShapeProvider } from "@/lib/shape-context";

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-md">{children}</div>;
}

/** Opening canvas: the default callout, icon + title + description. */
export function AlertDemo() {
  return (
    <Frame>
      <Alert variant="default">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Schedules are posted at the barangay hall</AlertTitle>
          <AlertDescription>Most provinces finish the caravan round in two weekends.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertWarningDemo() {
  return (
    <Frame>
      <Alert variant="warning">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Payment window closes Friday</AlertTitle>
          <AlertDescription>Settle before the 21st to guarantee release.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertSuccessDemo() {
  return (
    <Frame>
      <Alert variant="success">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Application received</AlertTitle>
          <AlertDescription>Reference PH-2026-0842. Keep the number for status checks.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertDestructiveDemo() {
  return (
    <Frame>
      <Alert variant="destructive">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Data did not load</AlertTitle>
          <AlertDescription>We could not load responses for this run. Retry shortly.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertNoIconDemo() {
  return (
    <Frame>
      <Alert variant="default">
        <AlertContent>
          <AlertTitle>No icon, same contract</AlertTitle>
          <AlertDescription>The icon is optional; tone still reads from the words and tint.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertBareDemo() {
  return (
    <Frame>
      <Alert variant="default">
        <AlertIcon />
        Schedules may change with the weather — check the barangay page before travelling.
      </Alert>
    </Frame>
  );
}

export function AlertActionDemo() {
  return (
    <Frame>
      <Alert variant="warning">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Refresh budget almost used</AlertTitle>
          <AlertDescription>You are near this month&apos;s limit for this category.</AlertDescription>
          <div className="mt-2 flex gap-2">
            <Button size="compact" variant="secondary">Refresh now</Button>
            <Button size="compact" variant="ghost">View usage</Button>
          </div>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertDefaultSizeDemo() {
  return (
    <Frame>
      <Alert variant="success" size="default">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Default size</AlertTitle>
          <AlertDescription>Body title, caption description at the 36px rhythm: 16px glyph.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertCompactSizeDemo() {
  return (
    <Frame>
      <Alert variant="success" size="compact">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Compact size</AlertTitle>
          <AlertDescription>One step down everywhere — type, leading and the 14px glyph.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

function ShapeRow({ shape, label }: { shape: "sharp" | "rounded" | "pill"; label: string }) {
  return (
    <Frame>
      <ShapeProvider defaultShape={shape}>
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>{label} corners</AlertTitle>
            <AlertDescription>The container role follows the shape context, like every shell.</AlertDescription>
          </AlertContent>
        </Alert>
      </ShapeProvider>
    </Frame>
  );
}

export function AlertSharpShapeDemo() {
  return <ShapeRow shape="sharp" label="Sharp" />;
}

export function AlertRoundedShapeDemo() {
  return <ShapeRow shape="rounded" label="Rounded" />;
}

export function AlertPillShapeDemo() {
  return <ShapeRow shape="pill" label="Pill" />;
}

export function AlertAccentDemo() {
  return (
    <Frame>
      <Alert variant="accent">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>New CLI version available</AlertTitle>
          <AlertDescription>Brand accent from the surrounding scope — no status token involved.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}

export function AlertAccentCobaltDemo() {
  return (
    <Frame>
      <div data-accent="cobalt">
        <Alert variant="accent">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>National accent · Cobalt</AlertTitle>
            <AlertDescription>The data-accent scope recolours the fluid accent pair underneath.</AlertDescription>
          </AlertContent>
        </Alert>
      </div>
    </Frame>
  );
}

export function AlertAccentCrimsonDemo() {
  return (
    <Frame>
      <div data-accent="crimson">
        <Alert variant="accent">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>National accent · Crimson</AlertTitle>
            <AlertDescription>Selection, focus and brand actions follow the same scope.</AlertDescription>
          </AlertContent>
        </Alert>
      </div>
    </Frame>
  );
}

export function AlertAccentSectorDemo() {
  return (
    <Frame>
      <SystemTheme slug="op-ph">
        <Alert variant="accent">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Sector accent · OP PH</AlertTitle>
            <AlertDescription>The system scope declares its own accent pair — oxide here.</AlertDescription>
          </AlertContent>
        </Alert>
      </SystemTheme>
    </Frame>
  );
}

export function AlertRightActionDemo() {
  return (
    <Frame>
      <Alert variant="default">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Offline editing is available</AlertTitle>
          <AlertDescription>Turn it on to keep writing when your connection drops.</AlertDescription>
        </AlertContent>
        <div className="flex shrink-0 items-center">
          <Button size="compact" variant="secondary">Enable</Button>
        </div>
      </Alert>
    </Frame>
  );
}

export function AlertDismissibleDemo() {
  const [visible, setVisible] = useState(true);
  // Height is a positional value: a reduced-motion reader keeps the fade and
  // loses the collapse (motion foundation).
  const reduceMotion = useReducedMotion() ?? false;

  // A real spring on the height, not a tween: spreading only the exit
  // duration would drop `type: "spring"` and Motion would fall back to a
  // short easeOut tween, which reads as a snap rather than a collapse.
  // The exit keeps the same spring shape on its shorter tier.
  const enter = reduceMotion ? { duration: 0 } : spring.moderate;
  const exit = reduceMotion
    ? { duration: 0 }
    : { ...spring.moderate, duration: spring.moderate.exit.duration };

  return (
    <Frame>
      {/* A fixed stage height, so dismissing never shifts the canvas: the
          alert collapses inside the stage while the stage itself holds. */}
      <div className="flex h-28 items-center justify-center">
        {/* mode="wait": the restore control shows only after the collapse
            finishes, so the two never overlap mid-flight. */}
        <AnimatePresence initial={false} mode="wait">
          {visible ? (
            <motion.div
              key="alert"
              className="w-full overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0, transition: { ...exit, opacity: { duration: 0.04 } } }}
              transition={{ ...enter, opacity: { duration: 0.06 } }}
            >
              <Alert variant="warning">
                <AlertIcon />
                <AlertContent>
                  <AlertTitle>API key expires soon</AlertTitle>
                  <AlertDescription>Rotate it before requests start failing.</AlertDescription>
                </AlertContent>
                <AlertClose onClick={() => setVisible(false)} />
              </Alert>
            </motion.div>
          ) : (
            <motion.div
              key="restore"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.12 }}
            >
              <Button size="compact" variant="ghost" onClick={() => setVisible(true)}>
                Show alert
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

export function AlertLoadingDemo() {
  return (
    <Frame>
      <Alert variant="default" loading>
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Importing 12 pages…</AlertTitle>
          <AlertDescription>New pages appear in the sidebar as they finish.</AlertDescription>
        </AlertContent>
      </Alert>
    </Frame>
  );
}
