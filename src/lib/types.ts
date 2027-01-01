import type * as zod from "zod";
import type { Picture } from "vite-imagetools";
import type { ExperienceSchema } from "$lib/zod-schemas/experience";

type BaseBlog = {
  date: number;
  description: string;
  title: string;
};

export type BlogCardData = BaseBlog & {
  mode: "regular" | "image" | "featured";
  picture?: Picture & { alt: string };
  slug: string;
  url: string;
};

// contains all the extra fields necessary to render a full blog page
export type RenderBlog = BaseBlog & {
  absoluteUrl: string;
  html: string;
  ldjson: string;
  previewImage?: Image;
  recentBlogs: BlogCardData[];
  requiresHighlight: boolean;
};

// properties needed to draw an experience that should override properties in
// zod.infer<typeof ExperienceSchema>
type RenderExperience = {
  startDate: Date;
  endDate: Date | "ongoing";
  description: string;
  languages?: string[];
  name: string;
  url?: string;
};

export type Experience = Omit<
  zod.infer<typeof ExperienceSchema>,
  keyof RenderExperience
> &
  RenderExperience;

export type Image = {
  alt: string;
  path: string;
};
