"use client";

import { ArrowUpRight, BookOpenText, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { projects, type Project } from "@/lib/projects";

export const Proyectos = () => {
  const featured = projects.find((project) => project.featured);
  const rest = projects.filter(
    (project) => project !== featured && !project.standalone,
  );
  const standalone = projects.filter((project) => project.standalone);

  return (
    <>
      <SectionHeading
        index="03"
        label="PROYECTOS"
        aside={
          <p className="m-0 max-w-[380px] text-base leading-relaxed text-pv-text-muted">
            Un conjunto de plataformas integradas que comparten datos,
            funcionalidades y una misma visión.
          </p>
        }
      >
        El ecosistema
        <br />
        <span className="text-pv-rose-200 italic">Knews.</span>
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

      {standalone.map((project) => (
        <div key={project.slug} className="mt-16">
          <Reveal className="mb-6 flex items-center gap-3">
            <span className="pv-eyebrow">MÁS ALLÁ DE KNEWS</span>
            <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
          </Reveal>
          <Reveal>
            <StandaloneCard
              project={project}
              number={projects.indexOf(project) + 1}
            />
          </Reveal>
        </div>
      ))}

      <Reveal className="mt-5">
        <Link
          href="/proyectos/blog-knews#documentacion"
          className="pv-card pv-lift flex flex-wrap items-center justify-between gap-5 px-6 py-7 text-pv-rose-50 sm:px-9"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex size-[52px] items-center justify-center rounded-2xl border border-[rgba(244,194,211,0.22)] bg-[rgba(244,194,211,0.1)] text-pv-rose-200">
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
          <span className="text-[13px] font-extrabold text-pv-rose-400">01</span>
        </div>
        <h3 className="font-display m-0 text-[clamp(40px,5vw,64px)] leading-[0.95] font-black tracking-[-0.02em] text-pv-rose-200">
          {project.title}
        </h3>
        <p className="m-0 max-w-[460px] text-base leading-[1.65] text-pv-text">
          {project.description}
        </p>
        <TechTags technologies={project.technologies} />
        <div className="mt-auto">
          <ProjectActions project={project} />
        </div>
      </div>
      <div className="relative min-h-[300px] overflow-hidden [background:radial-gradient(500px_360px_at_60%_40%,rgba(140,52,78,0.4),transparent_70%)]">
        <div className="absolute inset-6">
          <Image
            src={project.image}
            alt={`Vista de ${project.title}`}
            fill
            sizes="(min-width: 1024px) 528px, calc(100vw - 80px)"
            className="pv-zoom object-contain"
          />
        </div>
      </div>
    </TiltCard>
  );
}

function StandaloneCard({ project, number }: { project: Project; number: number }) {
  const gallery = project.gallery ?? [];

  return (
    <TiltCard as="article" strength={4} className="grid lg:grid-cols-[1fr_1.05fr]">
      <div className="relative z-[1] flex flex-col gap-5 p-8 sm:p-11">
        <div className="flex flex-wrap items-center gap-3">
          <span className="pv-eyebrow tracking-[0.26em]!">PROYECTO</span>
          <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
          <span className="text-[13px] font-extrabold text-pv-rose-400">
            {String(number).padStart(2, "0")}
          </span>
          {project.status ? (
            <span className="pv-tag ml-auto gap-2">
              <span className="pv-glow size-1.5 rounded-full bg-pv-rose-200" />
              {project.status}
            </span>
          ) : null}
        </div>
        <h3 className="font-display m-0 text-[clamp(56px,7vw,96px)] leading-[0.9] font-black tracking-[-0.03em]">
          <span className="pv-shimmer">{project.title}</span>
        </h3>
        <p className="m-0 max-w-[460px] text-base leading-[1.65] text-pv-text">
          {project.description}
        </p>
        <TechTags technologies={project.technologies} />
        <div className="mt-auto pt-2">
          <ProjectActions project={project} />
        </div>
      </div>

      <div className="relative grid min-h-[360px] grid-cols-2 gap-3 p-4 [background:radial-gradient(500px_360px_at_60%_40%,rgba(140,52,78,0.4),transparent_70%)] sm:p-6">
        {gallery.map((photo) => (
          <div
            key={photo.src}
            className="relative min-h-[320px] overflow-hidden rounded-[20px] border border-[rgba(244,194,211,0.16)]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 25vw, 45vw"
              className="pv-zoom object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(18,10,13,0.55)_100%)]"
            />
          </div>
        ))}
      </div>
    </TiltCard>
  );
}

function ProjectCard({ project, number }: { project: Project; number: number }) {
  return (
    <TiltCard as="article" className="flex h-full min-h-[440px] flex-col justify-end">
      <Image
        src={project.image}
        alt={`Vista previa de ${project.title}`}
        fill
        sizes="(min-width: 1024px) 566px, (min-width: 768px) calc(50vw - 34px), calc(100vw - 32px)"
        className="pv-zoom object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,10,13,0.15)_0%,rgba(18,10,13,0.55)_40%,rgba(18,10,13,0.97)_82%)]"
      />
      <span className="absolute top-6 right-7 text-[13px] font-extrabold text-pv-rose-200">
        {String(number).padStart(2, "0")}
      </span>
      <div className="relative flex flex-col gap-3.5 p-7 sm:p-8">
        <span className="pv-eyebrow tracking-[0.26em]!">PROYECTO</span>
        <h3 className="font-display m-0 text-4xl leading-none font-black text-pv-rose-200 sm:text-[40px]">
          {project.title}
        </h3>
        <p className="m-0 max-w-[460px] text-[15px] leading-relaxed text-pv-text">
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
