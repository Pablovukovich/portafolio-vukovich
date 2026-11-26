import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  getAdjacentProjects,
  getProjectLabel,
  type Project,
} from "@/lib/projects";

/** Previous / next project (in the order of the projects list, wrapping). */
export function ProjectPager({ project }: { project: Project }) {
  const { previous, next } = getAdjacentProjects(project);

  return (
    <nav aria-label="Más proyectos" className="grid gap-5 sm:grid-cols-2">
      <PagerLink target={previous} direction="previous" />
      <PagerLink target={next} direction="next" />
    </nav>
  );
}

function PagerLink({
  target,
  direction,
}: {
  target: Project;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/proyectos/${target.slug}`}
      className={cn(
        "pv-card pv-lift flex flex-col gap-2 p-6 sm:p-8",
        isNext && "sm:items-end sm:text-right",
      )}
    >
      <span className="pv-eyebrow flex items-center gap-2">
        {isNext ? null : <ArrowLeft className="size-3.5" aria-hidden="true" />}
        {isNext ? "SIGUIENTE" : "ANTERIOR"}
        {isNext ? <ArrowRight className="size-3.5" aria-hidden="true" /> : null}
      </span>
      <span className="font-display text-[clamp(28px,3vw,40px)] leading-none font-black text-pv-rose-200">
        {target.title}
      </span>
      <span className="text-sm text-pv-text-muted">{getProjectLabel(target)}</span>
    </Link>
  );
}
