import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a project's main picture on both the card (home) and the case study.
 * Both sides share the same name, so on navigation the browser morphs one into
 * the other. `default="none"` keeps every other kind of transition (enter,
 * exit, update) static; the `morph` class is styled in globals.css.
 */
export function ProjectImageTransition({
  slug,
  enabled = true,
  children,
}: {
  slug: string;
  /** Pass false to render the children untouched (e.g. gallery images after the first). */
  enabled?: boolean;
  children: ReactNode;
}) {
  if (!enabled) return <>{children}</>;

  return (
    <ViewTransition name={`project-${slug}`} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
