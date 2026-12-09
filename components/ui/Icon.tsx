import type { SVGProps } from "react";

/*
 * Utility icons: 16-unit grid, 1.5 stroke, square caps, mitred joins.
 * Angular construction to sit beside the spade. currentColor only.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 16, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 8h11M9 4l4 4-4 4" />
  </Base>
);

export const ArrowUpRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
  </Base>
);

export const ArrowUp = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 14V3M4 7l4-4 4 4" />
  </Base>
);

export const Menu = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 5h12M2 11h12" />
  </Base>
);

export const Close = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
  </Base>
);
