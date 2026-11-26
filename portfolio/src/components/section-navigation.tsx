"use client";

import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import { scrollBehavior } from "@/lib/motion";

export type SectionKey = "top" | "sobreMi" | "skills" | "proyectos" | "contacto";

type SectionNavigationContextValue = {
  setSectionNode: (section: SectionKey, node: HTMLElement | null) => void;
  scrollToSection: (section: SectionKey) => void;
  /**
   * The home section that is being read right now (null in the hero, or on
   * pages that have no sections, like a case study).
   */
  activeSection: SectionKey | null;
};

const SectionNavigationContext =
  createContext<SectionNavigationContextValue | null>(null);

export function SectionNavigationProvider({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();
  const topRef = useRef<HTMLElement | null>(null);
  const sobreMiRef = useRef<HTMLElement | null>(null);
  const skillsRef = useRef<HTMLElement | null>(null);
  const proyectosRef = useRef<HTMLElement | null>(null);
  const contactoRef = useRef<HTMLElement | null>(null);
  const [pendingSection, setPendingSection] = useState<SectionKey | null>(null);

  const getSectionNode = useCallback((section: SectionKey) => {
    switch (section) {
      case "top":
        return topRef.current;
      case "sobreMi":
        return sobreMiRef.current;
      case "skills":
        return skillsRef.current;
      case "proyectos":
        return proyectosRef.current;
      case "contacto":
        return contactoRef.current;
    }
  }, []);

  const scrollToSection = useCallback(
    (section: SectionKey) => {
      const target = getSectionNode(section);

      if (target) {
        target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
        return;
      }

      setPendingSection(section);

      if (pathname !== "/") {
        router.push("/");
      }
    },
    [getSectionNode, pathname, router],
  );

  const setSectionNode = useCallback(
    (section: SectionKey, node: HTMLElement | null) => {
      switch (section) {
        case "top":
          topRef.current = node;
          break;
        case "sobreMi":
          sobreMiRef.current = node;
          break;
        case "skills":
          skillsRef.current = node;
          break;
        case "proyectos":
          proyectosRef.current = node;
          break;
        case "contacto":
          contactoRef.current = node;
          break;
      }
    },
    [],
  );

  useEffect(() => {
    if (!pendingSection) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const target = getSectionNode(pendingSection);

      if (target) {
        target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
        setPendingSection(null);
      }
    }, 80);

    return () => window.clearTimeout(timeout);
  }, [getSectionNode, pendingSection, pathname]);

  // Scroll spy. The DOM is an external store: the active section is derived
  // from where the registered sections are on screen, and we re-read it when
  // the page scrolls or is resized. A section is "active" once its top has
  // passed 40% of the viewport; at the very bottom, the last one is.
  const subscribe = useCallback((onChange: () => void) => {
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    // Also read once after mount, when a reload restores a scroll position,
    // and whenever the page changes height (images loading, a banner growing)
    // without any scroll or resize event.
    const frame = window.requestAnimationFrame(onChange);
    const observer = new ResizeObserver(onChange);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const getActiveSection = useCallback((): SectionKey | null => {
    const spied = [
      ["sobreMi", sobreMiRef],
      ["skills", skillsRef],
      ["proyectos", proyectosRef],
      ["contacto", contactoRef],
    ] as const;
    const anchor = window.innerHeight * 0.4;
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;

    let active: SectionKey | null = null;
    for (const [key, ref] of spied) {
      const node = ref.current;
      if (node && node.getBoundingClientRect().top <= anchor) active = key;
    }
    if (atBottom && contactoRef.current) active = "contacto";
    return active;
  }, []);

  const activeSection = useSyncExternalStore(
    subscribe,
    getActiveSection,
    () => null,
  );

  // The store only re-reads on scroll/resize, so off the home page ignore a
  // value that was read before the sections unmounted.
  const currentSection = pathname === "/" ? activeSection : null;

  const value = useMemo(
    () => ({
      setSectionNode,
      scrollToSection,
      activeSection: currentSection,
    }),
    [setSectionNode, scrollToSection, currentSection],
  );

  return (
    <SectionNavigationContext.Provider value={value}>
      {children}
    </SectionNavigationContext.Provider>
  );
}

export function useSectionNavigation() {
  const context = useContext(SectionNavigationContext);

  if (!context) {
    throw new Error(
      "useSectionNavigation must be used within SectionNavigationProvider",
    );
  }

  return context;
}
