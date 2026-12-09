import { Spade, type SpadeVariant } from "./Spade";
import { WORDMARK_PATH, WORDMARK_RATIO, WORDMARK_VIEWBOX } from "./wordmark-path";

/*
 * Lockup proportions, measured from the brand board:
 *   wordmark cap height = 0.463 × spade height
 *   ink gap spade → H   = 0.22  × spade width
 *   wordmark ink width  = 5.09  × cap height (vector: 5.10)
 * The wordmark is outlined vector paths (Neue Regrade 600, +0.12em), so it
 * never renders in a fallback font. `size` is the spade height in px.
 */

type Tone = "ink" | "white";

export function Wordmark({
  size = 28,
  tone = "ink",
  title,
  className = "",
}: {
  /** Cap height in px */
  size?: number;
  tone?: Tone;
  /** Accessible name; omit when a parent already names the logo */
  title?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      width={size * WORDMARK_RATIO}
      height={size}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={`block ${tone === "white" ? "text-white" : "text-ink"} ${className}`}
    >
      {title ? <title>{title}</title> : null}
      <path d={WORDMARK_PATH} fill="currentColor" />
    </svg>
  );
}

// Spade ink sits 3.45% inside its 200-unit box; subtract it so the gap is ink to ink.
const SPADE_INSET = 0.0345;

export function Lockup({
  size = 30,
  tone = "ink",
  spade = "brandmark",
  title,
  className = "",
}: {
  size?: number;
  tone?: Tone;
  spade?: SpadeVariant;
  title?: string;
  className?: string;
}) {
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      className={`inline-flex items-center ${className}`}
      style={{ height: size }}
    >
      <Spade variant={spade} style={{ width: size, height: size }} />
      <span style={{ marginLeft: size * (0.22 - SPADE_INSET) }}>
        <Wordmark size={size * 0.463} tone={tone} />
      </span>
    </span>
  );
}
