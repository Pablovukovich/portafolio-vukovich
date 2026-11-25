"use client";

import { useSectionNavigation, type SectionKey } from "./section-navigation";

const navItems = [
  { label: "Sobre mí", section: "sobreMi" },
  { label: "Skills", section: "skills" },
  { label: "Proyectos", section: "proyectos" },
  { label: "Contacto", section: "contacto" },
] as const satisfies ReadonlyArray<{ label: string; section: SectionKey }>;

export function SiteNav() {
  const { scrollToSection } = useSectionNavigation();

  return (
    <header className="sticky top-0 z-50 px-4 py-4 sm:px-6">
      <nav
        aria-label="Principal"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[28px] border border-[rgba(244,194,211,0.14)] bg-[rgba(24,13,18,0.62)] py-2 pr-2.5 pl-3.5 backdrop-blur-xl sm:rounded-full"
      >
        <button
          type="button"
          onClick={() => scrollToSection("top")}
          className="flex min-h-11 items-center gap-2.5 text-sm font-extrabold text-pv-rose-50"
        >
          <span className="inline-flex size-[34px] items-center justify-center rounded-full bg-[linear-gradient(140deg,var(--pv-rose-200),var(--pv-wine))] text-xs font-extrabold tracking-[0.04em] text-pv-ink">
            PV
          </span>
          <span className="hidden sm:inline">Portfolio</span>
        </button>

        <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-5">
          {navItems.map((item) => (
            <button
              key={item.section}
              type="button"
              onClick={() => scrollToSection(item.section)}
              className="pv-nav-link"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("contacto")}
          className="pv-btn pv-btn-primary hidden min-h-11! px-5! text-sm! md:inline-flex"
        >
          Hablemos
        </button>
      </nav>
    </header>
  );
}
