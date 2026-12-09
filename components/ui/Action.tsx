import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./Icon";

/*
 * ActionKey — the HENZE primary action. A label cell and a square arrow
 * cell joined by a 1px seam, like a key on a hardware panel. On hover or
 * focus the arrow cell switches to HENZE Blue and the arrow advances.
 */

type Tone = "ink" | "blue" | "outline" | "inverse";

const toneClass: Record<Tone, { root: string; key: string }> = {
  ink: {
    root: "bg-ink text-white border-ink",
    key: "border-white/25 group-hover:bg-blue group-focus-visible:bg-blue",
  },
  blue: {
    root: "bg-blue text-white border-blue",
    key: "border-white/30 group-hover:bg-ink group-focus-visible:bg-ink",
  },
  outline: {
    root: "bg-transparent text-ink border-ink",
    key: "border-ink group-hover:bg-blue group-hover:text-white group-hover:border-blue group-focus-visible:bg-blue group-focus-visible:text-white",
  },
  inverse: {
    root: "bg-white text-ink border-white",
    key: "border-ink/15 group-hover:bg-blue group-hover:text-white group-focus-visible:bg-blue group-focus-visible:text-white",
  },
};

type ActionKeyProps = {
  children: ReactNode;
  tone?: Tone;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "className" | "children">;

export function ActionKey({ children, tone = "ink", external, className = "", ...link }: ActionKeyProps) {
  const t = toneClass[tone];
  const Arrow = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      {...link}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`group inline-flex h-[52px] items-stretch border font-medium text-small tracking-[0.02em] uppercase transition-colors duration-(--duration-fast) ${t.root} ${className}`}
    >
      <span className="flex items-center px-22">{children}</span>
      <span
        className={`flex w-[52px] shrink-0 items-center justify-center border-l transition-colors duration-(--duration-fast) ${t.key}`}
      >
        <Arrow className="transition-transform duration-(--duration-base) ease-(--ease-out) group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px]" />
      </span>
    </Link>
  );
}

/* ActionKey rendered as a <button>, same anatomy. */
export function ActionButton({
  children,
  tone = "ink",
  className = "",
  ...rest
}: { children: ReactNode; tone?: Tone; className?: string } & Omit<ComponentProps<"button">, "className" | "children">) {
  const t = toneClass[tone];
  return (
    <button
      type="button"
      {...rest}
      className={`group inline-flex h-[52px] cursor-pointer items-stretch border font-medium text-small tracking-[0.02em] uppercase transition-colors duration-(--duration-fast) disabled:cursor-not-allowed disabled:border-rule disabled:bg-transparent disabled:text-muted ${t.root} ${className}`}
    >
      <span className="flex items-center px-22">{children}</span>
      <span
        className={`flex w-[52px] shrink-0 items-center justify-center border-l transition-colors duration-(--duration-fast) group-disabled:border-rule group-disabled:bg-transparent group-disabled:text-muted ${t.key}`}
      >
        <ArrowRight className="transition-transform duration-(--duration-base) ease-(--ease-out) group-hover:translate-x-[3px] group-disabled:translate-x-0" />
      </span>
    </button>
  );
}

/* TextLink — inline navigation. Underline draws in; optional trailing arrow. */
export function TextLink({
  children,
  arrow = false,
  external,
  className = "",
  ...link
}: {
  children: ReactNode;
  arrow?: boolean;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const Arrow = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      {...link}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`group inline-flex items-center gap-[0.4em] ${className}`}
    >
      <span className="link-draw">{children}</span>
      {arrow || external ? (
        <Arrow
          size={14}
          className="text-blue transition-transform duration-(--duration-base) ease-(--ease-out) group-hover:translate-x-[2px]"
        />
      ) : null}
    </Link>
  );
}
