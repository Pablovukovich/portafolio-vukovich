"use client";

import Image from "next/image";

import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";

const apps = [
  { initials: "PK", name: "Panel Knews", kind: "Administración" },
  { initials: "BK", name: "Blog Knews", kind: "Noticias" },
  { initials: "KP", name: "K-Play", kind: "Streaming" },
  { initials: "PT", name: "Pinkterest", kind: "Red visual" },
  { initials: "KM", name: "K-Music", kind: "Música" },
];

export const SobreMi = () => {
  return (
    <>
      <SectionHeading index="01" label="SOBRE MÍ">
        Desarrollo productos
        <br />
        <span className="text-pv-rose-200 italic">con foco en detalle.</span>
      </SectionHeading>

      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <TiltCard className="flex h-full min-h-[460px] items-center justify-center p-7">
            <div
              aria-hidden="true"
              className="absolute inset-0 [background:radial-gradient(500px_300px_at_30%_20%,rgba(244,194,211,0.12),transparent_60%)]"
            />
            <Image
              src="/ecosistema.png"
              alt="Diagrama del ecosistema de apps Knews"
              width={800}
              height={800}
              sizes="(min-width: 1024px) 510px, calc(100vw - 88px)"
              className="pv-zoom relative max-h-[420px] w-full object-contain"
            />
          </TiltCard>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="pv-card flex h-full flex-col gap-5 p-8 sm:p-10">
            <p className="pv-eyebrow">PERFIL</p>
            <p className="m-0 text-[17px] leading-[1.75] text-pv-text">
              Soy estudiante de Ingeniería en Informática y desarrollador Full
              Stack, apasionado por la creación de productos digitales
              completos. Actualmente estoy construyendo{" "}
              <strong className="text-pv-rose-200">Knews</strong>, una marca y
              ecosistema de aplicaciones centrado en la comunidad de Blackpink y
              otros artistas, donde cada proyecto forma parte de una visión
              unificada.
            </p>
            <p className="m-0 text-[15px] leading-[1.75] text-pv-text-muted">
              Dentro de este ecosistema desarrollo distintas plataformas,
              incluyendo un portal de noticias, una aplicación de contenido
              visual inspirada en Pinterest, un reproductor multimedia y
              servicios orientados al consumo de música y video. Mi objetivo es
              diseñar experiencias conectadas entre sí mediante arquitecturas
              escalables, compartiendo funcionalidades, datos y una identidad de
              producto consistente. Disfruto resolviendo problemas complejos,
              aprendiendo nuevas tecnologías y transformando ideas en soluciones
              reales que combinan creatividad, innovación y una sólida base
              técnica.
            </p>
            <div className="mt-auto flex flex-wrap gap-2">
              <span className="pv-tag">Ingeniería en Informática</span>
              <span className="pv-tag">Full Stack</span>
              <span className="pv-tag">Product mindset</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {apps.map((app, index) => (
          <Reveal key={app.name} delay={index * 0.06}>
            <div className="pv-card pv-lift flex items-center gap-3.5 rounded-[20px]! px-5 py-5">
              <span className="inline-flex size-10 flex-none items-center justify-center rounded-xl border border-[rgba(244,194,211,0.2)] bg-[rgba(244,194,211,0.1)] text-[13px] font-extrabold text-pv-rose-200">
                {app.initials}
              </span>
              <div className="min-w-0">
                <p className="m-0 truncate text-sm font-extrabold text-pv-rose-50">
                  {app.name}
                </p>
                <p className="m-0 mt-0.5 text-xs text-pv-text-subtle">{app.kind}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
};
