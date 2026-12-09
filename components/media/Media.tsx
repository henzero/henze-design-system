import Image from "next/image";

/*
 * Image ratios used across HENZE. Every frame reserves its box before the
 * image loads, so nothing shifts.
 */
export const RATIOS = {
  "16:9": "aspect-[16/9]",
  "3:2": "aspect-[3/2]",
  "4:5": "aspect-[4/5]",
  "1:1": "aspect-square",
  "21:9": "aspect-[21/9]",
} as const;
export type Ratio = keyof typeof RATIOS;

export type MediaSource =
  | { kind: "image"; src: string; alt: string }
  | { kind: "placeholder"; note?: string };

/*
 * Placeholder: a labelled white field with registration marks. Used until
 * real project imagery exists. It states its own ratio and target size so
 * the replacement asset can be produced to spec.
 */
export function Placeholder({
  ratio,
  note,
  tone = "white",
  className = "",
}: {
  ratio: Ratio;
  note?: string;
  tone?: "white" | "ink";
  className?: string;
}) {
  const target = { "16:9": "2400 × 1350", "3:2": "2400 × 1600", "4:5": "1600 × 2000", "1:1": "2000 × 2000", "21:9": "2940 × 1260" }[ratio];
  const ink = tone === "ink";
  return (
    <div
      role="img"
      aria-label={`Placeholder image, ratio ${ratio}${note ? `: ${note}` : ""}`}
      className={`relative h-full w-full ${ink ? "bg-ink text-muted-dark" : "bg-white text-muted"} ${className}`}
    >
      <Marks />
      <div className="spec-micro absolute top-15 left-15">Placeholder</div>
      <div className="spec-micro absolute top-15 right-15">{ratio}</div>
      <div className="spec-micro absolute right-15 bottom-15 left-15 flex justify-between gap-15">
        <span className="min-w-0 truncate">{note ?? "Project image"}</span>
        <span className="shrink-0">{target} px</span>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 22 22" className={`size-[22px] ${ink ? "text-rule-dark" : "text-rule"}`} aria-hidden>
          <path d="M11 0v22M0 11h22" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}

function Marks() {
  const m = "absolute size-[9px] border-current";
  return (
    <>
      <span className={`${m} top-[6px] left-[6px] border-t border-l`} />
      <span className={`${m} top-[6px] right-[6px] border-t border-r`} />
      <span className={`${m} bottom-[6px] left-[6px] border-b border-l`} />
      <span className={`${m} right-[6px] bottom-[6px] border-b border-r`} />
    </>
  );
}

/* Frame: the one image container. Square, unframed, ratio-locked. */
export function Frame({
  ratio,
  media,
  alt,
  sizes = "(min-width: 1024px) 66vw, 100vw",
  priority = false,
  className = "",
}: {
  ratio: Ratio;
  media: MediaSource;
  /** Optional hover image (desktop pointer only) */
  alt?: MediaSource;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-white ${RATIOS[ratio]} ${className}`}>
      <div className="absolute inset-0 transition-transform duration-(--duration-slow) ease-(--ease-out) group-hover:scale-[1.025]">
        <Fill source={media} ratio={ratio} sizes={sizes} priority={priority} />
        {alt ? (
          <div className="absolute inset-0 opacity-0 transition-opacity duration-(--duration-base) ease-linear [@media(hover:hover)]:group-hover:opacity-100">
            <Fill source={alt} ratio={ratio} sizes={sizes} tone="ink" />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Fill({
  source,
  ratio,
  sizes,
  priority,
  tone,
}: {
  source: MediaSource;
  ratio: Ratio;
  sizes: string;
  priority?: boolean;
  tone?: "white" | "ink";
}) {
  if (source.kind === "placeholder") return <Placeholder ratio={ratio} note={source.note} tone={tone} />;
  return <Image src={source.src} alt={source.alt} fill sizes={sizes} priority={priority} className="object-cover" />;
}

/* Caption: figure number + text, mono, under the image. */
export function Caption({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <figcaption className="mt-15 flex gap-15 text-small text-(--surface-muted,var(--color-muted))">
      <span className="spec shrink-0 pt-[2px]">{index}</span>
      <span>{children}</span>
    </figcaption>
  );
}
