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

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-t border-neutral-200 py-4 first:border-0 first:pt-0 dark:border-neutral-800">
      <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">{label}</p>
      {children}
    </div>
  );
}

const SIZES: AvatarSize[] = ["xs", "sm", "md", "default", "lg", "xl", "2xl"];

export function AvatarDemo() {
  return (
    <div className="not-typeset w-full">
      <Block label="Individual">
        <div className="flex items-center gap-3">
          <Avatar name="Juan dela Cruz"><AvatarFallback>JC</AvatarFallback></Avatar>
          <Avatar name="Maria Santos"><AvatarIcon /></Avatar>
          <Avatar name="Ana Reyes" shape="square"><AvatarFallback>AR</AvatarFallback></Avatar>
        </div>
      </Block>

      <Block label="Group">
        <AvatarGroup max={4}>
          <Avatar name="Juan"><AvatarFallback>JD</AvatarFallback></Avatar>
          <Avatar name="Maria"><AvatarFallback>MS</AvatarFallback></Avatar>
          <Avatar name="Ana"><AvatarFallback>AR</AvatarFallback></Avatar>
          <Avatar name="Pedro"><AvatarFallback>PL</AvatarFallback></Avatar>
          <Avatar name="Liza"><AvatarFallback>LT</AvatarFallback></Avatar>
        </AvatarGroup>
      </Block>

      <Block label="Sizes">
        <div className="flex flex-wrap items-end gap-3">
          {SIZES.map((size) => (
            <Avatar key={size} size={size} name={size} decorative>
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </Block>

      <Block label="Group sizes">
        <div className="flex flex-col gap-3">
          <AvatarGroup size="sm" max={4}>
            {["A", "B", "C", "D", "E"].map((n) => (
              <Avatar key={n} decorative><AvatarFallback>{n}</AvatarFallback></Avatar>
            ))}
          </AvatarGroup>
          <AvatarGroup size="default" max={4}>
            {["A", "B", "C", "D", "E"].map((n) => (
              <Avatar key={n} decorative><AvatarFallback>{n}</AvatarFallback></Avatar>
            ))}
          </AvatarGroup>
        </div>
      </Block>

      <Block label="Image with fallback">
        <div className="flex items-center gap-3">
          <Avatar name="Sample user">
            <AvatarImage src="https://i.pravatar.cc/96?img=12" alt="Sample user" />
            <AvatarFallback>SU</AvatarFallback>
          </Avatar>
          <Avatar name="Broken image">
            <AvatarImage src="/does-not-exist.png" alt="" />
            <AvatarFallback>BI</AvatarFallback>
          </Avatar>
        </div>
      </Block>
    </div>
  );
}
