import { createFileRoute } from "@tanstack/react-router";
import { getPosts } from "#/lib/content";
import { absoluteUrl } from "#/lib/seo";

function urlEntry(path: string, lastmod?: string) {
  const loc = absoluteUrl(path);
  return lastmod
    ? `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
    : `<url><loc>${loc}</loc></url>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const posts = getPosts()
          .map((post) => urlEntry(`/blog/${post.slug}`, post.published))
          .join("");

        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntry("/")}${urlEntry("/about")}${urlEntry("/blog")}${posts}</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
          },
        });
      },
    },
  },
});
