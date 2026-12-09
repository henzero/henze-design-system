import type { Metadata } from "next";
import { Navigation, type NavItem } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionLabel, SpecList } from "@/components/layout/Section";
import { Lockup, Wordmark } from "@/components/brand/Logo";
import { Spade, SpadeLoader, SpadeState } from "@/components/brand/Spade";
import { ActionButton, ActionKey, TextLink } from "@/components/ui/Action";
import { Close } from "@/components/ui/Icon";
import { Caption, Frame, Placeholder, type Ratio } from "@/components/media/Media";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Design System",
  description: "The HENZE design system: brand, colour, type, layout, components and motion.",
  robots: { index: false },
};

const NAV: NavItem[] = [
  { href: "#brand", label: "Brand", index: "S.01" },
  { href: "#colour", label: "Colour", index: "S.02" },
  { href: "#type", label: "Type", index: "S.03" },
  { href: "#layout", label: "Layout", index: "S.04" },
  { href: "#components", label: "Parts", index: "S.05" },
  { href: "#motion", label: "Motion", index: "S.10" },
];

export default function SystemPage() {
  return (
    <div id="top">
      <Navigation items={NAV} descriptor="Design System — v0.1" />
      <main id="main">
        <Hero />
        <Brand />
        <Colour />
        <Type />
        <Layout />
        <Components />
        <Work />
        <Imagery />
        <Surfaces />
        <Motion />
      </main>
      <Footer items={NAV} colophon="Design System v0.1" />
    </div>
  );
}

/* ---------------------------------------------------------------- Hero */

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="page relative flex min-h-[calc(100svh-var(--spacing-nav))] flex-col pt-33 lg:max-h-[900px] lg:min-h-[720px]">
        <Spade
          variant="brandmark"
          className="pointer-events-none absolute top-[230px] -right-[12vw] w-[58vw] max-w-none sm:top-[33px] sm:-right-[10vw] sm:w-[50vw] lg:top-[-4%] lg:right-[-6%] lg:w-[min(44vw,640px)]"
        />
        <div className="grid-12 relative">
          <dl className="col-span-full grid grid-cols-2 gap-x-22 gap-y-15 sm:col-span-4 lg:col-span-4">
            {[
              ["System", "HENZE"],
              ["Version", "0.1 — Draft"],
              ["Date", "2026.12.08"],
              ["Status", "Brand blue pending spec"],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-ink pt-[9px]">
                <dt className="spec-micro text-muted">{k}</dt>
                <dd className="spec mt-[3px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid-12 relative mt-auto pt-96">
          <div className="col-span-full lg:col-span-7">
            <h1 id="hero-title" className="text-display font-medium">
              Design
              <br />
              System
            </h1>
            <p className="mt-33 max-w-[30rem] text-lead">
              The parts HENZE is built from: one palette, one typeface, one grid, and a small set of components that
              frame the work and stay out of its way.
            </p>
          </div>
        </div>

        <RatioBar className="relative z-10 mt-66 mb-22 bg-snowflake" />
      </div>
    </section>
  );
}

function RatioBar({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex h-[44px] border border-ink" role="img" aria-label="Colour distribution: 70% Snowflake and White, 20% Coco's Black, 10% HENZE Blue">
        <div className="spec-micro flex basis-[70%] items-center px-15">Snowflake / White — 70</div>
        <div className="spec-micro flex basis-[20%] items-center bg-ink px-15 text-white">Black — 20</div>
        <div className="spec-micro flex basis-[10%] items-center justify-center bg-blue text-white">10</div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Brand */

function Brand() {
  return (
    <Section
      id="brand"
      index="S.01"
      label="Brand"
      title="The spade is the signature. Use it exactly."
      intro="Primary lockup, logotype, brandmark and submark, rebuilt as vectors from the brand board. Proportions are measured, not approximated."
    >
      <div className="grid-12 gap-y-22">
        <figure className="col-span-full flex aspect-[16/9] items-center justify-center bg-white sm:aspect-[21/9] lg:col-span-12">
          <span className="hidden sm:block">
            <Lockup size={88} />
          </span>
          <span className="sm:hidden">
            <Lockup size={48} />
          </span>
        </figure>
        <BrandPanel label="Logotype" note="White on HENZE Blue" className="bg-blue">
          <Wordmark size={30} tone="white" />
        </BrandPanel>
        <BrandPanel label="Brandmark" note="Outline, pale fill. Light surfaces" className="bg-white">
          <Spade className="size-[96px]" title="HENZE brandmark" />
        </BrandPanel>
        <BrandPanel label="Submark" note="Solid. Dark surfaces, small sizes" className="bg-ink text-white">
          <Spade variant="solid" className="size-[64px]" title="HENZE submark" />
        </BrandPanel>
      </div>

      <div className="grid-12 mt-66 gap-y-33">
        <div className="col-span-full lg:col-span-6">
          <h3 className="text-title">Lockup geometry</h3>
          <SpecList
            className="mt-22"
            rows={[
              ["Wordmark", "Neue Regrade 600, tracking +0.12em"],
              ["Cap height", "0.463 × spade height"],
              ["Gap", "0.22 × spade width, ink to ink"],
              ["Clear space", "0.5 × spade height on every side"],
              ["Minimum", "Lockup 22px spade height. Brandmark 28px. Solid spade 12px as a UI marker"],
              ["Files", "/public/brand: lockup, lockup-reversed, logotype, brandmark, submark, spade-black, spade-white"],
            ]}
          />
        </div>
        <div className="col-span-full lg:col-span-5 lg:col-start-8">
          <h3 className="text-title">Never</h3>
          <ul className="mt-22 border-t border-rule">
            {[
              "Stretch, rotate at rest, or redraw the spade",
              "Outline brandmark below 28px: switch to the solid submark",
              "Place the spade on a photograph",
              "Repeat the spade as a pattern or a bullet",
              "Use the orange board variant or the old HENZE.MOV mark",
            ].map((t) => (
              <li key={t} className="flex gap-15 border-b border-rule py-[11px] text-small">
                <Close size={14} className="mt-[3px] shrink-0 text-blue" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function BrandPanel({
  label,
  note,
  className,
  children,
}: {
  label: string;
  note: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={`relative col-span-full flex aspect-[4/3] items-center justify-center md:col-span-4 lg:col-span-4 ${className}`}>
      {children}
      <figcaption className="spec-micro absolute right-15 bottom-15 left-15 flex flex-wrap justify-between gap-x-15 opacity-80">
        <span>{label}</span>
        <span>{note}</span>
      </figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------------- Colour */

const COLOURS = [
  { name: "Snowflake", hex: "#F2F0F0", rgb: "242 240 240", role: "Canvas. Most of every page.", cls: "bg-snowflake border border-ink", pair: "Ink on it 15.3:1" },
  { name: "Coco's Black", hex: "#1A1A1A", rgb: "26 26 26", role: "Type, rules, footer, dark bands.", cls: "bg-ink text-white", pair: "White on it 17.4:1" },
  { name: "HENZE Blue", hex: "#1440D5", rgb: "20 64 213", role: "Spade, active and focus, one feature band.", cls: "bg-blue text-white", pair: "White on it 7.7:1" },
  { name: "White", hex: "#FFFFFF", rgb: "255 255 255", role: "Image fields, reversed type.", cls: "bg-white", pair: "Ink on it 17.4:1" },
];

const SUPPORT = [
  { name: "Blue tint", hex: "#D0D9F7", role: "Spade fill. Secondary text on Blue (5.5:1)", cls: "bg-blue-tint" },
  { name: "Rule", hex: "#D9D7D7", role: "Quiet 1px structure on Snowflake", cls: "bg-rule" },
  { name: "Muted", hex: "#666464", role: "Secondary text on Snowflake (5.2:1)", cls: "bg-muted" },
  { name: "Muted dark", hex: "#9B9999", role: "Secondary text on Black (6.1:1)", cls: "bg-muted-dark" },
];

function Colour() {
  return (
    <Section
      id="colour"
      index="S.02"
      label="Colour"
      title="Four colours. Blue is a signal, not a surface."
      intro="Flat fields, hard edges, no gradients. Blue carries the spade, the active state and the focus ring, and owns at most one band per page."
    >
      <div className="grid grid-cols-2 gap-px border border-ink bg-ink lg:grid-cols-4">
        {COLOURS.map((c) => (
          <div key={c.hex} className="flex flex-col bg-snowflake">
            <div className={`aspect-[4/3] ${c.cls.replace("border border-ink", "")}`} />
            <div className="flex flex-1 flex-col gap-[6px] border-t border-ink p-15">
              <p className="font-medium">{c.name}</p>
              <p className="spec">{c.hex}</p>
              <p className="spec-micro text-muted">RGB {c.rgb}</p>
              <p className="mt-15 text-small">{c.role}</p>
              <p className="spec-micro mt-auto pt-15 text-muted">{c.pair}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="spec-micro mt-15 text-muted">
        HENZE Blue is sampled from the board artwork. The board&apos;s printed F3A712 belongs to its orange variant. Confirm the
        official value before print.
      </p>

      <div className="grid-12 mt-66 gap-y-15">
        <h3 className="col-span-full text-title lg:col-span-3">Support values</h3>
        <ul className="col-span-full grid grid-cols-1 gap-x-22 sm:grid-cols-2 lg:col-span-9">
          {SUPPORT.map((s) => (
            <li key={s.hex} className="flex items-center gap-15 border-t border-rule py-15">
              <span className={`size-[33px] shrink-0 ${s.cls}`} />
              <span className="min-w-0">
                <span className="block text-small font-medium">
                  {s.name} <span className="spec ml-[6px] font-normal text-muted">{s.hex}</span>
                </span>
                <span className="block text-small text-muted">{s.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Type */

const SCALE = [
  { role: "Display", spec: "56–120 / 0.92 / −0.04em / 500", cls: "text-display font-medium", sample: "Digital experiences." },
  { role: "Heading", spec: "34–52 / 1.04 / −0.025em / 500", cls: "text-heading", sample: "Good design is how it works." },
  { role: "Title", spec: "28 / 1.12 / −0.015em / 500", cls: "text-title font-medium", sample: "Project title, list item" },
  { role: "Lead", spec: "21 / 1.4 / 400", cls: "text-lead", sample: "Introductions and summaries. One or two sentences, set to a short measure." },
  { role: "Body", spec: "17 / 1.55 / 400 / max 68ch", cls: "text-body", sample: "Running text for case studies. Left aligned, never justified, never centred. Paragraphs are separated by space, not indents, and stay under sixty-eight characters a line so long reading stays easy." },
  { role: "Small", spec: "14 / 1.4 / 400–500", cls: "text-small", sample: "Navigation, captions, list descriptions, form labels" },
  { role: "Spec", spec: "Mono 12 / 1.4 / +0.02em / caps", cls: "spec", sample: "P—001 · 2026 · 16:9 · 2400 × 1350" },
  { role: "Spec micro", spec: "Mono 11 / 1.35 / +0.04em / caps", cls: "spec-micro", sample: "Placeholder · Figure 01" },
];

function Type() {
  return (
    <Section
      id="type"
      index="S.03"
      label="Type"
      title="One typeface does the talking. Mono only measures."
      intro="Neue Regrade carries everything people read. Geist Mono appears only where a value is counted: numbers, dates, ratios, sizes. Neue Regrade has no tabular figures; Mono does."
    >
      <div className="border-t border-ink">
        {SCALE.map((s) => (
          <div key={s.role} className="grid-12 gap-y-15 border-b border-rule py-22">
            <div className="col-span-full lg:col-span-3">
              <p className="text-small font-medium">{s.role}</p>
              <p className="spec-micro mt-[4px] text-muted">{s.spec}</p>
            </div>
            <p className={`col-span-full min-w-0 lg:col-span-9 ${s.cls} ${s.role === "Body" ? "max-w-(--container-measure)" : ""}`}>
              {s.sample}
            </p>
          </div>
        ))}
      </div>

      <div className="grid-12 mt-66 gap-y-33">
        <div className="col-span-full lg:col-span-4">
          <p className="spec text-muted">Primary</p>
          <p className="mt-15 text-[clamp(5rem,12vw,9rem)] leading-[0.85] font-medium tracking-[-0.04em]">Aa</p>
          <p className="mt-15 text-small">Neue Regrade, variable 300–800. In use: 400, 500, 600 (wordmark only).</p>
        </div>
        <div className="col-span-full lg:col-span-4">
          <p className="spec text-muted">Display slot</p>
          <p className="mt-15 font-display text-[clamp(5rem,12vw,9rem)] leading-[0.85] tracking-[-0.04em] text-muted">Aa</p>
          <p className="mt-15 text-small">
            Liebling, reserved for oversized initials and short statements. Files not supplied yet: the slot falls back to Neue
            Regrade until they are added.
          </p>
        </div>
        <div className="col-span-full lg:col-span-4">
          <p className="spec text-muted">Measure</p>
          <p className="mt-15 font-mono text-[clamp(5rem,12vw,9rem)] leading-[0.85] tracking-[-0.06em]">01</p>
          <p className="mt-15 text-small">Geist Mono 400. Uppercase, small, tabular. Never a headline, never a paragraph.</p>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Layout */

const SPACING = [
  { px: 15, use: "Inside groups: label to value, image to caption" },
  { px: 22, use: "Between related items, grid gap ≥768px" },
  { px: 33, use: "Between groups inside a section" },
  { px: 66, use: "Nav height, section padding on mobile, heading to content" },
  { px: 96, use: "Section padding on desktop" },
];

function Layout() {
  return (
    <Section
      id="layout"
      index="S.04"
      label="Layout"
      title="Measured in 15, 22, 33, 66 and 96."
      intro="Five spacing steps, a 12-column grid with a 1440px maximum, and 1px rules in place of boxes. Gutters scale from 20px to 66px with the viewport."
    >
      <div className="grid-12 gap-y-33">
        <div className="col-span-full lg:col-span-6">
          <h3 className="text-title">Spacing</h3>
          <ul className="mt-22 border-t border-ink">
            {SPACING.map((s) => (
              <li key={s.px} className="grid grid-cols-[3.5rem_96px_1fr] items-center gap-15 border-b border-rule py-15">
                <span className="spec">{s.px}</span>
                <span className="block h-[11px] bg-ink" style={{ width: s.px }} />
                <span className="text-small text-muted">{s.use}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-full lg:col-span-5 lg:col-start-8">
          <h3 className="text-title">Rules</h3>
          <ul className="mt-22 space-y-22">
            <li>
              <span className="block border-t border-ink" />
              <span className="spec mt-[8px] block text-muted">1px Ink — section starts, card spec lines</span>
            </li>
            <li>
              <span className="block border-t border-rule" />
              <span className="spec mt-[8px] block text-muted">1px Rule — rows inside a section</span>
            </li>
            <li className="surface-ink p-15">
              <span className="block border-t border-rule-dark" />
              <span className="spec mt-[8px] block text-muted-dark">1px Rule dark — on Black</span>
            </li>
          </ul>
          <p className="mt-22 text-small text-muted">No radius. No shadow. No border thicker than 1px. Hierarchy comes from scale and space.</p>
        </div>
      </div>

      <div className="mt-66">
        <h3 className="text-title">Grid</h3>
        <div className="grid-12 relative mt-22 h-[160px]" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={`relative bg-blue-tint ${i >= 4 ? "hidden md:block" : ""} ${i >= 8 ? "md:hidden lg:block" : ""}`}
            >
              <span className="spec-micro absolute top-[6px] left-[6px] text-blue">{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
        <SpecList
          className="mt-22"
          rows={[
            ["< 768", "4 columns, 15px gap, 20–35px gutter. One column of content"],
            ["768–1023", "8 columns, 22px gap. Two-up compositions"],
            ["≥ 1024", "12 columns, 22px gap, up to 66px gutter, 1440px max"],
            ["Section rail", "Columns 1–3 hold the section name and index; content starts at column 4"],
          ]}
        />
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Components */

function Components() {
  return (
    <Section
      id="components"
      index="S.05"
      label="Parts"
      title="Controls are keys, not pills."
      intro="The primary action is an ActionKey: a label and a square arrow cell joined by a 1px seam. Hover or focus lights the arrow cell blue. Text links underline from the left."
    >
      <div className="grid-12 gap-y-33">
        <div className="col-span-full lg:col-span-7">
          <div className="flex flex-wrap gap-15">
            <ActionKey href="#components">View all work</ActionKey>
            <ActionKey href="#components" tone="blue">
              Start a project
            </ActionKey>
            <ActionKey href="#components" tone="outline">
              Read case study
            </ActionKey>
            <ActionButton disabled>Unavailable</ActionButton>
          </div>
          <div className="surface-ink mt-15 flex flex-wrap gap-15 p-22">
            <ActionKey href="#components" tone="inverse">
              Get in touch
            </ActionKey>
            <ActionKey href="#components" tone="blue">
              Start a project
            </ActionKey>
          </div>
          <div className="mt-33 flex flex-wrap items-center gap-x-33 gap-y-15 text-body">
            <TextLink href="#components">Inline link</TextLink>
            <TextLink href="#components" arrow>
              See all projects
            </TextLink>
            <TextLink href="https://teenage.engineering" external>
              External link
            </TextLink>
          </div>
        </div>
        <div className="col-span-full lg:col-span-4 lg:col-start-9">
          <SpecList
            rows={[
              ["Height", "52px. Touch target ≥ 44px everywhere"],
              ["Label", "Neue Regrade 500, 14px, caps, +0.02em"],
              ["Tones", "Ink (default), Blue (one per view), Outline, Inverse on dark"],
              ["Focus", "2px Blue ring, 3px offset. White on dark and blue"],
              ["Disabled", "Rule border, muted label, no hover"],
            ]}
          />
        </div>
      </div>

      <div className="grid-12 mt-66 gap-y-33">
        <div className="col-span-full lg:col-span-3">
          <h3 className="text-title">Navigation</h3>
        </div>
        <div className="col-span-full lg:col-span-9">
          <p className="max-w-(--container-measure) text-body">
            The bar at the top of this page is the component. 66px, Snowflake, 1px rule, sticky. Lockup left, an optional
            descriptor, links right. A blue spade marks state: an outline on hover or focus, solid on the current page (on this page, the section you are reading). Under 768px the links fold into a Menu
            key that opens a full-height ruled index. Escape closes it and returns focus.
          </p>
          <SpecList
            className="mt-22"
            rows={[
              ["Site items", "Work · About · Contact"],
              ["Links", "14px, 500, caps, +0.04em. Hover: Blue + outline spade. Current: Blue + solid spade"],
              ["Mobile menu", "Heading-size links, numbered, ruled; solid submark at the foot"],
              ["Skip link", "First focusable element, Blue"],
            ]}
          />
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Work */

function Work() {
  const [feature, second, third] = projects;
  return (
    <Section
      id="work"
      index="S.06"
      label="Work"
      title="Projects sit on the page like products in a catalogue."
      intro="No card, no box. One featured project and two supporting ones in mixed ratios, each with a ruled spec line: number, title, year, discipline. Hover to see the image scale, the alternate view and the blue arrow."
    >
      <div className="grid-12 gap-y-66 lg:gap-y-96">
        <div className="col-span-full">
          <ProjectCard project={feature} size="feature" href="#work" priority />
        </div>
        <div className="col-span-full md:col-span-3 lg:col-span-4">
          <ProjectCard project={second} href="#work" />
        </div>
        <div className="col-span-full self-end md:col-span-5 lg:col-span-7 lg:col-start-6">
          <ProjectCard project={third} href="#work" />
        </div>
      </div>
      <div className="mt-66 flex flex-wrap items-center justify-between gap-22 border-t border-ink pt-22">
        <p className="spec text-muted">Placeholder projects — replace in lib/projects.ts</p>
        <ActionKey href="#work" tone="outline">
          View all work
        </ActionKey>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Imagery */

function Imagery() {
  const ratios: { r: Ratio; use: string; span: string }[] = [
    { r: "16:9", use: "Featured covers, case study heroes", span: "lg:col-span-6" },
    { r: "4:5", use: "Supporting covers, portrait detail", span: "lg:col-span-3" },
    { r: "1:1", use: "Gallery, process", span: "lg:col-span-3" },
  ];
  return (
    <Section
      id="imagery"
      index="S.07"
      label="Imagery"
      title="The work is the only rich object on the page."
      intro="Images fill their grid cells edge to edge, square, unframed. Studio light, neutral grounds, precise crops. Until real work arrives, labelled placeholders hold the exact ratio and target size."
    >
      <div className="grid-12 items-end gap-y-33">
        {ratios.map(({ r, use, span }, i) => (
          <figure key={r} className={`col-span-full md:col-span-4 ${span}`}>
            <div className="relative">
              <Frame ratio={r} media={{ kind: "placeholder", note: use }} />
            </div>
            <Caption index={`Fig. ${String(i + 1).padStart(2, "0")}`}>{use}</Caption>
          </figure>
        ))}
      </div>
      <SpecList
        className="mt-66"
        rows={[
          ["Ratios", "16:9 · 3:2 · 4:5 · 1:1 · 21:9 (full bleed)"],
          ["Format", "AVIF/WebP via next/image, 2400px long edge max"],
          ["Alt text", "Describe what the image shows and why it matters. Decorative images: empty alt"],
          ["Hover", "Scale 1.025 over 600ms; alternate image fades in on pointer devices only"],
        ]}
      />
      <figure className="mt-66 -mx-(--gutter)">
        <div className="aspect-[4/3] sm:aspect-[21/9]">
          <Placeholder ratio="21:9" note="Full bleed — case study moment" tone="ink" />
        </div>
      </figure>
    </Section>
  );
}

/* ---------------------------------------------------------------- Surfaces */

function Surfaces() {
  return (
    <>
      <section aria-labelledby="statement-title" className="surface-blue">
        <div className="page pt-66 pb-66 lg:pt-96 lg:pb-96">
          <div className="grid-12 border-t border-rule-blue pt-15 lg:pt-22">
            <SectionLabel index="S.08" label="Surface — Blue" />
            <div className="col-span-full lg:col-span-9">
              <h2 id="statement-title" className="mt-22 text-statement font-medium lg:mt-0">
                Good design isn&apos;t just how it looks. It&apos;s how it works.
              </h2>
              <p className="mt-33 max-w-(--container-measure) text-lead text-blue-tint">
                The statement band. One per page at most: large type, one short paragraph, nothing else. Sample copy from the
                brief.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="contact-title" className="surface-ink">
        <div className="page pt-66 pb-66 lg:pt-96 lg:pb-96">
          <div className="grid-12 border-t border-rule-dark pt-15 lg:pt-22">
            <SectionLabel index="S.09" label="Surface — Black" />
            <div className="col-span-full lg:col-span-9">
              <h2 id="contact-title" className="mt-22 text-statement font-medium lg:mt-0">
                Have something in mind?
                <br />
                Let&apos;s make it happen.
              </h2>
              <div className="mt-33 flex flex-wrap items-center gap-x-33 gap-y-22">
                <ActionKey href="#contact-title" tone="inverse">
                  Get in touch
                </ActionKey>
                <span className="spec text-muted-dark">Email pending confirmation</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------------------------------------------------------- Motion */

function Motion() {
  return (
    <Section
      id="motion"
      index="S.10"
      label="Motion"
      title="Motion confirms. It never performs."
      intro="Short, mechanical, one thing at a time. The spade carries state: outline at rest, solid when active. Everything respects reduced motion and still reads without it."
    >
      <div className="grid grid-cols-2 gap-px border border-ink bg-ink md:grid-cols-4">
        <MotionCell label="Rest" note="Outline">
          <Spade variant="line" className="size-[56px] text-blue" />
        </MotionCell>
        <MotionCell label="Active" note="Solid">
          <Spade variant="solid" className="size-[56px]" />
        </MotionCell>
        <a href="#motion" className="group flex aspect-square flex-col items-center justify-center bg-snowflake text-blue focus-visible:outline-offset-[-6px]">
          <SpadeState className="size-[56px]" />
          <span className="spec-micro mt-22 text-muted">Hover / focus me</span>
        </a>
        <MotionCell label="Loading" note="Quarter steps">
          <SpadeLoader />
        </MotionCell>
      </div>
      <SpecList
        className="mt-66"
        rows={[
          ["Fast 140ms", "Colour, underline. Linear"],
          ["Base 260ms", "Arrows, spade fill and turn. Expo out (0.16, 1, 0.3, 1)"],
          ["Slow 600ms", "Image scale, page and section reveals. Expo out"],
          ["Page change", "Rule for the site build: opacity 0 → 1, 260ms. No slides, no wipes. Not shown on this page"],
          ["Scroll", "Rule for the site build: reveal section headings and images once, 12px rise. Never body text, never scroll-jacked. Not shown on this page"],
          ["Reduced motion", "All durations collapse; state changes remain (colour, fill)"],
        ]}
      />
    </Section>
  );
}

function MotionCell({ label, note, children }: { label: string; note: string; children: React.ReactNode }) {
  return (
    <div className="flex aspect-square flex-col items-center justify-center bg-snowflake">
      {children}
      <span className="spec-micro mt-22 text-muted">
        {label} — {note}
      </span>
    </div>
  );
}
