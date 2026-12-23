import { describe, expect, it, vi } from "vite-plus/test";

vi.mock("content-collections", () => ({
  allPages: [
    {
      slug: "example-page",
      title: "Example page",
      description: "A page fixture.",
      content: "Page body.",
    },
  ],
  allPosts: [
    {
      slug: "newer-post",
      title: "Newer post",
      description: "Published later.",
      published: "2026-02-02",
      tags: ["slop"],
      content: "Newer body.",
    },
    {
      slug: "older-post",
      title: "Older post",
      description: "Published earlier.",
      published: "2026-01-01",
      tags: [],
      content: "Older body.",
    },
  ],
}));

import { formatDate, formatShortDate, getPage, getPost, getPosts } from "./content";

describe("content helpers", () => {
  it("sorts posts newest first by default", () => {
    expect(getPosts().map((post) => post.slug)).toEqual(["newer-post", "older-post"]);
  });

  it("filters by tag and can sort oldest first", () => {
    expect(getPosts("slop").map((post) => post.slug)).toEqual(["newer-post"]);
    expect(getPosts(undefined, "oldest").map((post) => post.slug)).toEqual([
      "older-post",
      "newer-post",
    ]);
  });

  it("finds pages and posts by slug and formats dates", () => {
    expect(getPage("example-page")?.title).toBe("Example page");
    expect(getPost("newer-post")?.title).toBe("Newer post");
    expect(getPost("missing-post")).toBeUndefined();
    expect(formatDate("2026-02-02")).toBe("February 2, 2026");
    expect(formatShortDate("2026-02-02")).toBe("Feb 2");
  });
});
