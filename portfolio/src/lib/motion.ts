import type { Transition, Variants } from "motion/react";

/**
 * Motion tokens shared by every animated component.
 * Only animate transform and opacity; reduced motion is handled globally by
 * <MotionProvider /> (see components/motion-provider.tsx).
 */

/** The single easing curve of the site (smooth out). */
export const ease = [0.2, 0.8, 0.2, 1] as const;

/** Durations in seconds. */
export const duration = {
  fast: 0.2,
  base: 0.5,
  slow: 0.9,
} as const;

/** Distances in px. */
export const distance = {
  reveal: 24,
} as const;

/** Delay between siblings in a staggered group, in seconds. */
export const stagger = 0.08;

/** Scroll-into-view: fade in while lifting `distance.reveal` px. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: distance.reveal },
  show: { opacity: 1, y: 0 },
};

export const revealTransition: Transition = {
  duration: duration.base,
  ease,
};

/** Viewport options for scroll reveals: animate once, at 20% visibility. */
export const revealViewport = { once: true, amount: 0.2 } as const;

/**
 * Scroll behavior for programmatic scrolling (scrollIntoView, scrollTo).
 * Instant when the user asked for reduced motion, smooth otherwise.
 */
export function scrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}
