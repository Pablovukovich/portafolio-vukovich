import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BackToProjectsButton } from "@/components/back-to-projects-button";
import { ProjectHeader } from "@/components/proyecto/project-header";
import { ProjectPager } from "@/components/proyecto/project-pager";
import {
  ProjectFeatures,
  ProjectObjective,
  ProjectStack,
} from "@/components/proyecto/project-sections";
import { ProjectVisual } from "@/components/proyecto/project-visual";
import { getProjectBySlug, projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado",
    };
  }

  return {
    title: project.title,
    description: project.description,
    // Declared here because a child's openGraph replaces the layout's whole
    // openGraph object; this keeps the project's own title when it is shared.
    openGraph: {
      type: "website",
      siteName: "Pablo Vukovich",
      locale: "es_AR",
      title: `${project.title} · Pablo Vukovich`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="mx-auto w-full max-w-6xl px-4 py-10 outline-none sm:px-6 sm:py-14"
    >
      <BackToProjectsButton />

      <ProjectHeader project={project} />

      <div className="mt-12">
        <ProjectVisual project={project} />
      </div>

      <div className="mt-16">
        <ProjectObjective project={project} />
        <ProjectFeatures project={project} />
        <ProjectStack project={project} />
      </div>

      <div className="mt-8">
        <ProjectPager project={project} />
      </div>
    </main>
  );
}
