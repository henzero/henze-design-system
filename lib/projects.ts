import type { MediaSource, Ratio } from "@/components/media/Media";

/*
 * Project data model. Pages render from this file, so adding a project is
 * adding an entry. Everything below is PLACEHOLDER content for the design
 * system: replace titles, years, disciplines and media with real work.
 */
export type Project = {
  slug: string;
  number: string; // catalogue number, e.g. "P—001"
  title: string;
  discipline: string;
  year: number;
  client?: string;
  role?: string;
  tools?: string[];
  summary: string;
  cover: { ratio: Ratio; media: MediaSource; alt?: MediaSource };
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "project-one",
    number: "P—001",
    title: "Project One",
    discipline: "Discipline",
    year: 2026,
    summary: "One-line summary of the project and what it set out to do.",
    cover: {
      ratio: "16:9",
      media: { kind: "placeholder", note: "Featured project — hero image" },
      alt: { kind: "placeholder", note: "Alternate view, revealed on hover" },
    },
    placeholder: true,
  },
  {
    slug: "project-two",
    number: "P—002",
    title: "Project Two",
    discipline: "Discipline",
    year: 2026,
    summary: "One-line summary of the project and what it set out to do.",
    cover: { ratio: "4:5", media: { kind: "placeholder", note: "Supporting project — portrait" } },
    placeholder: true,
  },
  {
    slug: "project-three",
    number: "P—003",
    title: "Project Three",
    discipline: "Discipline",
    year: 2025,
    summary: "One-line summary of the project and what it set out to do.",
    cover: { ratio: "3:2", media: { kind: "placeholder", note: "Supporting project — landscape" } },
    placeholder: true,
  },
];
