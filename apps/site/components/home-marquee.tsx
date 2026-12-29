"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useIcons } from "@/lib/icon-context";
import { useShape } from "@/lib/shape-context";
import { cn } from "@/lib/utils";

type Ratio = "landscape" | "portrait" | "wide" | "square";

/** Tiny dialog copy per scene: what the study demonstrates and where the
 *  real pattern lives, when one exists. All data stays DEMO-labelled. */
const SCENE_DETAILS: Record<string, { label: string; demonstrates: string; href?: string; hrefLabel?: string }> = {
  services: { label: "Services directory", demonstrates: "Search, plain service names, wayfinding. The front door to a public service.", href: "/patterns/ph-address-input", hrefLabel: "See the address pattern" },
  id: { label: "Digital ID", demonstrates: "Avatar-derived initials, name as printed, reference and pickup status for a digital ID." },
  advisory: { label: "Public advisory", demonstrates: "A persistent public advisory: severity in words, no auto-dismiss, a reachable dismiss." },
  ledger: { label: "Benefits ledger", demonstrates: "Rows with amounts, status in words, and a total a member can verify." },
  receipt: { label: "Official receipt", demonstrates: "Fees itemized, total clear, and a labelled sample-not-official footer.", href: "/patterns/official-receipt", hrefLabel: "See the receipt pattern" },
  address: { label: "Address cascade", demonstrates: "The PSGC cascade with consumer-supplied data, shown with a real CALABARZON address path.", href: "/patterns/ph-address-input", hrefLabel: "See the address pattern" },
  document: { label: "Document record", demonstrates: "Editorial anatomy: title, DEMO number, labelled summary, source link.", href: "/docs/components/document-meta", hrefLabel: "See Document Meta" },
  tracker: { label: "Application tracker", demonstrates: "A vertical timeline. Submitted, under review, decision pending, all readable at a glance.", href: "/docs/components/status-tracker", hrefLabel: "See Status Tracker" },
  flow: { label: "Scholarship application", demonstrates: "Five stages visible from the start, completed steps checked, room to resume.", href: "/implementation/scholarship-application", hrefLabel: "See the flow in use" },
  renewal: { label: "Vehicle renewal", demonstrates: "Plate, due date and fee with one urgent next step for vehicle renewal." },
  appointment: { label: "Passport appointment", demonstrates: "Date in display type, site and reference, and what to bring for a passport appointment." },
  typhoon: { label: "Typhoon signal", demonstrates: "Sample bulletin bars for gusts, rainfall and waves. Labelled not a PAGASA bulletin." },
  corner: { label: "Citizen's Corner", demonstrates: "A street-level report received, with a status pill and an update promise." },
  assistance: { label: "Cash assistance", demonstrates: "Payout amount, release week and place, and one schedule action for cash assistance." },
  sss: { label: "SSS contributions", demonstrates: "Contribution posted, loan balance with its due date, and the coverage answer in one sentence.", href: "/systems", hrefLabel: "See Systems" },
  voter: { label: "Voter registration", demonstrates: "Registration status, precinct and next election in plain words. No legal jargon." },
  enrollment: { label: "School enrollment", demonstrates: "School enrollment steps in order, requirements named before the form starts." },
};

const RATIO: Record<Ratio, string> = {
  landscape: "h-48 w-80",
  portrait: "h-72 w-56",
  wide: "h-40 w-120",
  square: "h-64 w-64",
};

/** Muted ink on any field: the tile ink at reduced strength, no new token. */
const muted: CSSProperties = { color: "color-mix(in oklab, currentColor 68%, transparent)" };
const faint: CSSProperties = { color: "color-mix(in oklab, currentColor 55%, transparent)" };
const hairline = "1px solid color-mix(in oklab, currentColor 18%, transparent)";

/**
 * One first-screen study as a full-bleed field: the tile is the scene, not a
 * card inside a stage. Each ground is a flat national or sector color from
 * the foundations (ph ramps, system skins, semantic tokens); content sits
 * directly on it with one focal vignette and room to breathe.
 */
function Tile({
  label,
  ratio,
  ground,
  ink,
  children,
  onSelect,
  clone = false,
}: {
  label: string;
  ratio: Ratio;
  ground: string;
  ink: string;
  children: ReactNode;
  /** When set, the tile is a real button that opens the scene dialog.
   *  Receives the tile's rect so the dialog media can FLIP-morph from where the
   *  tile sits. */
  onSelect?: (rect: DOMRect) => void;
  /** Clone in the marquee loop: clickable but out of tab order and hidden from
   *  assistive tech so the duplicated set doesn't double tab stops/labels. */
  clone?: boolean;
}) {
  const tileClass = cn(
    "flex shrink-0 flex-col rounded-2xl p-5 text-left",
    RATIO[ratio],
    onSelect &&
      "cursor-pointer outline-none transition-transform duration-150 ease-out focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 active:scale-[0.96] motion-reduce:transition-none",
  );
  const tileStyle = { background: ground, color: ink };
  return (
    <div aria-hidden={onSelect && !clone ? undefined : true} className="flex w-fit shrink-0 flex-col gap-2">
      {onSelect ? (
        <button
          type="button"
          tabIndex={clone ? -1 : undefined}
          onClick={(event) => onSelect(event.currentTarget.getBoundingClientRect())}
          aria-label={clone ? undefined : `${label}, view details`}
          className={tileClass}
          style={tileStyle}
        >
          {children}
        </button>
      ) : (
        <div className={tileClass} style={tileStyle}>
          {children}
        </div>
      )}
      <p className="text-center font-mono text-micro text-muted-foreground">{label}</p>
    </div>
  );
}

/**
 * FLIP morph for the dialog media: measures its resting box, sets the
 * transform that maps it onto the tapped tile's rect, then springs home.
 * One shared element identity (the scene itself) reads as one object
 * growing. Reduced motion skips the travel and just fades.
 */
function MorphMedia({
  sourceRect,
  sharp = false,
  children,
}: {
  sourceRect: DOMRect | null;
  sharp?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce || !sourceRect) {
      controls.set({ opacity: 0 });
      controls.start({
        opacity: 1,
        transition: { duration: 0.18, ease: "easeOut" },
      });
      return;
    }
    const final = el.getBoundingClientRect();
    const dx = sourceRect.x + sourceRect.width / 2 - (final.x + final.width / 2);
    const dy = sourceRect.y + sourceRect.height / 2 - (final.y + final.height / 2);
    controls.set({
      x: dx,
      y: dy,
      scaleX: sourceRect.width / final.width,
      scaleY: sourceRect.height / final.height,
      opacity: 0.85,
    });
    controls.start({
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      transition: { type: "spring", duration: 0.45, bounce: 0 },
    });
  }, [controls, reduce, sourceRect]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      className={cn(
        "mx-auto w-fit overflow-hidden ring-1 ring-black/10 dark:ring-white/10 [&>div>div>p:last-child]:hidden",
        sharp ? "rounded-[1px]" : "rounded-2xl",
      )}
    >
      {children}
    </motion.div>
  );
}

/** Translucent pill that follows the tile ink on any ground. */
function Tag({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-4"
      style={{
        border: "1px solid color-mix(in oklab, currentColor 32%, transparent)",
        background: "color-mix(in oklab, currentColor 12%, transparent)",
      }}
    >
      {children}
    </span>
  );
}

/** Faux call-to-action: a styled span, never a focusable control (the strip is aria-hidden). */
function FauxAction({
  children,
  style,
  className,
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-md px-2 py-1.5 text-center text-micro font-semibold",
        className
      )}
      style={style}
    >
      {children}
    </span>
  );
}

function Row({ children, last }: { children: ReactNode; last?: boolean }) {
  return (
    <div
      className="flex items-center justify-between gap-2 py-1.5"
      style={last ? undefined : { borderBottom: hairline }}
    >
      {children}
    </div>
  );
}

/**
 * Home marquee: first-screen studies for Philippine public-service contexts.
 * Every datum is a demo placeholder. Tiles in the first set are buttons that
 * open a small dialog (scene, what it demonstrates, link to the real pattern
 * when one exists); the duplicated loop set is inert. The real h1 and links
 * below the strip still carry the page's primary meaning.
 */
export function HomeMarquee() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const openScene = (id: string, rect: DOMRect) => {
    setSourceRect(rect);
    setOpenId(id);
  };
  const reduceMotion = useReducedMotion();
  const isSharpShape = useShape().variant === "sharp";
  const icons = useIcons();
  const SearchIcon = icons.search;
  const ChevronIcon = icons["chevron-right"];
  const ExternalIcon = icons.external;
  const CheckIcon = icons.check;

  const paper = "var(--ph-paper)";
  const scenes: { id: string; render: (clone: boolean) => ReactNode }[] = [
    {
      id: "services",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('services', rect)} label="Services directory" ratio="landscape" ground="var(--ph-cobalt-600)" ink={paper}>
          <div className="flex items-center justify-between">
            <span className="font-display text-[20px] font-medium leading-none">Mga Serbisyo</span>
            <Tag>Concept</Tag>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-full bg-[var(--ph-paper)] px-3 py-2">
            <span style={{ color: "var(--ph-cobalt-600)" }} className="inline-flex">
              <SearchIcon size={13} strokeWidth={2} aria-hidden />
            </span>
            <span className="text-micro" style={{ color: "color-mix(in oklab, var(--ph-cobalt-700) 65%, transparent)" }}>
              Find a service
            </span>
          </div>
          <div className="mt-auto">
            <Row>
              <span className="text-micro font-medium">National ID</span>
              <ChevronIcon size={12} strokeWidth={2} aria-hidden />
            </Row>
            <Row>
              <span className="text-micro">Passport appointment</span>
              <ChevronIcon size={12} strokeWidth={2} aria-hidden />
            </Row>
            <Row last>
              <span className="text-micro">Barangay clearance</span>
              <ChevronIcon size={12} strokeWidth={2} aria-hidden />
            </Row>
          </div>
        </Tile>
      ),
    },
    {
      id: "id",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('id', rect)} label="Digital ID" ratio="portrait" ground="#1B3A5F" ink={paper}>
          <div className="flex items-center gap-3">
            <Avatar size="lg" name="Juan dela Cruz">
              <AvatarFallback />
            </Avatar>
            <span className="font-mono text-micro uppercase tracking-[0.14em]" style={muted}>
              Digital ID
            </span>
          </div>
          <div className="mt-5">
            <p className="font-mono text-micro uppercase tracking-[0.14em]" style={faint}>
              Name as printed
            </p>
            <p className="mt-1 font-display text-[19px] font-medium leading-tight tracking-[0.02em]">
              JUAN DELA CRUZ
            </p>
          </div>
          <div
            className="mt-auto rounded-lg p-3"
            style={{
              background: "color-mix(in oklab, currentColor 8%, transparent)",
              border: "1px solid color-mix(in oklab, currentColor 20%, transparent)",
            }}
          >
            <p className="font-mono text-micro uppercase tracking-[0.12em]" style={faint}>
              Reference
            </p>
            <p className="mt-1 font-mono text-caption font-medium tabular-nums">DEMO-REF-0001</p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full" style={{ background: "color-mix(in oklab, currentColor 22%, transparent)" }}>
              <div className="h-full w-3/4 rounded-full" style={{ background: "#C6A13B" }} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-micro font-medium">Pickup ready</span>
              <span className="text-micro" style={muted}>
                Capture complete
              </span>
            </div>
          </div>
          <p className="mt-2 text-micro" style={muted}>
            Bring one valid ID and this reference.
          </p>
        </Tile>
      ),
    },
    {
      id: "advisory",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('advisory', rect)} label="Public advisory" ratio="wide" ground="var(--warning)" ink="#141310">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#141310] px-2 py-0.5 text-[10px] font-semibold leading-4 text-[var(--warning)]">
              Advisory
            </span>
            <Tag>Demo notice</Tag>
          </div>
          <p className="mt-auto max-w-[26ch] font-display text-[22px] font-medium leading-[1.12]">
            Heavy rain expected this afternoon
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-micro" style={muted}>
              Stays visible until dismissed. No automatic timer.
            </span>
            <span className="shrink-0 rounded-md bg-[#141310] px-2.5 py-1 text-micro font-semibold text-[var(--ph-paper)]">
              Got it
            </span>
          </div>
        </Tile>
      ),
    },
    {
      id: "ledger",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('ledger', rect)} label="Benefits ledger" ratio="landscape" ground="#0E5A72" ink={paper}>
          <div className="flex items-baseline justify-between">
            <span className="font-display text-[17px] font-medium leading-none">Benefits ledger</span>
            <span className="font-mono text-micro" style={muted}>3 sample rows</span>
          </div>
          <div className="mt-3">
            {[
              { label: "Consultation", amount: "₱1,200.00", status: "Paid", dot: "#34D399" },
              { label: "Laboratory", amount: "₱850.00", status: "Review", dot: "#FBBF24" },
              { label: "Medicine", amount: "₱640.00", status: "Paid", dot: "#34D399" },
            ].map((row, index, rows) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-2 py-1.5"
                style={index < rows.length - 1 ? { borderBottom: hairline } : undefined}
              >
                <span className="text-micro font-medium">{row.label}</span>
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-micro tabular-nums" style={muted}>
                    {row.amount}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-micro font-medium">
                    <span className="size-1.5 rounded-full" style={{ background: row.dot }} aria-hidden />
                    {row.status}
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between pt-1.5" style={{ borderTop: hairline }}>
            <span className="text-micro" style={muted}>Total this year</span>
            <span className="font-mono text-caption font-semibold tabular-nums">₱2,690.00</span>
          </div>
        </Tile>
      ),
    },
    {
      id: "receipt",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('receipt', rect)} label="Official receipt" ratio="portrait" ground="var(--card)" ink="var(--foreground)">
          <div className="flex items-center justify-between">
            <span className="font-mono text-micro uppercase tracking-[0.12em]" style={faint}>
              Receipt
            </span>
            <Tag>Sample</Tag>
          </div>
          <div className="mt-auto">
            <p className="font-display text-[20px] font-medium leading-tight">Payment received</p>
            <div className="mt-3">
              {[
                { label: "Application fee", amount: "₱100.00" },
                { label: "Processing", amount: "₱50.00" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between py-1.5"
                  style={{ borderBottom: "1px dashed color-mix(in oklab, currentColor 28%, transparent)" }}
                >
                  <span className="text-micro" style={muted}>{row.label}</span>
                  <span className="font-mono text-micro tabular-nums">{row.amount}</span>
                </div>
              ))}
              <div className="flex items-baseline justify-between pt-2">
                <span className="text-micro font-medium">Total paid</span>
                <span className="font-mono text-caption font-semibold tabular-nums">₱150.00</span>
              </div>
            </div>
            <p className="mt-3 font-mono text-micro tabular-nums" style={muted}>
              DEMO-2026-0847
            </p>
            <p className="mt-1 text-micro" style={muted}>
              Sample receipt. Not an official document.
            </p>
          </div>
        </Tile>
      ),
    },
    {
      id: "address",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('address', rect)} label="Address cascade" ratio="square" ground="var(--ph-sun)" ink="var(--ph-ink)">
          <div className="flex items-center justify-between">
            <span className="font-display text-[18px] font-medium leading-none">Address</span>
            <Tag>PSGC</Tag>
          </div>
          <div className="mt-4">
            {[
              { label: "Rehiyon", value: "Region IV-A (CALABARZON)", done: true },
              { label: "Lalawigan", value: "Batangas", done: true },
              { label: "Lungsod / Bayan", value: "Batangas City", done: true },
              { label: "Barangay", value: "Poblacion 5", done: true },
            ].map((row, index, rows) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-2 py-1.5"
                style={index < rows.length - 1 ? { borderBottom: "1px solid color-mix(in oklab, currentColor 16%, transparent)" } : undefined}
              >
                <span className="text-micro" style={muted}>{row.label}</span>
                <span className="flex items-center gap-1.5">
                  {row.done && (
                    <span className="flex size-3.5 items-center justify-center rounded-full" style={{ background: "var(--ph-ink)", color: "var(--ph-sun)" }} aria-hidden>
                      <CheckIcon size={9} strokeWidth={3} aria-hidden />
                    </span>
                  )}
                  <span className="truncate font-mono text-micro font-medium">{row.value}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-auto flex items-center gap-1 text-micro" style={muted}>
            <CheckIcon size={12} strokeWidth={2} aria-hidden />
            PSA data supplied by the consumer
          </p>
        </Tile>
      ),
    },
    {
      id: "document",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('document', rect)} label="Document record" ratio="portrait" ground="#8C2F2F" ink={paper}>
          <p className="font-mono text-micro uppercase tracking-[0.14em]" style={muted}>
            Memorandum Circular
          </p>
          <p className="mt-2 font-display text-[19px] font-medium leading-[1.18]">
            Directing agencies on common-use procurement.
          </p>
          <p className="mt-1 font-mono text-micro tabular-nums" style={muted}>
            No. DEMO-141, s. 2026
          </p>
          <div
            className="mt-auto rounded-lg p-2.5"
            style={{
              background: "color-mix(in oklab, currentColor 10%, transparent)",
              border: "1px solid color-mix(in oklab, currentColor 22%, transparent)",
            }}
          >
            <p className="font-mono text-micro uppercase tracking-[0.12em]" style={muted}>
              Summary. Not official text
            </p>
            <p className="mt-1 text-micro leading-4" style={{ color: "color-mix(in oklab, currentColor 85%, transparent)" }}>
              What was issued, and where the original paper lives.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1 text-micro font-medium">
            <ExternalIcon size={12} strokeWidth={2} aria-hidden />
            View source
          </div>
        </Tile>
      ),
    },
    {
      id: "tracker",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('tracker', rect)} label="Application tracker" ratio="square" ground="#155E75" ink={paper}>
          <div className="flex items-center justify-between">
            <span className="font-display text-[17px] font-medium leading-none">Barangay clearance</span>
            <Tag>Tracker</Tag>
          </div>
          <div className="relative mt-5 flex flex-col gap-4 pl-6">
            <span
              aria-hidden
              className="absolute bottom-2 left-[7px] top-2 w-px"
              style={{ background: "color-mix(in oklab, currentColor 22%, transparent)" }}
            />
            <div className="relative">
              <span
                className="absolute -left-6 top-0 flex size-[15px] items-center justify-center rounded-full"
                style={{ background: "var(--success)", color: "#141310" }}
                aria-hidden
              >
                <CheckIcon size={9} strokeWidth={3} />
              </span>
              <p className="text-micro font-semibold leading-4">Submitted</p>
              <p className="font-mono text-micro" style={muted}>Nov 18 · DEMO-0042</p>
            </div>
            <div className="relative">
              <span
                className="absolute -left-6 top-0 size-[15px] rounded-full"
                style={{ background: "var(--ph-sun)" }}
                aria-hidden
              />
              <p className="text-micro font-semibold leading-4">Under review</p>
              <p className="text-micro" style={muted}>
                We will update this page when the decision is ready.
              </p>
            </div>
            <div className="relative">
              <span
                className="absolute -left-6 top-0 size-[15px] rounded-full"
                style={{ border: "1px solid color-mix(in oklab, currentColor 40%, transparent)" }}
                aria-hidden
              />
              <p className="text-micro font-medium leading-4" style={muted}>Decision</p>
              <p className="text-micro" style={faint}>Not yet decided</p>
            </div>
          </div>
          <p className="mt-auto text-micro" style={muted}>
            Updates appear here. No need to visit the hall to ask.
          </p>
        </Tile>
      ),
    },
    {
      id: "flow",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('flow', rect)} label="Scholarship application" ratio="wide" ground="var(--foreground)" ink="var(--background)">
          <div className="flex items-center justify-between">
            <span className="font-display text-[17px] font-medium leading-none">Scholarship application</span>
            <Tag>Demo flow</Tag>
          </div>
          <div className="mt-auto grid grid-cols-5 gap-1.5">
            {["Eligibility", "Information", "Documents", "Review", "Confirmation"].map((step, index) => {
              const done = index < 2;
              const current = index === 2;
              return (
                <div key={step} className="flex flex-col items-center gap-1.5">
                  <span
                    className="flex size-7 items-center justify-center rounded-full font-mono text-micro font-semibold"
                    style={
                      done
                        ? { background: "var(--success)", color: "#141310" }
                        : current
                          ? { background: "var(--ph-sun)", color: "var(--ph-ink)" }
                          : { background: "color-mix(in oklab, currentColor 16%, transparent)", color: "color-mix(in oklab, currentColor 65%, transparent)" }
                    }
                  >
                    {done ? <CheckIcon size={12} strokeWidth={2.5} aria-hidden /> : index + 1}
                  </span>
                  <span
                    className="text-center text-micro leading-3"
                    style={done || current ? undefined : muted}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-micro" style={muted}>
            Step 3 of 5 · Documents opens after Information. All steps stay visible.
          </p>
        </Tile>
      ),
    },
    {
      id: "renewal",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('renewal', rect)} label="Vehicle renewal" ratio="landscape" ground="#F2B705" ink="#141310">
          <div className="flex items-center justify-between">
            <span className="font-mono text-micro uppercase tracking-[0.12em]" style={muted}>
              Vehicle registration
            </span>
            <Tag>Due soon</Tag>
          </div>
          <p className="mt-auto font-mono text-[26px] font-medium leading-none tracking-[0.06em]">
            NBA 2041
          </p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-micro" style={muted}>Due Jul 31, 2026</span>
            <span className="font-mono text-caption font-semibold tabular-nums">₱390.00</span>
          </div>
          <FauxAction className="mt-3 bg-[#141310] text-[var(--ph-paper)]">
            Renew online
          </FauxAction>
          <p className="mt-1 text-center text-micro" style={muted}>
            Surcharge applies after the deadline.
          </p>
        </Tile>
      ),
    },
    {
      id: "appointment",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('appointment', rect)} label="Passport appointment" ratio="portrait" ground="var(--card)" ink="var(--foreground)">
          <div className="flex items-center justify-between">
            <span className="font-mono text-micro uppercase tracking-[0.12em]" style={faint}>
              Passport appointment
            </span>
            <Tag>Confirmed</Tag>
          </div>
          <div className="mt-auto">
            <p className="font-display text-[24px] font-medium leading-tight">Dec 3 · 9:40 AM</p>
            <p className="mt-1 font-mono text-micro tabular-nums" style={muted}>
              ASEANA site · DEMO-2603-114
            </p>
            <p className="mt-2 text-micro leading-4" style={muted}>
              Bring this confirmation and one valid ID.
            </p>
            <FauxAction className="mt-3 border" style={{ borderColor: "color-mix(in oklab, currentColor 28%, transparent)" }}>
              Add to calendar
            </FauxAction>
          </div>
        </Tile>
      ),
    },
    {
      id: "typhoon",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('typhoon', rect)} label="Typhoon signal" ratio="landscape" ground="var(--ph-cobalt-700)" ink={paper}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-micro uppercase tracking-[0.12em]" style={muted}>
              Tropical cyclone, demo
            </span>
            <Tag>Signal No. 2</Tag>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-2.5">
            {[
              { label: "Gusts", value: "118 km/h", width: "82%", fill: "var(--ph-sun)" },
              { label: "Rainfall", value: "30 mm", width: "58%", fill: "color-mix(in oklab, currentColor 75%, transparent)" },
              { label: "Waves", value: "3.0 m", width: "40%", fill: "color-mix(in oklab, currentColor 55%, transparent)" },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3">
                <span className="w-14 shrink-0 text-micro" style={muted}>{row.label}</span>
                <span
                  className="h-1.5 flex-1 overflow-hidden rounded-full"
                  style={{ background: "color-mix(in oklab, currentColor 18%, transparent)" }}
                >
                  <span className="block h-full rounded-full" style={{ width: row.width, background: row.fill }} />
                </span>
                <span className="w-16 shrink-0 text-right font-mono text-micro tabular-nums">{row.value}</span>
              </div>
            ))}
          </div>
          <p className="mt-auto text-micro" style={muted}>
            Sample data. Not a PAGASA bulletin.
          </p>
        </Tile>
      ),
    },
    {
      id: "corner",
      render: (clone: boolean) => (
        <Tile
          clone={clone}
          onSelect={(rect) => openScene('corner', rect)}
          label="Citizen's Corner"
          ratio="wide"
          ground="color-mix(in oklab, var(--success) 42%, oklch(0 0 0))"
          ink={paper}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[17px] font-medium leading-none">Citizen&apos;s Corner</span>
            <Tag>Received · DEMO-0042</Tag>
          </div>
          <p className="mt-auto max-w-[30ch] font-display text-[20px] font-medium leading-[1.15]">
            Streetlight out on our street
          </p>
          <div className="mt-2 flex items-baseline justify-between gap-3">
            <span className="text-micro" style={muted}>
              Report received by the barangay desk. Updates will be posted here.
            </span>
            <span className="shrink-0 text-right text-micro" style={faint}>
              Potholes · flooding · waste
            </span>
          </div>
        </Tile>
      ),
    },
    {
      id: "assistance",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('assistance', rect)} label="Cash assistance" ratio="square" ground="var(--ph-crimson-600)" ink={paper}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-micro uppercase tracking-[0.12em]" style={muted}>
              4Ps · Health grant
            </span>
            <Tag>On schedule</Tag>
          </div>
          <div className="mt-auto">
            <p className="font-mono text-[24px] font-medium leading-none tabular-nums">₱750.00</p>
            <p className="mt-2 text-micro leading-4" style={{ color: "color-mix(in oklab, currentColor 82%, transparent)" }}>
              Release week: Dec 8
              <br />
              Barangay Rizal hall · Quezon City
            </p>
          </div>
          <FauxAction className="mt-3" style={{ background: "var(--ph-paper)", color: "var(--ph-crimson-600)" }}>
            See full schedule
          </FauxAction>
        </Tile>
      ),
    },
    {
      id: "sss",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('sss', rect)} label="SSS contributions" ratio="landscape" ground="#1D4E9E" ink={paper}>
          <div className="flex items-center justify-between">
            <span className="font-display text-[20px] font-medium leading-none">SSS</span>
            <Tag>DEMO · 12-3456789-0</Tag>
          </div>
          <div className="mt-auto">
            <p className="font-display text-[19px] font-medium leading-[1.2]">
              124 contributions posted
            </p>
            <div className="mt-2 flex items-baseline justify-between gap-3">
              <span className="text-micro" style={muted}>Nov 2026 · ₱1,050.00 posted</span>
              <span className="shrink-0 text-right text-micro" style={faint}>
                Loan due Dec 20
              </span>
            </div>
          </div>
          <FauxAction className="mt-3" style={{ background: "var(--ph-paper)", color: "#1D4E9E" }}>
            View contributions
          </FauxAction>
        </Tile>
      ),
    },
    {
      id: "voter",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('voter', rect)} label="Voter registration" ratio="portrait" ground="var(--ph-crimson-700)" ink={paper}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-micro uppercase tracking-[0.12em]" style={muted}>
              COMELEC · Sample
            </span>
            <Tag>Registered</Tag>
          </div>
          <div className="mt-auto">
            <p className="font-display text-[22px] font-medium leading-[1.15]">
              Precinct 0421A
            </p>
            <p className="mt-2 text-micro leading-4" style={{ color: "color-mix(in oklab, currentColor 82%, transparent)" }}>
              Barangay Rizal, Quezon City
              <br />
              Next election · May 2028 (sample)
            </p>
          </div>
          <FauxAction className="mt-3" style={{ background: "var(--ph-paper)", color: "var(--ph-crimson-700)" }}>
            Check registration
          </FauxAction>
        </Tile>
      ),
    },
    {
      id: "enrollment",
      render: (clone: boolean) => (
        <Tile clone={clone} onSelect={(rect) => openScene('enrollment', rect)} label="School enrollment" ratio="wide" ground="var(--ph-sun)" ink="var(--ph-ink)">
          <div className="flex items-center justify-between">
            <span className="font-display text-[17px] font-medium leading-none">Enrollment</span>
            <Tag>Public school · Sample</Tag>
          </div>
          <div className="mt-auto space-y-1.5">
            <p className="flex items-center gap-2 text-micro font-medium">
              <CheckIcon size={12} strokeWidth={2.5} aria-hidden /> PSA birth certificate
            </p>
            <p className="flex items-center gap-2 text-micro font-medium">
              <CheckIcon size={12} strokeWidth={2.5} aria-hidden /> Report card (Form 138)
            </p>
            <p className="text-micro" style={faint}>
              2 of 3 ready. Certificate of good moral to follow
            </p>
          </div>
        </Tile>
      ),
    },
  ];

  const openSceneData = openId ? scenes.find((scene) => scene.id === openId) : undefined;
  const openDetail = openId ? SCENE_DETAILS[openId] : undefined;

  return (
    <div className="pointer-events-auto relative w-full overflow-hidden py-6">
      {/* 200s keeps the travel speed near 52px/s after growing to seventeen scenes. */}
      {/* Seamless loop: every item carries its own right padding instead of a
          track gap + end padding, so the duplicated set starts at exactly
          50% of the track width and translateX(-50%) lands copy over original.
          Only the first set is interactive; the clone is inert and hidden
          from assistive tech so tab order never doubles. */}
      {/* Pause lives only in CSS (.marquee:hover). Never tie play state to
          dialog or focus state in JS: focus returning to a tile after the
          dialog closes would strand the track paused until the next click. */}
      <div
        className="marquee flex w-max items-center"
        style={{ animation: "marquee 200s linear infinite" }}
      >
        {[...scenes, ...scenes].map((scene, index) => {
          const clone = index >= scenes.length;
          return (
            <div key={`${scene.id}-${index}`} className="pr-5" aria-hidden={clone ? true : undefined}>
              {scene.render(clone)}
            </div>
          );
        })}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--surface-1)] to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--surface-1)] to-transparent" />

      <Dialog open={Boolean(openSceneData)} onOpenChange={(next) => !next && setOpenId(null)}>
        <DialogContent
          size="lg"
          backdrop="blur"
          className={cn("p-2 pt-12", isSharpShape ? "rounded-[1px]" : "rounded-3xl")}
        >
          {openSceneData && openDetail ? (
            <div>
              <MorphMedia sourceRect={sourceRect} sharp={isSharpShape}>
                <div inert aria-hidden="true">
                  {openSceneData.render(false)}
                </div>
              </MorphMedia>
              <div className="flex flex-col gap-2.5 px-3 pb-3 pt-4">
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0, delay: 0.08 }}
                >
                  <DialogTitle>{openDetail.label}</DialogTitle>
                </motion.div>
                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0, delay: 0.16 }}
                  className="m-0 text-[13px] leading-5 text-neutral-600 dark:text-neutral-300"
                >
                  {openDetail.demonstrates}
                </motion.p>
                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0, delay: 0.24 }}
                  className="m-0 text-[12px] leading-5 text-neutral-400 dark:text-neutral-500"
                >
                  A concept study with sample data. Not an official government interface.
                </motion.p>
                {openDetail.href ? (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", duration: 0.35, bounce: 0, delay: 0.32 }}
                    className="pt-1"
                  >
                    <Button
                      className="self-start"
                      trailingIcon={ExternalIcon}
                      render={<Link href={openDetail.href} onClick={() => setOpenId(null)} />}
                    >
                      {openDetail.hrefLabel ?? "Open"}
                    </Button>
                  </motion.div>
                ) : null}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
