"use client";

import { ArrowUpRight, CodeXml, Link2 } from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";

import { useSectionNavigation } from "@/components/section-navigation";
import { duration, ease, revealVariants } from "@/lib/motion";
import { socialLinks } from "@/lib/social";
import { cn } from "@/lib/utils";

const riseTransition = { duration: duration.slow, ease };

// The name enters line by line: each line slides up from behind a mask
// (its wrapper has overflow-hidden), one after the other.
const titleVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const lineVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: riseTransition },
};
const titleLines = ["PABLO", "VUKOVICH"];

export default function Header() {
  const { scrollToSection } = useSectionNavigation();
  const reduceMotion = useReducedMotion();

  // The hero's CSS loops (ring, orbit, grid, glow) pause while the hero is off
  // screen. `initial: true` avoids starting paused on first render.
  const heroRef = useRef<HTMLElement>(null);
  const heroInView = useInView(heroRef, { margin: "120px", initial: true });

  // Parallax: while the hero scrolls away, the 3D stage drifts down a little,
  // so it seems to move slower than the page. Off with reduced motion.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  // Pointer position across the hero (-0.5..0.5) drives the 3D stage.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 20, mass: 0.8 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-20, 20]), spring);

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "relative px-4 pt-6 pb-20 sm:px-6 sm:pt-12",
        !heroInView && "pv-paused",
      )}
    >
      {/* 3D grid floor: the outer plane is tilted, the inner grid drifts one
          cell (72px) with a transform. It starts one cell higher so the
          plane stays covered while it moves. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] overflow-hidden [mask-image:linear-gradient(to_top,#000_10%,transparent_85%)] [perspective:600px]"
      >
        <div className="absolute -inset-x-1/2 -bottom-[40%] h-[160%] origin-bottom overflow-hidden [transform:rotateX(68deg)]">
          <div className="pv-floor absolute inset-x-0 -top-[72px] bottom-0" />
        </div>
      </div>

      <div className="relative mx-auto grid min-h-[620px] w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.11, delayChildren: 0.05 }}
        >
          <motion.p
            variants={revealVariants}
            transition={riseTransition}
            className="pv-eyebrow mb-5 inline-flex items-center gap-2.5"
          >
            <span className="h-px w-7 bg-pv-rose-200" />
            DEVELOPER · FULL STACK
          </motion.p>

          <motion.h1
            variants={titleVariants}
            className="font-display m-0 text-[clamp(48px,13vw,104px)] lg:text-[clamp(56px,6.6vw,112px)] leading-[0.88] font-black tracking-[-0.035em]"
          >
            {titleLines.map((line) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  variants={lineVariants}
                  className="pv-shimmer pv-shimmer-once block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={revealVariants}
            transition={riseTransition}
            className="mt-7 mb-0 max-w-[460px] text-[19px] leading-[1.55] font-medium text-pv-text-lead"
          >
            Full stack Developer. Productos con foco — construyendo el
            ecosistema <strong className="font-extrabold text-pv-rose-200">Knews</strong>.
          </motion.p>

          <motion.div
            variants={revealVariants}
            transition={riseTransition}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button
              type="button"
              className="pv-btn pv-btn-primary"
              onClick={() => scrollToSection("proyectos")}
            >
              Ver proyectos
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="pv-btn pv-btn-ghost"
              onClick={() => scrollToSection("contacto")}
            >
              Contacto
            </button>
          </motion.div>

          <motion.div
            variants={revealVariants}
            transition={riseTransition}
            className="mt-6 flex flex-wrap gap-2"
          >
            <a className="pv-chip" href={socialLinks.linkedin} target="_blank" rel="noreferrer">
              <Link2 className="size-3.5" aria-hidden="true" />
              LinkedIn
            </a>
            <a className="pv-chip" href={socialLinks.github} target="_blank" rel="noreferrer">
              <CodeXml className="size-3.5" aria-hidden="true" />
              GitHub
            </a>
          </motion.div>
        </motion.div>

        {/* 3D stage (shorter on phones so the next section comes up sooner) */}
        <motion.div
          style={{ y: reduceMotion ? 0 : stageY }}
          className="relative flex h-[280px] items-center justify-center [perspective:1100px] sm:h-[560px]"
        >
          <div
            aria-hidden="true"
            className="pv-glow absolute size-[240px] rounded-full bg-[radial-gradient(circle,rgba(228,127,163,0.38),rgba(140,52,78,0.18)_45%,transparent_70%)] blur-[20px] sm:size-[420px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.2 }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative size-[260px] [--orbit:120px] sm:size-[460px] sm:[--orbit:210px]"
          >
            <div aria-hidden="true" className="pv-ring-a absolute inset-2.5 rounded-full border-[1.5px] border-[rgba(244,194,211,0.38)] shadow-[0_0_30px_rgba(244,194,211,0.15)]" />
            <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-0">
              <span className="pv-orbit absolute -m-1.5 size-3 rounded-full bg-pv-rose-200 shadow-[0_0_18px_4px_rgba(244,194,211,0.65)]" />
            </div>
            <div className="pv-float absolute inset-[13%] [transform:translateZ(80px)]">
              <Image
                src="/logo-def-1.png"
                alt="Logo PV en 3D"
                fill
                preload
                sizes="(min-width: 640px) 340px, 193px"
                className="object-contain [filter:drop-shadow(0_30px_40px_rgba(0,0,0,0.55))_drop-shadow(0_0_30px_rgba(244,194,211,0.25))]"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-x-1/4 -bottom-2.5 h-[34px] rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,0.6),transparent)] [transform:translateZ(-40px)]" />
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        aria-label="Bajar a Sobre mí"
        onClick={() => scrollToSection("sobreMi")}
        className="absolute bottom-6 left-1/2 hidden h-[46px] w-7 -translate-x-1/2 justify-center rounded-2xl border-[1.5px] border-[rgba(244,194,211,0.4)] pt-2 after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] md:flex"
      >
        <span className="pv-scroll-dot h-2 w-1 rounded bg-pv-rose-200" />
      </button>
    </section>
  );
}
