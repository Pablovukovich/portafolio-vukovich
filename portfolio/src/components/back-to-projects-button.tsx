"use client";

import { ArrowLeft } from "lucide-react";

import { useSectionNavigation } from "./section-navigation";

export function BackToProjectsButton() {
  const { scrollToSection } = useSectionNavigation();

  return (
    <button
      type="button"
      onClick={() => scrollToSection("proyectos")}
      className="pv-arrow-link mb-10"
    >
      <ArrowLeft className="size-3.5" aria-hidden="true" />
      Volver a proyectos
    </button>
  );
}
