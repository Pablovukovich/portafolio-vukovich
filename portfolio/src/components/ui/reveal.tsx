"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import {
  revealTransition,
  revealVariants,
  revealViewport,
  stagger,
} from "@/lib/motion";

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={revealVariants}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      transition={{ ...revealTransition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reveals its `RevealItem` children one after another the first time the
 * group scrolls into view.
 */
export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      transition={{ staggerChildren: stagger }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** A child of `RevealGroup`: takes its turn in the staggered reveal. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={revealVariants}
      transition={revealTransition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Section heading: numbered eyebrow + display title. */
export function SectionHeading({
  index,
  label,
  children,
  aside,
}: {
  index: string;
  label: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Reveal className="mb-11 flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="pv-eyebrow mb-3.5">
          {index} — {label}
        </p>
        <h2 className="font-display m-0 text-[clamp(38px,5vw,64px)] leading-none font-extrabold tracking-[-0.02em] text-pv-rose-50">
          {children}
        </h2>
      </div>
      {aside}
    </Reveal>
  );
}
