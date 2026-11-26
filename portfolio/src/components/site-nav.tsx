"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FocusEvent } from "react";

import { duration, ease } from "@/lib/motion";

import { useSectionNavigation, type SectionKey } from "./section-navigation";

const navItems = [
  { label: "Sobre mí", section: "sobreMi" },
  { label: "Skills", section: "skills" },
  { label: "Proyectos", section: "proyectos" },
  { label: "Contacto", section: "contacto" },
] as const satisfies ReadonlyArray<{ label: string; section: SectionKey }>;

export function SiteNav() {
  const { scrollToSection, activeSection } = useSectionNavigation();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Phone menu: Esc closes it (and returns focus to its button), and so does a
  // click or tap anywhere outside the header.
  useEffect(() => {
    if (!open) return;

    // Start on the first section so the keyboard can go straight to it.
    panelRef.current?.querySelector("button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  // Tabbing out of the open menu closes it. Only when focus really moved to
  // another element: Safari and iOS do not focus a button on click, so the
  // blur caused by tapping a menu item arrives with relatedTarget null and
  // must not close the menu before that tap lands.
  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (open && next instanceof Node && !event.currentTarget.contains(next)) {
      setOpen(false);
    }
  };

  const go = (section: SectionKey) => {
    setOpen(false);
    scrollToSection(section);
  };

  return (
    <header
      ref={headerRef}
      onBlur={handleBlur}
      className="sticky top-0 z-50 px-4 py-4 sm:px-6"
    >
      {/* Visible only while it has keyboard focus. */}
      <a
        href="#contenido"
        className="pv-btn pv-btn-primary fixed top-4 left-4 z-[60] min-h-11! -translate-y-[200%] px-5! text-sm! focus-visible:translate-y-0"
      >
        Saltar al contenido
      </a>

      <nav
        aria-label="Principal"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-4 rounded-full border border-[rgba(244,194,211,0.14)] bg-[rgba(24,13,18,0.62)] py-2 pr-2.5 pl-3.5 backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={() => go("top")}
          className="flex min-h-11 min-w-11 items-center justify-center gap-2.5 text-sm font-extrabold text-pv-rose-50"
        >
          <span className="inline-flex size-[34px] items-center justify-center rounded-full bg-[linear-gradient(140deg,var(--pv-rose-200),var(--pv-wine))] text-xs font-extrabold tracking-[0.04em] text-pv-ink">
            PV
          </span>
          <span className="hidden sm:inline">Portfolio</span>
        </button>

        <div className="hidden items-center gap-x-5 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.section;
            return (
              <button
                key={item.section}
                type="button"
                onClick={() => scrollToSection(item.section)}
                aria-current={isActive ? "location" : undefined}
                className="pv-nav-link"
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    transition={{ duration: duration.base, ease }}
                    className="pointer-events-none absolute inset-x-1 bottom-2 h-0.5 rounded-sm bg-[linear-gradient(90deg,var(--pv-rose-200),var(--pv-rose-400))]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => go("contacto")}
          className="pv-btn pv-btn-primary hidden min-h-11! px-5! text-sm! md:inline-flex"
        >
          Hablemos
        </button>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={open ? "menu-movil" : undefined}
          onClick={() => setOpen((current) => !current)}
          className="pv-btn pv-btn-ghost min-h-11! px-4! text-sm! md:hidden"
        >
          {open ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Menu className="size-4" aria-hidden="true" />
          )}
          Menú
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.nav
            ref={panelRef}
            id="menu-movil"
            aria-label="Secciones"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: duration.fast, ease }}
            className="absolute inset-x-4 top-full -mt-1 rounded-3xl border border-[rgba(244,194,211,0.14)] bg-[rgba(24,13,18,0.94)] p-3 backdrop-blur-xl sm:inset-x-6 md:hidden"
          >
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {navItems.map((item) => (
                <li key={item.section}>
                  <button
                    type="button"
                    onClick={() => go(item.section)}
                    aria-current={activeSection === item.section ? "location" : undefined}
                    className="flex min-h-12 w-full items-center rounded-2xl px-4 text-left text-base font-semibold text-pv-text-muted aria-[current=location]:bg-[rgba(244,194,211,0.1)] aria-[current=location]:text-pv-rose-50"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => go("contacto")}
              className="pv-btn pv-btn-primary mt-2 w-full"
            >
              Hablemos
            </button>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
