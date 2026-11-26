import { Fragment, type ReactNode } from "react";

import type { Project } from "@/lib/projects";

/**
 * Role · year · status, only with the parts that exist. Renders nothing when
 * the project has none of them.
 */
export function ProjectMeta({ project }: { project: Project }) {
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
