"use client";

import { MotionConfig } from "motion/react";
import type { PropsWithChildren } from "react";

/**
 * Applies the user's reduced-motion preference to every Motion animation:
 * with `prefers-reduced-motion: reduce`, transform and layout animations are
 * skipped and only opacity changes animate.
 */
export function MotionProvider({ children }: PropsWithChildren) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
