"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

import { cn } from "@/lib/utils";

const tech = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind",
  "MongoDB",
  "Postgres",
  "Prisma",
  "Spring Boot",
  "Figma",
];

/** Infinite, slightly tilted band of technologies. */
export function TechMarquee() {
  const items = [...tech, ...tech];

  // Pause the loop while the band is off screen (see .pv-paused in globals.css).
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "120px", initial: true });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "relative -mx-4 overflow-hidden border-y border-[rgba(244,194,211,0.12)] bg-[rgba(24,13,18,0.7)] py-5 [transform:rotate(-1.2deg)_scale(1.02)]",
        !inView && "pv-paused",
      )}
    >
      <div className="pv-marquee flex w-max gap-12 whitespace-nowrap">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display inline-flex items-center gap-12 text-[26px] font-extrabold text-[rgba(247,233,238,0.85)] sm:text-[30px]"
          >
            {item}
            <span className="text-[22px] text-pv-rose-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
