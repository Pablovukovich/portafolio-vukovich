import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/lib/projects";

import { TechTags } from "./tech-tags";

/** A ruled row of the case study: label on the left, content on the right. */
function CaseSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-[rgba(244,194,211,0.14)] py-12 lg:grid-cols-12 lg:gap-12">
      <h2 className="pv-eyebrow m-0 lg:col-span-4">{label}</h2>
      <div className="lg:col-span-8">{children}</div>
    </Reveal>
  );
}

export function ProjectObjective({ project }: { project: Project }) {
  return (
    <CaseSection label="OBJETIVO">
      <p className="font-display m-0 text-[clamp(22px,2.4vw,30px)] leading-[1.4] font-medium text-pv-rose-50">
        {project.details.objective}
      </p>
    </CaseSection>
  );
}

export function ProjectFeatures({ project }: { project: Project }) {
  return (
    <CaseSection label="CARACTERÍSTICAS">
      <ol className="m-0 grid list-none gap-x-10 gap-y-9 p-0 md:grid-cols-2">
        {project.features.map((feature, index) => (
          <li key={feature.title} className="grid grid-cols-[auto_1fr] gap-x-4">
            <span className="pt-1.5 text-[13px] font-extrabold text-pv-rose-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display m-0 text-[22px] leading-tight font-extrabold text-pv-rose-50">
                {feature.title}
              </h3>
              <p className="m-0 mt-2 text-[15px] leading-[1.7] text-pv-text-muted">
                {feature.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </CaseSection>
  );
}

export function ProjectStack({ project }: { project: Project }) {
  const groups = [
    { title: "Frontend", items: project.details.frontend },
    { title: "Backend", items: project.details.backend },
  ].filter((group) => group.items.length > 0);

  return (
    <CaseSection label="STACK">
      <div className="grid gap-8 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="font-display m-0 mb-4 text-[22px] leading-tight font-extrabold text-pv-rose-50">
              {group.title}
            </h3>
            <TechTags technologies={group.items} />
          </div>
        ))}
      </div>
    </CaseSection>
  );
}
