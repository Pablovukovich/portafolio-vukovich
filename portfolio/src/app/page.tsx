import Header from "@/components/secciones/header/Header";
import { TechMarquee } from "@/components/secciones/header/TechMarquee";
import { SobreMi } from "@/components/secciones/aboutMe/SobreMi";
import { Skills } from "@/components/secciones/skills/Skills";
import { Proyectos } from "@/components/secciones/proyectos/Proyectos";
import { Contacto } from "@/components/secciones/contacto/Contacto";
import { HomeMain, Section } from "@/components/section";

export default function Home() {
  return (
    <HomeMain className="relative w-full overflow-x-clip scroll-mt-28">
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
    </HomeMain>
  );
}
