"use client";

import type { ReactNode } from "react";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarIcon,
  AvatarGroup,
  type AvatarSize,
} from "@/components/ui/avatar";

function Caption({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
      {children}
    </p>
  );
}

const SIZES: AvatarSize[] = ["xs", "sm", "md", "default", "lg", "xl", "2xl"];

/** Opening canvas: the content types and how each one falls back. */
export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar name="Sample user">
        <AvatarImage src="https://i.pravatar.cc/96?img=12" alt="" />
        <AvatarFallback />
      </Avatar>
      <Avatar name="Maria Santos">
        <AvatarImage src="/does-not-exist.png" alt="" />
        <AvatarFallback />
      </Avatar>
      <Avatar name="Ana Reyes">
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
      <Avatar name="Pedro Lim">
        <AvatarIcon />
      </Avatar>
      <Avatar decorative>
        <AvatarFallback />
      </Avatar>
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

/** The person pattern: a small round mark, composed rather than a preset. */
export function AvatarPersonDemo() {
  return (
    <>
      <Avatar size="xs" name="Juan dela Cruz">
        <AvatarFallback />
      </Avatar>
      <Avatar size="sm" name="Maria Santos">
        <AvatarFallback />
      </Avatar>
      <Avatar size="sm" name="Ana Reyes">
        <AvatarIcon />
      </Avatar>
      <Avatar size="md" name="Pedro Lim">
        <AvatarFallback />
      </Avatar>
      <Avatar size="xs" decorative>
        <AvatarIcon />
      </Avatar>
    </>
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
