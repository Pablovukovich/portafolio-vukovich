/** Technologies as static tags (nothing here is clickable). */
export function TechTags({ technologies }: { technologies: string[] }) {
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
