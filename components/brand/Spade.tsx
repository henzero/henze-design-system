import type { SVGProps } from "react";

/*
 * HENZE spade — traced from the brand board (portfolioguide.png) on a 200-unit
 * grid. Centreline path stroked at 8.25 with mitred joins reproduces the
 * board's outline weight. Check against the master artwork before print.
 */
export const SPADE_PATH =
  "M100 13 L189 102 L148 142 L112.75 134.25 L124 167 L100 191.5 L76 167 L87.25 134.25 L52 142 L11 102 Z";
export const SPADE_STROKE = 8.25;
export const SPADE_VIEWBOX = "0 0 200 200";

export type SpadeVariant =
  /** Brandmark: blue outline, pale blue fill (light surfaces) */
  | "brandmark"
  /** Submark: solid blue (dark surfaces, small sizes) */
  | "solid"
  /** Single colour, follows currentColor */
  | "mono"
  /** Outline only, follows currentColor */
  | "line";

type SpadeProps = Omit<SVGProps<SVGSVGElement>, "fill" | "stroke"> & {
  variant?: SpadeVariant;
  /** Accessible name. Omit for decorative use (aria-hidden). */
  title?: string;
};

export function Spade({ variant = "brandmark", title, className, ...rest }: SpadeProps) {
  const paint = {
    brandmark: { fill: "var(--color-blue-tint)", stroke: "var(--color-blue)" },
    solid: { fill: "var(--color-blue)", stroke: "var(--color-blue)" },
    mono: { fill: "currentColor", stroke: "currentColor" },
    line: { fill: "none", stroke: "currentColor" },
  }[variant];

  return (
    <svg
      viewBox={SPADE_VIEWBOX}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <path
        d={SPADE_PATH}
        fill={paint.fill}
        stroke={paint.stroke}
        strokeWidth={SPADE_STROKE}
        strokeLinejoin="miter"
        strokeMiterlimit={10}
      />
    </svg>
  );
}

/*
 * Interactive spade: rests as an outline, fills solid and turns a quarter on
 * hover/focus of the nearest `.group` ancestor. The fill change carries the
 * state, so it still reads with reduced motion.
 */
export function SpadeState({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={SPADE_VIEWBOX}
      aria-hidden
      focusable="false"
      className={`transition-transform duration-(--duration-base) ease-(--ease-out) group-hover:rotate-90 group-focus-visible:rotate-90 ${className}`}
    >
      <path
        d={SPADE_PATH}
        strokeWidth={SPADE_STROKE}
        strokeLinejoin="miter"
        className="fill-transparent stroke-current transition-[fill] duration-(--duration-base) group-hover:fill-current group-focus-visible:fill-current"
      />
    </svg>
  );
}

/* Loading state: the spade steps through quarter turns, holding between steps. */
export function SpadeLoader({ label = "Loading", className = "" }: { label?: string; className?: string }) {
  return (
    <span role="status" className={`inline-flex items-center gap-15 ${className}`}>
      <svg
        viewBox={SPADE_VIEWBOX}
        aria-hidden
        focusable="false"
        className="size-[22px] text-blue motion-safe:animate-[spade-step_2.4s_var(--ease-in-out)_infinite]"
      >
        <path d={SPADE_PATH} fill="currentColor" stroke="currentColor" strokeWidth={SPADE_STROKE} strokeLinejoin="miter" />
      </svg>
      <span className="spec">{label}</span>
    </span>
  );
}
