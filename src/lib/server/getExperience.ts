import type { Experience } from "$lib/types";

import matter from "gray-matter";
import * as marked from "marked";
import { dirname } from "node:path";

import { ExperienceSchema } from "$lib/zod-schemas/experience";

function sortableEndDate(endDate: Experience["endDate"]): number {
  if (endDate === "ongoing") return Number.POSITIVE_INFINITY;
  return endDate.valueOf();
}

export async function getExperience(): Promise<Experience[]> {
  const rawData: Record<string, string> = import.meta.glob(
    "$lib/assets/markdown/experience/**/*.md",
    {
      query: "?raw",
      import: "default",
      // for some reason the returned object is empty unless eager is true
      eager: true,
    },
  );

  const promises = Object.entries(rawData).map(
    async ([filename, rawMarkdown]) => {
      const matterObject = matter(rawMarkdown);
      let { content } = matterObject;
      const untrustedData = matterObject.data;

      const validated = ExperienceSchema.safeParse(untrustedData);
      if (!validated.success) {
        throw new Error(
          `experience '${filename}' did not pass data validation: ${validated.error}`,
        );
      }
      const data = validated.data;

      if ("published" in data && data.published === false) {
        return undefined;
      }

      if (dirname(filename).endsWith("hackathons")) {
        content +=
          "\n\nLike all hackathon projects, this was a collaborative effort created in a weekend.";
      }
      const description = marked.parse(content) as string;

      return { ...data, description };
    },
  );

  const results = (await Promise.all(promises)).filter(
    (experience) => experience !== undefined,
  );
  results.sort(
    (a, b) => sortableEndDate(b.endDate) - sortableEndDate(a.endDate),
  );
  return results;
}
