"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarIcon,
  AvatarGroup,
  type AvatarSize,
  type AvatarStatus,
} from "@/components/ui/avatar";
import { SystemTheme } from "@/components/systems/system-theme";

function Caption({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
      {children}
    </p>
  );
}

const SIZES: AvatarSize[] = ["xs", "sm", "md", "default", "lg", "xl", "2xl"];
const NATIONAL_ACCENTS = [
  { value: "cobalt", initials: "BI" },
  { value: "crimson", initials: "MR" },
  { value: "kahel", initials: "DP" },
  { value: "sun", initials: "LO" },
] as const;

const PRESENCE_STATES: {
  status: AvatarStatus;
  name: string;
  initials: string;
  label: string;
  accent?: string;
}[] = [
  { status: "online", name: "Maria Reyes", initials: "MR", label: "Online", accent: "cobalt" },
  { status: "away", name: "Hannah Ibarra", initials: "HI", label: "Away", accent: "sun" },
  { status: "busy", name: "Gino Rivera", initials: "GR", label: "Busy", accent: "crimson" },
  { status: "offline", name: "Team account", initials: "TA", label: "Offline" },
];

/** Opening canvas: image, initials and icon fallbacks. */
export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar name="Sample profile">
        <AvatarImage src="/images/avatar-demo-filipina.jpg" alt="" />
        <AvatarFallback />
      </Avatar>
      <Avatar name="Maria Santos">
        <AvatarFallback />
      </Avatar>
      <Avatar name="Ana Reyes">
        <AvatarFallback variant="accent" />
      </Avatar>
      <Avatar name="Harv Cooperative" shape="square">
        <AvatarIcon />
      </Avatar>
    </div>
  );
}

export function AvatarFallbacksDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <Avatar name="Ana">
          <AvatarFallback />
        </Avatar>
        <Caption>Single initial</Caption>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar name="Liza Ocampo">
          <AvatarFallback />
        </Avatar>
        <Caption>Two initials</Caption>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar name="Juan dela Cruz">
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <Caption>Explicit initials</Caption>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar name="No profile image">
          <AvatarIcon />
        </Avatar>
        <Caption>Icon fallback</Caption>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar name="Sample profile">
          <AvatarImage src="/images/avatar-demo-filipina.jpg" alt="" />
          <AvatarFallback />
        </Avatar>
        <Caption>With image</Caption>
      </div>
    </div>
  );
}

export function AvatarPresenceDemo() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {PRESENCE_STATES.map(({ status, name, initials, label, accent }) => (
        <div key={status} className="flex items-center gap-2">
          <span data-accent={accent} className="inline-flex">
            <Avatar name={name} status={status}>
              <AvatarFallback variant={accent ? "accent" : "default"}>{initials}</AvatarFallback>
            </Avatar>
          </span>
          <span className="text-caption text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}

export function AvatarShapesDemo() {
  return (
    <div className="flex flex-wrap gap-x-10 gap-y-4">
      <div className="flex flex-col gap-2">
        <Caption>Circle · individual</Caption>
        <div className="flex items-center gap-3">
          <Avatar name="Juan dela Cruz">
            <AvatarFallback />
          </Avatar>
          <Avatar name="Maria Santos">
            <AvatarFallback />
          </Avatar>
          <Avatar name="Ana Reyes">
            <AvatarIcon />
          </Avatar>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Caption>Square · organization</Caption>
        <div className="flex items-center gap-3">
          <Avatar name="Harv Cooperative" shape="square">
            <AvatarFallback />
          </Avatar>
          <Avatar name="North Clinic" shape="square">
            <AvatarFallback />
          </Avatar>
          <Avatar name="Barangay Rizal" shape="square">
            <AvatarFallback />
          </Avatar>
        </div>
      </div>
    </div>
  );
}

export function AvatarSizesDemo() {
  return (
    <>
      {SIZES.map((size) => (
        <Avatar key={size} size={size} name={`Size ${size}`} decorative>
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
      ))}
    </>
  );
}

/** Accent fallbacks inherit national, cultural-study or sector scopes. */
export function AvatarAccentThemesDemo() {
  // Reference-only value from foundations/expressions/gallery.tsx, not a shipped theme token.
  const narraStudy = {
    "--system-accent": "oklch(0.45 0.10 70)",
  } as CSSProperties;

  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Caption>National · accent scopes</Caption>
        <div className="flex flex-wrap items-center gap-2">
          {NATIONAL_ACCENTS.map(({ value, initials }) => (
            <span key={value} data-accent={value} className="inline-flex">
              <Avatar name={`National accent ${value}`}>
                <AvatarFallback variant="accent">{initials}</AvatarFallback>
              </Avatar>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Caption>Cultural study · Narra reference</Caption>
        <div style={narraStudy}>
          <AvatarGroup max={4}>
            <Avatar name="Narra archive"><AvatarFallback variant="accent">NA</AvatarFallback></Avatar>
            <Avatar name="Narra cooperative"><AvatarFallback variant="accent">NC</AvatarFallback></Avatar>
            <Avatar name="Narra service team"><AvatarFallback variant="accent">ST</AvatarFallback></Avatar>
            <Avatar name="Narra records"><AvatarFallback variant="accent">NR</AvatarFallback></Avatar>
            <Avatar name="Narra community"><AvatarFallback variant="accent">NC</AvatarFallback></Avatar>
          </AvatarGroup>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Caption>Sector · OP PH</Caption>
        <SystemTheme slug="op-ph">
          <AvatarGroup max={4}>
            <Avatar name="Office of the President"><AvatarFallback variant="accent">OP</AvatarFallback></Avatar>
            <Avatar name="Official Gazette"><AvatarFallback variant="accent">OG</AvatarFallback></Avatar>
            <Avatar name="Public records"><AvatarFallback variant="accent">PR</AvatarFallback></Avatar>
            <Avatar name="Archives"><AvatarFallback variant="accent">AR</AvatarFallback></Avatar>
            <Avatar name="More records"><AvatarFallback variant="accent">MR</AvatarFallback></Avatar>
          </AvatarGroup>
        </SystemTheme>
      </div>

      <div className="flex flex-col gap-2">
        <Caption>Sector · Pilipinas Gov</Caption>
        <SystemTheme slug="pilipinas-gov">
          <AvatarGroup max={4}>
            <Avatar name="Citizen services"><AvatarFallback variant="accent">CS</AvatarFallback></Avatar>
            <Avatar name="Public office"><AvatarFallback variant="accent">PO</AvatarFallback></Avatar>
            <Avatar name="Service team"><AvatarFallback variant="accent">ST</AvatarFallback></Avatar>
            <Avatar name="Records team"><AvatarFallback variant="accent">RT</AvatarFallback></Avatar>
            <Avatar name="More services"><AvatarFallback variant="accent">MS</AvatarFallback></Avatar>
          </AvatarGroup>
        </SystemTheme>
      </div>
    </div>
  );
}

export function AvatarGroupDemo() {
  return (
    <div className="flex flex-col gap-4">
      <AvatarGroup max={4}>
        <Avatar name="Juan dela Cruz"><AvatarFallback /></Avatar>
        <Avatar name="Maria Santos"><AvatarFallback /></Avatar>
        <Avatar name="Ana Reyes"><AvatarFallback /></Avatar>
        <Avatar name="Pedro Lim"><AvatarFallback /></Avatar>
        <Avatar name="Liza Torres"><AvatarFallback /></Avatar>
      </AvatarGroup>
      <AvatarGroup shape="square" max={4}>
        <Avatar name="Harv Cooperative"><AvatarFallback /></Avatar>
        <Avatar name="North Clinic"><AvatarFallback /></Avatar>
        <Avatar name="Barangay Rizal"><AvatarFallback /></Avatar>
        <Avatar name="East Market Coop"><AvatarFallback /></Avatar>
        <Avatar name="South School" decorative><AvatarFallback /></Avatar>
      </AvatarGroup>
    </div>
  );
}
