"use client";

import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";

const groups = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "Next.js", "TypeScript"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "MongoDB", "Postgres", "Java", "Spring Boot"],
  },
  {
    title: "Diseño y herramientas",
    items: ["Figma", "Photoshop", "Illustrator", "Git"],
  },
];

export const Skills = () => {
  return (
    <>
      <SectionHeading index="02" label="SKILLS">
        Mi stack.
      </SectionHeading>

      <div className="grid gap-5 lg:grid-cols-3">
        {groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.08}>
            <TiltCard className="flex h-full min-h-[280px] flex-col gap-5 p-8">
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 size-[200px] rounded-full bg-[radial-gradient(circle,rgba(228,127,163,0.22),transparent_70%)]"
              />
              <div className="relative flex items-center justify-between gap-4">
                <h3 className="font-display m-0 text-[28px] font-extrabold text-pv-rose-50">
                  {group.title}
                </h3>
                <span className="text-[13px] font-extrabold text-pv-rose-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="relative flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="pv-chip">
                    {item}
                  </span>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </>
  );
};
