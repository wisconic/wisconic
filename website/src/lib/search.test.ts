import { describe, expect, it } from "vite-plus/test";
import { POST_TAGS } from "./tags";
import { blogSearchSchema } from "./search";

describe("blogSearchSchema", () => {
  it("defaults sort to newest and leaves tag empty", () => {
    expect(blogSearchSchema.parse({})).toEqual({ sort: "newest" });
  });

  it("keeps known tags and sort values", () => {
    const tag = POST_TAGS[0].id;
    expect(blogSearchSchema.parse({ tag, sort: "oldest" })).toEqual({
      tag,
      sort: "oldest",
    });
  });

  it("drops unknown tags and invalid sort values", () => {
    expect(blogSearchSchema.parse({ tag: "not-a-tag", sort: "sideways" })).toEqual({
      sort: "newest",
    });
  });
});
