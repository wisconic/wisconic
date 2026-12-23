import { allPages, allPosts } from "content-collections";
import type { PostTag } from "#/lib/tags";

export function getPage(slug: string) {
  return allPages.find((page) => page.slug === slug);
}

export type PostSort = "newest" | "oldest";

export function getPosts(tag?: PostTag, sort: PostSort = "newest") {
  return [...allPosts]
    .filter((post) => (tag ? post.tags.includes(tag) : true))
    .sort((a, b) =>
      sort === "oldest"
        ? a.published.localeCompare(b.published)
        : b.published.localeCompare(a.published),
    );
}

export function getPost(slug: string) {
  return allPosts.find((post) => post.slug === slug);
}

export function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatShortDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
