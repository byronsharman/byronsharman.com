import * as zod from "zod";

export const ExperienceSchema = zod.strictObject({
  // required
  type: zod.enum(["project", "employment"]),
  name: zod.string(),
  endDate: zod.xor([zod.instanceof(Date), zod.literal("ongoing")]),
  startDate: zod.instanceof(Date),

  // optional
  parenthetical: zod.string().optional(),
  published: zod.boolean().optional(),
  languages: zod.array(zod.string().nonempty()).optional(),
  // the zod.url() builtin is too strict because we want to allow relative URLs
  url: zod.string().optional(),
});
