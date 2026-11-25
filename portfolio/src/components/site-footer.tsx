"use client";

import { useSectionNavigation } from "./section-navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { scrollToSection } = useSectionNavigation();

  return (
    <footer className="border-t border-[rgba(244,194,211,0.12)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="font-display m-0 text-[22px] font-extrabold">Pablo Vukovich</p>
        <p className="m-0 text-[13px] text-pv-text-subtle">&copy; {year} Portfolio</p>
        <button
          type="button"
          onClick={() => scrollToSection("top")}
          className="pv-nav-link"
        >
          Volver arriba ↑
        </button>
      </div>
    </footer>
  );
}
