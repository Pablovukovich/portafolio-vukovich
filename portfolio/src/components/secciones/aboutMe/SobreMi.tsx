"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import {
  Reveal,
  RevealGroup,
  RevealItem,
  SectionHeading,
} from "@/components/ui/reveal";

// Each app links to its case study (slugs live in src/lib/projects.ts).
const apps = [
  { slug: "panel-knews", initials: "PK", name: "Panel Knews", kind: "Administración" },
  { slug: "blog-knews", initials: "BK", name: "Blog Knews", kind: "Noticias" },
  { slug: "k-play", initials: "KP", name: "K-Play", kind: "Streaming" },
  { slug: "pinkterest", initials: "PT", name: "Pinkterest", kind: "Red visual" },
  { slug: "k-music", initials: "KM", name: "K-Music", kind: "Música" },
];

// TODO(contenido): revisar la redacción. Sale del texto anterior de "Sobre mí",
// reordenado en tres ideas; no se agregó información nueva.
const principles = [
  {
    title: "Producto",
    text: "Cada plataforma (noticias, contenido visual, video y música) forma parte de una misma visión, no de una interfaz aislada.",
  },
  {
    title: "Arquitectura",
    text: "Experiencias conectadas entre sí con arquitecturas escalables, que comparten funcionalidades, datos y una identidad de producto consistente.",
  },
  {
    title: "Detalle",
    text: "Disfruto resolver problemas complejos y aprender nuevas tecnologías para convertir ideas en soluciones reales, con creatividad y una sólida base técnica.",
  },
];

export const SobreMi = () => {
  return (
    <>
      <SectionHeading index="01" label="SOBRE MÍ">
        Desarrollo productos
        <br />
        <span className="text-pv-rose-200 italic">con foco en detalle.</span>
      </SectionHeading>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className="font-display m-0 text-[clamp(26px,3.2vw,40px)] leading-[1.2] font-medium text-pv-rose-50">
            Soy estudiante de Ingeniería en Informática y desarrollador Full
            Stack, apasionado por crear productos digitales completos.
          </p>
          <p className="mt-8 mb-0 max-w-[560px] text-[17px] leading-[1.75] text-pv-text-muted">
            Actualmente construyo{" "}
            <strong className="font-extrabold text-pv-rose-200">Knews</strong>,
            una marca y ecosistema de aplicaciones centrado en la comunidad de
            Blackpink y otros artistas, donde cada proyecto forma parte de una
            visión unificada.
          </p>
        </Reveal>

        <RevealGroup className="lg:col-span-5">
          <p className="pv-eyebrow mb-2">CÓMO TRABAJO</p>
          <ol className="m-0 list-none p-0">
            {principles.map((principle, index) => (
              <li key={principle.title}>
                <RevealItem className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-[rgba(244,194,211,0.14)] py-6">
                  <span className="pt-1.5 text-[13px] font-extrabold text-pv-rose-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display m-0 text-[24px] leading-tight font-extrabold text-pv-rose-50">
                      {principle.title}
                    </h3>
                    <p className="m-0 mt-2 text-[15px] leading-[1.7] text-pv-text-muted">
                      {principle.text}
                    </p>
                  </div>
                </RevealItem>
              </li>
            ))}
          </ol>
        </RevealGroup>
      </div>

      <Reveal className="mt-16">
        <p className="pv-eyebrow mb-5">DENTRO DE KNEWS</p>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-5">
          {apps.map((app) => (
            <li key={app.slug}>
              <Link
                href={`/proyectos/${app.slug}`}
                className="pv-card pv-lift flex flex-col gap-3 rounded-[20px]! p-5 sm:flex-row sm:items-center sm:gap-3.5"
              >
                <span className="inline-flex size-10 flex-none items-center justify-center rounded-xl border border-[rgba(244,194,211,0.2)] bg-[rgba(244,194,211,0.1)] text-[13px] font-extrabold text-pv-rose-200">
                  {app.initials}
                </span>
                <span className="min-w-0 sm:flex-1">
                  <span className="block truncate text-sm font-extrabold text-pv-rose-50">
                    {app.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-pv-text-subtle">
                    {app.kind}
                  </span>
                </span>
                <ArrowUpRight
                  className="absolute top-5 right-5 size-4 text-pv-rose-200 sm:static sm:flex-none"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
};
