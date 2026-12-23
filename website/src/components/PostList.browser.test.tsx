import { expect, test } from "vite-plus/test";
import { renderWithRouter } from "#/test/render-route";
import type { PostTag } from "#/lib/tags";
import { PostList } from "./PostList";

const posts: Array<{
  slug: string;
  title: string;
  description: string;
  published: string;
  tags: Array<PostTag>;
}> = [
  {
    slug: "first-post",
    title: "First post",
    description: "A short summary for the first fixture.",
    published: "2026-02-02",
    tags: ["slop"],
  },
  {
    slug: "second-post",
    title: "Second post",
    description: "A short summary for the second fixture.",
    published: "2026-01-01",
    tags: [],
  },
];

test("lists posts with titles and dates", async () => {
  const screen = await renderWithRouter(<PostList posts={posts} />);

  await expect.element(screen.getByRole("link", { name: /First post/ })).toBeVisible();
  await expect.element(screen.getByRole("link", { name: /Second post/ })).toBeVisible();
  await expect.element(screen.getByText("Feb 2")).toBeVisible();
});

test("shows the empty state when there are no posts", async () => {
  const screen = await renderWithRouter(<PostList posts={[]} />);

  await expect.element(screen.getByText("No posts yet.")).toBeVisible();
});
