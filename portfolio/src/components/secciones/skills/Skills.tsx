"use client";

import {
  RevealGroup,
  RevealItem,
  SectionHeading,
} from "@/components/ui/reveal";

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

      {/* One ruled row per specialty. Nothing here is clickable, so the tags
          are plain pv-tag with no hover. */}
      <RevealGroup>
        <ul className="m-0 list-none border-b border-[rgba(244,194,211,0.14)] p-0">
          {groups.map((group, index) => (
            <li key={group.title}>
              <RevealItem className="grid grid-cols-[1.75rem_1fr] items-baseline gap-x-5 gap-y-5 border-t border-[rgba(244,194,211,0.14)] py-8 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.5fr)] md:items-center md:gap-x-8 md:py-10 lg:grid-cols-[3rem_minmax(0,1.15fr)_minmax(0,1.5fr)]">
                <span className="text-[13px] font-extrabold text-pv-rose-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display m-0 text-[clamp(28px,2.7vw,36px)] leading-none font-extrabold text-pv-rose-50 lg:whitespace-nowrap">
                  {group.title}
                </h3>
                <ul className="col-span-2 m-0 flex list-none flex-wrap gap-2 p-0 md:col-span-1">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="pv-tag">{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            </li>
          ))}
        </ul>
      </RevealGroup>
    </>
  );
};
