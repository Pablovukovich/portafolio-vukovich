"use client";

import { ArrowUp } from "lucide-react";

import { socialLinks } from "@/lib/social";

import { useSectionNavigation } from "./section-navigation";

const profiles = [
  { label: "LinkedIn", href: socialLinks.linkedin },
  { label: "GitHub", href: socialLinks.github },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { scrollToSection } = useSectionNavigation();

  return (
    <footer className="border-t border-[rgba(244,194,211,0.12)] px-4 py-14 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        {/* TODO(contenido): frase de cierre; repite la de "Sobre mí". */}
        <p className="font-display m-0 max-w-[720px] text-[clamp(28px,4vw,48px)] leading-[1.1] font-extrabold text-pv-rose-50">
          Desarrollo productos{" "}
          <span className="text-pv-rose-200 italic">con foco en detalle.</span>
        </p>

        <div className="flex flex-col gap-6 border-t border-[rgba(244,194,211,0.12)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 text-[13px] text-pv-text-subtle">
            <span className="font-display text-[18px] font-extrabold text-pv-rose-50">
              Pablo Vukovich
            </span>
            <span aria-hidden="true"> · </span>
            &copy; {year}
          </p>

          <nav aria-label="Perfiles" className="flex items-center gap-5">
            {profiles.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noreferrer noopener"
                className="pv-nav-link"
              >
                {profile.label}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="pv-arrow-link self-start sm:self-auto"
          >
            Volver arriba
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
