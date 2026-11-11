"use client";

import Header from "@/components/secciones/header/Header";
import { TechMarquee } from "@/components/secciones/header/TechMarquee";
import { SobreMi } from "@/components/secciones/aboutMe/SobreMi";
import { Skills } from "@/components/secciones/skills/Skills";
import { Proyectos } from "@/components/secciones/proyectos/Proyectos";
import { Contacto } from "@/components/secciones/contacto/Contacto";
import {
  type SectionKey,
  useSectionNavigation,
} from "@/components/section-navigation";

export default function Home() {
  const { setSectionNode } = useSectionNavigation();

  return (
    <main
      ref={(node) => setSectionNode("top", node)}
      className="relative w-full overflow-x-clip scroll-mt-28"
    >
      {/* ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(1100px_600px_at_78%_4%,rgba(140,52,78,0.42),transparent_62%),radial-gradient(900px_520px_at_8%_14%,rgba(228,127,163,0.10),transparent_60%)]"
      />

      <Header />
      <TechMarquee />

      <Section section="sobreMi" className="pt-32">
        <SobreMi />
      </Section>
      <Section section="skills">
        <Skills />
      </Section>
      <Section section="proyectos">
        <Proyectos />
      </Section>
      <Section section="contacto" className="pt-28 pb-24">
        <Contacto />
      </Section>
    </main>
  );
}

function Section({
  section,
  className,
  children,
}: {
  section: SectionKey;
  className?: string;
  children: React.ReactNode;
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
