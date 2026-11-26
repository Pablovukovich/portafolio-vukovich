import Image from "next/image";

import type { Project } from "@/lib/projects";

import { ProjectImageTransition } from "./project-transition";

/**
 * The project's picture(s). Projects with a gallery show it here (it already
 * contains the main image); the others show their main image: the hub's
 * ecosystem map is contained, the rest fill the frame.
 */
export function ProjectVisual({ project }: { project: Project }) {
  const gallery = project.gallery ?? [];

  if (gallery.length > 0) {
    return (
      <div className="grid max-w-[900px] grid-cols-2 gap-3 sm:gap-5">
        {gallery.map((photo, index) => (
          <div
            key={photo.src}
            className="relative aspect-[3/4] overflow-hidden rounded-[24px] border border-[rgba(244,194,211,0.16)]"
          >
            <ProjectImageTransition slug={project.slug} enabled={index === 0}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload={index === 0}
                sizes="(min-width: 1024px) 440px, 50vw"
                className="object-cover object-top"
              />
            </ProjectImageTransition>
          </div>
        ))}
      </div>
    );
  }

  const contain = Boolean(project.featured);

  return (
    <div className="pv-card relative aspect-[4/3] w-full sm:aspect-[16/9] sm:max-h-[520px]">
      {contain ? (
        <div className="absolute inset-0 [background:radial-gradient(600px_400px_at_60%_40%,rgba(140,52,78,0.4),transparent_70%)]" />
      ) : null}
      <div className={contain ? "absolute inset-6 sm:inset-10" : "absolute inset-0"}>
        <ProjectImageTransition slug={project.slug}>
          <Image
            src={project.image}
            alt={`Vista de ${project.title}`}
            fill
            preload
            sizes="(min-width: 1152px) 1152px, 100vw"
            style={{ objectPosition: project.imagePosition }}
            className={contain ? "object-contain" : "object-cover"}
          />
        </ProjectImageTransition>
      </div>
    </div>
  );
}
