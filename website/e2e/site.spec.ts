import { expect, test } from "@playwright/test";

const postLink = 'main a[href^="/blog/"]';

test("home, about, and blog render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "wisconic" })).toBeVisible();
  await expect(page.locator(postLink).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Timeline" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Tour" })).toHaveCount(0);

  await page.goto("/about");
  await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Tour" })).toHaveCount(0);

  await page.goto("/blog");
  await expect(page.getByRole("heading", { name: "Blog" })).toBeVisible();
  await expect(page.locator(postLink).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Tour" })).toHaveCount(0);

  await page.goto("/timeline");
  await expect(page).toHaveURL(/\/blog\/.+/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Tour" })).toHaveCount(0);
});

test("tag filtering keeps matching posts and can show every post again", async ({ page }) => {
  await page.goto("/blog");
  const allCount = await page.locator(postLink).count();
  expect(allCount).toBeGreaterThan(0);

  await page.goto("/blog?tag=underconstruction");
  await expect(page.getByRole("link", { name: "under construction" }).first()).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(await page.locator(postLink).count()).toBeGreaterThan(0);
  expect(await page.locator(postLink).count()).toBeLessThanOrEqual(allCount);

  await page.goto("/blog?tag=not-a-tag");
  await expect(page.getByRole("heading", { name: "Blog" })).toBeVisible();
  expect(await page.locator(postLink).count()).toBe(allCount);
});

test("the mobile menu opens the primary pages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
  await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "About" }).click();
  await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
});

test("blog defaults to newest first and can sort oldest first", async ({ page }) => {
  await page.goto("/blog");
  const firstPost = page.locator(postLink).first();
  const newestHref = await firstPost.getAttribute("href");
  expect(newestHref).toBeTruthy();

  await expect(page.getByRole("link", { name: "newest" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: "oldest" }).click();
  await expect(page).toHaveURL(/sort=oldest/);
  await expect(page.getByRole("link", { name: "oldest" })).toHaveAttribute("aria-current", "page");
  await expect(firstPost).not.toHaveAttribute("href", newestHref ?? "");
});

test("a post page renders from the blog list", async ({ page }) => {
  await page.goto("/blog");
  const firstPost = page.locator(postLink).first();
  const href = await firstPost.getAttribute("href");
  expect(href).toMatch(/^\/blog\/.+/);

  await firstPost.click();
  await expect(page).toHaveURL(href ?? "");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("missing posts return the not-found page", async ({ page }) => {
  const response = await page.goto("/blog/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Post not found" })).toBeVisible();
});

test("removed tour URL returns the not-found page", async ({ page }) => {
  const response = await page.goto("/tour");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("old Docusaurus URLs redirect", async ({ page }) => {
  await page.goto("/docs/hello");
  await expect(page).toHaveURL(/\/about$/);

  await page.goto("/docs/intro");
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/markdown-page");
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/my-first-markdown");
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/my-first-page");
  await expect(page).toHaveURL(/\/$/);
});

test("rss and sitemap are published", async ({ request }) => {
  const rss = await request.get("/rss.xml");
  expect(rss.ok()).toBeTruthy();
  expect(rss.headers()["content-type"]).toContain("application/rss+xml");
  const rssXml = await rss.text();
  expect(rssXml).toContain("<item>");
  expect(rssXml).toContain("/blog/");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const sitemapXml = await sitemap.text();
  expect(sitemapXml).toContain("/blog/");
  expect(sitemapXml).not.toContain("/tour");
});
