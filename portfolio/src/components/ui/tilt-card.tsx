"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { ComponentPropsWithoutRef, PointerEvent } from "react";

import { cn } from "@/lib/utils";

type TiltCardProps = ComponentPropsWithoutRef<"div"> & {
  /** Max rotation in degrees at the card's edges. */
  strength?: number;
  as?: "div" | "article";
};

/**
 * Card that tilts in 3D toward the pointer, with a spotlight that follows it.
 * Children like `.pv-zoom` images get a hover zoom from globals.css.
 */
export function TiltCard({
  strength = 7,
  as = "div",
  className,
  children,
  ...props
}: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [strength, -strength]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-strength, strength]), spring);
  const lift = useSpring(0, spring);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    if (reduceMotion || event.pointerType !== "mouse") return;
    px.set(x - 0.5);
    py.set(y - 0.5);
    lift.set(-8);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
    lift.set(0);
  };

  const Component = as === "article" ? motion.article : motion.div;

  return (
    <Component
      {...(props as object)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, y: lift, transformPerspective: 1200 }}
      className={cn("pv-card pv-tilt", className)}
    >
      {children}
      <span aria-hidden="true" className="pv-spot" />
    </Component>
  );
}
