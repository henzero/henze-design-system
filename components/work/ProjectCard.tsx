import Link from "next/link";
import type { Project } from "@/lib/projects";
import { Frame } from "@/components/media/Media";
import { ArrowUpRight } from "@/components/ui/Icon";

/*
 * ProjectCard — a catalogue entry, not a card. No box, no background:
 * the image sits on the page and a ruled spec line sits under it.
 * Hover: image scales 2.5%, alternate image fades in (pointer devices),
 * title turns blue, a blue arrow arrives. All information is visible
 * without hover.
 */
export function ProjectCard({
  project,
  size = "support",
  priority,
  href,
}: {
  project: Project;
  size?: "feature" | "support";
  priority?: boolean;
  /** Override the default /work/[slug] route */
  href?: string;
}) {
  const feature = size === "feature";
  return (
    <Link href={href ?? `/work/${project.slug}`} className="group block focus-visible:outline-offset-[6px]">
      <Frame
        ratio={project.cover.ratio}
        media={project.cover.media}
        alt={project.cover.alt}
        priority={priority}
        sizes={feature ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
      />
      <div className="mt-15 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-15 border-t border-ink pt-[11px]">
        <span className="spec text-muted transition-colors duration-(--duration-fast) group-hover:text-blue">
          {project.number}
        </span>
        <h3
          className={`flex items-baseline gap-[0.35em] transition-colors duration-(--duration-fast) group-hover:text-blue ${feature ? "text-title" : "text-lead font-medium"}`}
        >
          {project.title}
          <ArrowUpRight
            size={feature ? 18 : 15}
            className="shrink-0 -translate-x-[4px] text-blue opacity-0 transition-[opacity,transform] duration-(--duration-base) ease-(--ease-out) group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
          />
        </h3>
        <span className="spec text-muted">{project.year}</span>
        <span />
        <p className="col-span-2 mt-[2px] text-small text-muted">{project.discipline}</p>
      </div>
    </Link>
  );
}
