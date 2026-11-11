"use client";

import { ArrowUpRight, BookOpenText, FileText } from "lucide-react";
import Link from "next/link";

import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { projects, type Project } from "@/lib/projects";

export const Proyectos = () => {
  const featured = projects.find((project) => project.featured);
  const rest = projects.filter((project) => project !== featured);

  return (
    <>
      <SectionHeading
        index="03"
        label="PROYECTOS"
        aside={
          <p className="m-0 max-w-[380px] text-base leading-relaxed text-[#c9b0ba]">
            Un conjunto de plataformas integradas que comparten datos,
            funcionalidades y una misma visión.
          </p>
        }
      >
        El ecosistema
        <br />
        <span className="text-[#f4c2d3] italic">Knews.</span>
      </SectionHeading>

      {featured ? (
        <Reveal className="mb-5">
          <FeaturedCard project={featured} />
        </Reveal>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        {rest.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 2) * 0.08}>
            <ProjectCard
              project={project}
              number={projects.indexOf(project) + 1}
            />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5">
        <Link
          href="/proyectos/blog-knews#documentacion"
          className="pv-card pv-lift flex flex-wrap items-center justify-between gap-5 px-6 py-7 text-[#f7e9ee] sm:px-9"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex size-[52px] items-center justify-center rounded-2xl border border-[rgba(244,194,211,0.22)] bg-[rgba(244,194,211,0.1)] text-[#f4c2d3]">
              <BookOpenText className="size-[22px]" aria-hidden="true" />
            </span>
            <div>
              <p className="pv-eyebrow">RECURSOS</p>
              <p className="font-display m-0 mt-1 text-2xl font-extrabold sm:text-[26px]">
                Documentación de los proyectos
              </p>
            </div>
          </div>
          <span className="pv-btn pv-btn-ghost">
            Ver documentación
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
      </Reveal>
    </>
  );
};

function projectLinks(project: Project) {
  const projectHref = `/proyectos/${project.slug}`;
  return {
    projectHref,
    documentationHref: project.documentationUrl ?? `${projectHref}#documentacion`,
  };
}

function ProjectActions({ project }: { project: Project }) {
  const { projectHref, documentationHref } = projectLinks(project);

  return (
    <div className="flex flex-wrap gap-2">
      <Link href={projectHref} className="pv-arrow-link">
        Ver proyecto
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </Link>
      <Link href={documentationHref} className="pv-arrow-link">
        <FileText className="size-3.5" aria-hidden="true" />
        Documentación
      </Link>
    </div>
  );
}

function TechTags({ technologies }: { technologies: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {technologies.map((technology) => (
        <span key={technology} className="pv-tag">
          {technology}
        </span>
      ))}
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <TiltCard as="article" strength={4} className="grid min-h-[420px] lg:grid-cols-2">
      <div className="relative z-[1] flex flex-col gap-5 p-8 sm:p-11">
        <div className="flex items-center gap-3">
          <span className="pv-eyebrow tracking-[0.26em]!">PROYECTO DESTACADO</span>
          <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
          <span className="text-[13px] font-extrabold text-[#e47fa3]">01</span>
        </div>
        <h3 className="font-display m-0 text-[clamp(40px,5vw,64px)] leading-[0.95] font-black tracking-[-0.02em] text-[#f4c2d3]">
          {project.title}
        </h3>
        <p className="m-0 max-w-[460px] text-base leading-[1.65] text-[#e2ccd5]">
          {project.description}
        </p>
        <TechTags technologies={project.technologies} />
        <div className="mt-auto">
          <ProjectActions project={project} />
        </div>
      </div>
      <div className="relative min-h-[300px] overflow-hidden [background:radial-gradient(500px_360px_at_60%_40%,rgba(140,52,78,0.4),transparent_70%)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`Vista de ${project.title}`}
          className="pv-zoom absolute inset-6 h-[calc(100%-48px)] w-[calc(100%-48px)] object-contain"
        />
      </div>
    </TiltCard>
  );
}

function ProjectCard({ project, number }: { project: Project; number: number }) {
  return (
    <TiltCard as="article" className="flex h-full min-h-[440px] flex-col justify-end">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={`Vista previa de ${project.title}`}
        className="pv-zoom absolute inset-0 size-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,10,13,0.15)_0%,rgba(18,10,13,0.55)_40%,rgba(18,10,13,0.97)_82%)]"
      />
      <span className="absolute top-6 right-7 text-[13px] font-extrabold text-[#f4c2d3]">
        {String(number).padStart(2, "0")}
      </span>
      <div className="relative flex flex-col gap-3.5 p-7 sm:p-8">
        <span className="pv-eyebrow tracking-[0.26em]!">PROYECTO</span>
        <h3 className="font-display m-0 text-4xl leading-none font-black text-[#f4c2d3] sm:text-[40px]">
          {project.title}
        </h3>
        <p className="m-0 max-w-[460px] text-[15px] leading-relaxed text-[#e2ccd5]">
          {project.description}
        </p>
        <TechTags technologies={project.technologies} />
        <div className="mt-1">
          <ProjectActions project={project} />
        </div>
      </div>
    </TiltCard>
  );
}
