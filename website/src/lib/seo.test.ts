import { describe, expect, it } from "vite-plus/test";
import { absoluteUrl, pageHead } from "./seo";
import { SITE_TITLE, SITE_URL } from "./site";

describe("seo helpers", () => {
  it("builds the site root without a trailing path", () => {
    expect(absoluteUrl("/")).toBe(SITE_URL);
    expect(absoluteUrl("/about")).toBe(`${SITE_URL}/about`);
  });

  it("uses the site title alone on the home page", () => {
    const head = pageHead({ title: SITE_TITLE, path: "/" });
    expect(head.meta).toContainEqual({ title: SITE_TITLE });
    expect(head.links).toContainEqual({ rel: "canonical", href: SITE_URL });
  });

  it("suffixes nested page titles", () => {
    const head = pageHead({ title: "About", path: "/about" });
    expect(head.meta).toContainEqual({ title: `About | ${SITE_TITLE}` });
  });
});
