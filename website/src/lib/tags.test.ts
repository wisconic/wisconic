import { describe, expect, it } from "vite-plus/test";
import { getTag, isPostTag, POST_TAGS } from "./tags";

describe("post tags", () => {
  it("accepts every published tag id and rejects unknown values", () => {
    for (const tag of POST_TAGS) {
      expect(isPostTag(tag.id)).toBe(true);
      expect(getTag(tag.id)).toEqual(tag);
    }

    expect(isPostTag("not-a-tag")).toBe(false);
    expect(isPostTag(undefined)).toBe(false);
  });
});
