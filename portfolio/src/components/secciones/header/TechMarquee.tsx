const tech = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind",
  "MongoDB",
  "Postgres",
  "Prisma",
  "Spring Boot",
  "Figma",
];

/** Infinite, slightly tilted band of technologies. */
export function TechMarquee() {
  const items = [...tech, ...tech];

  return (
    <div
      aria-hidden="true"
      className="relative -mx-4 overflow-hidden border-y border-[rgba(244,194,211,0.12)] bg-[rgba(24,13,18,0.7)] py-5 [transform:rotate(-1.2deg)_scale(1.02)]"
    >
      <div className="pv-marquee flex w-max gap-12 whitespace-nowrap">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display inline-flex items-center gap-12 text-[26px] font-extrabold text-[rgba(247,233,238,0.85)] sm:text-[30px]"
          >
            {item}
            <span className="text-[22px] text-pv-rose-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
