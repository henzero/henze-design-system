import type { ReactNode } from "react";
import { Spade } from "@/components/brand/Spade";

/*
 * Section — the catalogue page unit.
 * Desktop: a 3-column rail carries the section's index and name beside the
 * heading, never stacked above it. Mobile: the rail becomes the section's
 * ruled header line (name left, index right).
 */
export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  surface = "page",
  className = "",
}: {
  id?: string;
  /** Catalogue index, e.g. "S.02" */
  index: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  surface?: "page" | "ink" | "blue" | "white";
  className?: string;
}) {
  const surfaceClass = {
    page: "bg-snowflake text-ink [--surface-muted:var(--color-muted)] [--surface-rule:var(--color-rule)]",
    white: "bg-white text-ink [--surface-muted:var(--color-muted)] [--surface-rule:var(--color-rule)]",
    ink: "surface-ink",
    blue: "surface-blue",
  }[surface];

  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`${surfaceClass} ${className}`}>
      <div className="page pt-66 pb-66 lg:pt-96 lg:pb-96">
        <div className="grid-12 border-t border-(--surface-rule) pt-15 lg:pt-22">
          <SectionLabel index={index} label={label} />
          <div className="col-span-full lg:col-span-9">
            {title ? (
              <h2 id={id ? `${id}-title` : undefined} className="mt-22 text-heading lg:mt-0">
                {title}
              </h2>
            ) : null}
            {intro ? (
              <div className="mt-22 max-w-(--container-measure) text-lead text-(--surface-muted)">{intro}</div>
            ) : null}
          </div>
        </div>
        {children ? <div className="mt-66">{children}</div> : null}
      </div>
    </section>
  );
}

/*
 * SectionLabel — the section's identifier on its top rule: solid spade + catalogue
 * index. On desktop the section name sits under it in the side rail, beside the
 * heading. Below 1024px only the identifier shows; the heading names the section.
 */
export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="spec col-span-full flex items-center gap-[8px] lg:col-span-3 lg:flex-col lg:items-start lg:gap-[6px] lg:pt-[0.6em]">
      <span className="flex items-center gap-[8px]">
        <Spade variant="mono" className="size-[12px] text-blue [.surface-blue_&]:text-white [.surface-ink_&]:text-white" />
        <span>{index}</span>
      </span>
      <span className="hidden text-(--surface-muted) lg:block">{label}</span>
    </div>
  );
}

/* Definition rows: key in mono, value in sans, ruled. */
export function SpecList({ rows, className = "" }: { rows: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={`border-t border-(--surface-rule) ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[minmax(7rem,1fr)_2fr] gap-15 border-b border-(--surface-rule) py-[11px]">
          <dt className="spec text-(--surface-muted)">{k}</dt>
          <dd className="text-small">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
