"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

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
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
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
