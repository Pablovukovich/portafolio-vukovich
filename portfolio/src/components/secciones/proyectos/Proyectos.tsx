"use client";

import { ArrowUpRight, CodeXml } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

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

      {/* The hub: its image is the map of the whole ecosystem. */}
      {featured ? (
        <Reveal>
          <FeaturedCard project={featured} number={numberOf(featured)} />
        </Reveal>
      ) : null}

      {rest.length > 0 ? (
        <>
          <Reveal className="mt-14 mb-6 flex items-center gap-3">
            <span className="pv-eyebrow">APPS CONECTADAS</span>
            <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 2) * 0.08}>
                <ProjectCard project={project} number={numberOf(project)} />
              </Reveal>
            ))}
          </div>
        </>
      ) : null}

      {standalone.map((project) => (
        <div key={project.slug} className="mt-16">
          <Reveal className="mb-6 flex items-center gap-3">
            <span className="pv-eyebrow">MÁS ALLÁ DE KNEWS</span>
            <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
          </Reveal>
          <Reveal>
            <StandaloneCard project={project} number={numberOf(project)} />
          </Reveal>
        </div>
      ))}
    </>
  );
};

/** Position of the project in the data array, as "01", "02", … */
function numberOf(project: Project) {
  return String(projects.indexOf(project) + 1).padStart(2, "0");
}

/**
 * Role · year · status, only with the parts that exist. Renders nothing when
 * the project has none of them.
 */
function ProjectMeta({ project }: { project: Project }) {
  const items: ReactNode[] = [];
  if (project.role) items.push(project.role);
  if (project.year) items.push(String(project.year));
  if (project.status) {
    items.push(
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="pv-glow size-1.5 rounded-full bg-pv-rose-200"
        />
        {project.status}
      </span>,
    );
  }
  if (items.length === 0) return null;

  return (
    <p className="m-0 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-semibold text-pv-text-muted">
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 ? (
            <span aria-hidden="true" className="text-pv-rose-400">
              ·
            </span>
          ) : null}
          <span>{item}</span>
        </Fragment>
      ))}
    </p>
  );
}

/**
 * The card's single call to action. It is a stretched link (the whole card is
 * clickable); the demo and repository links, when the project has them, stay
 * separately clickable above it.
 */
function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href={`/proyectos/${project.slug}`}
        className="pv-arrow-link pv-stretched group-hover:border-pv-rose-200 group-hover:bg-pv-rose-200 group-hover:text-pv-on-rose"
      >
        Ver caso
        <span className="sr-only">: {project.title}</span>
        <ArrowUpRight
          className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
      {project.projectUrl ? (
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="pv-arrow-link"
        >
          Ver demo
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      ) : null}
      {project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="pv-arrow-link"
        >
          <CodeXml className="size-3.5" aria-hidden="true" />
          Código
        </a>
      ) : null}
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

// In every card the text column is a flex/grid item with z-index but without
// `position`, so the stretched link's overlay anchors to the card itself.

function FeaturedCard({ project, number }: { project: Project; number: string }) {
  return (
    <TiltCard
      as="article"
      strength={4}
      className="group grid min-h-[420px] lg:grid-cols-2"
    >
      <div className="z-[1] flex flex-col gap-5 p-8 sm:p-11">
        <div className="flex items-center gap-3">
          <span className="pv-eyebrow tracking-[0.26em]!">HUB DEL ECOSISTEMA</span>
          <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
          <span className="text-[13px] font-extrabold text-pv-rose-400">{number}</span>
        </div>
        <h3 className="font-display m-0 text-[clamp(40px,5vw,64px)] leading-[0.95] font-black tracking-[-0.02em] text-pv-rose-200">
          {project.title}
        </h3>
        <ProjectMeta project={project} />
        <p className="m-0 max-w-[460px] text-base leading-[1.65] text-pv-text">
          {project.description}
        </p>
        <TechTags technologies={project.technologies} />
        <div className="mt-auto">
          <ProjectLinks project={project} />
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

function StandaloneCard({ project, number }: { project: Project; number: string }) {
  const gallery = project.gallery ?? [];
  const highlight = project.features.find(
    (feature) => feature.title === project.highlightFeature,
  );

  return (
    <TiltCard
      as="article"
      strength={4}
      className="group grid lg:grid-cols-[1fr_1.05fr]"
    >
      <div className="z-[1] flex flex-col gap-5 p-8 sm:p-11">
        <div className="flex flex-wrap items-center gap-3">
          <span className="pv-eyebrow tracking-[0.26em]! uppercase">
            {project.kind ?? "Proyecto"}
          </span>
          <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
          <span className="text-[13px] font-extrabold text-pv-rose-400">{number}</span>
        </div>
        <h3 className="font-display m-0 text-[clamp(56px,7vw,96px)] leading-[0.9] font-black tracking-[-0.03em]">
          <span className="pv-shimmer">{project.title}</span>
        </h3>
        <ProjectMeta project={project} />
        <p className="m-0 max-w-[460px] text-base leading-[1.65] text-pv-text">
          {project.description}
        </p>
        {highlight ? (
          <div className="max-w-[460px] border-l-2 border-pv-rose-400 pl-4">
            <p className="pv-eyebrow mb-1.5">{highlight.title.toUpperCase()}</p>
            <p className="m-0 text-[15px] leading-[1.65] text-pv-text-muted">
              {highlight.description}
            </p>
          </div>
        ) : null}
        <TechTags technologies={project.technologies} />
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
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

function ProjectCard({ project, number }: { project: Project; number: string }) {
  return (
    <TiltCard
      as="article"
      strength={4}
      className="group flex h-full min-h-[440px] flex-col justify-end"
    >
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
        {number}
      </span>
      <div className="z-[1] flex flex-col gap-3.5 p-7 sm:p-8">
        <span className="pv-eyebrow tracking-[0.26em]!">APP KNEWS</span>
        <h3 className="font-display m-0 text-4xl leading-none font-black text-pv-rose-200 sm:text-[40px]">
          {project.title}
        </h3>
        <ProjectMeta project={project} />
        <p className="m-0 max-w-[460px] text-[15px] leading-relaxed text-pv-text">
          {project.description}
        </p>
        <TechTags technologies={project.technologies} />
        <div className="mt-1">
          <ProjectLinks project={project} />
        </div>
      </div>
    </TiltCard>
  );
}
