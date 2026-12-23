import { z } from "zod";

export const blogSearchDefaults = {
  sort: "newest",
} as const;

export const blogSearchSchema = z.object({
  tag: z.enum(["underconstruction", "slop"]).optional().catch(undefined),
  sort: z.enum(["newest", "oldest"]).default("newest").catch("newest"),
});
