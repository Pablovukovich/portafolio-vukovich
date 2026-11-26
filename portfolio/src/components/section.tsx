"use client";

import type { ReactNode } from "react";

import {
  type SectionKey,
  useSectionNavigation,
} from "@/components/section-navigation";

/**
 * A section of the home page. It registers its DOM node with the section
 * navigation so `scrollToSection(section)` can scroll to it. This is the only
 * client code the home page itself needs, which lets `app/page.tsx` stay a
 * server component.
 */
export function Section({
  section,
  className,
  children,
}: {
  section: SectionKey;
  className?: string;
  children: ReactNode;
}) {
  const { setSectionNode } = useSectionNavigation();

  return (
    <section
      ref={(node) => setSectionNode(section, node)}
      className={`relative scroll-mt-24 px-4 sm:px-6 ${className ?? "pt-24 pb-14"}`}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

/** The home page's <main>: it is the "top" target of the section navigation. */
export function HomeMain({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { setSectionNode } = useSectionNavigation();

  return (
    <main
      id="contenido"
      tabIndex={-1}
      ref={(node) => setSectionNode("top", node)}
      className={`outline-none ${className ?? ""}`}
    >
      {children}
    </main>
  );
}
