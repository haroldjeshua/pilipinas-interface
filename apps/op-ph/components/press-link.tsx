"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/springs";

const MotionLink = motion.create(Link);

/**
 * A link with Apple-style press feedback: it answers the finger immediately
 * and settles back on the shared spring. Movement drops under reduced motion;
 * the link keeps its color and focus behaviour.
 */
export function PressLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <MotionLink
      href={href}
      className={className}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={spring.moderate}
    >
      {children}
    </MotionLink>
  );
}
