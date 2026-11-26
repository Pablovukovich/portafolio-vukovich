import { ArrowUpRight, CodeXml } from "lucide-react";

import { getProjectLabel, getProjectNumber, type Project } from "@/lib/projects";

import { ProjectMeta } from "./project-meta";
import { TechTags } from "./tech-tags";

/**
 * Top of a case study: label, big title, role · year · status, the one-line
 * description, the stack as tags and, only if the project has them, links to
 * the live demo and the repository (never a link to this same page).
 */
export function ProjectHeader({ project }: { project: Project }) {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="pv-eyebrow tracking-[0.26em]! uppercase">
          {getProjectLabel(project)}
        </span>
        <span className="h-px w-10 bg-[rgba(244,194,211,0.4)]" />
        <span className="text-[13px] font-extrabold text-pv-rose-400">
          {getProjectNumber(project)}
        </span>
      </div>

      <h1 className="font-display m-0 text-[clamp(40px,9vw,120px)] leading-[0.9] font-black tracking-[-0.03em] text-pv-rose-200">
        {project.title}
      </h1>

      <ProjectMeta project={project} />

      <p className="m-0 max-w-[640px] text-[19px] leading-[1.65] text-pv-text">
        {project.description}
      </p>

      <TechTags technologies={project.technologies} />

      {project.projectUrl || project.repoUrl ? (
        <div className="mt-2 flex flex-wrap gap-3">
          {project.projectUrl ? (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="pv-btn pv-btn-primary"
            >
              Ver demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="pv-btn pv-btn-ghost"
            >
              <CodeXml className="size-4" aria-hidden="true" />
              Código
            </a>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
