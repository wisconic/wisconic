import { createFileRoute } from "@tanstack/react-router";
import { getPosts } from "#/lib/content";
import { absoluteUrl } from "#/lib/seo";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "#/lib/site";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () => {
        const items = getPosts()
          .map((post) => {
            const url = absoluteUrl(`/blog/${post.slug}`);
            return `<item><title>${escapeXml(post.title)}</title><description>${escapeXml(post.description)}</description><link>${url}</link><guid>${url}</guid><pubDate>${new Date(`${post.published}T00:00:00Z`).toUTCString()}</pubDate></item>`;
          })
          .join("");

        const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(SITE_TITLE)}</title><description>${escapeXml(SITE_DESCRIPTION)}</description><link>${SITE_URL}</link>${items}</channel></rss>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
          },
        });
      },
    },
  },
});
