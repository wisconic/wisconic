import { Link, getRouteApi } from "@tanstack/react-router";
import { LayoutGrid } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TagBadge } from "#/components/TagBadge";
import { POST_TAGS } from "#/lib/tags";

const blogRoute = getRouteApi("/blog/");

export function BlogFilters() {
  const { tag } = blogRoute.useSearch();

  return (
    <nav aria-label="Post tags" className="flex flex-wrap gap-2">
      <Badge
        variant={tag ? "outline" : "default"}
        render={
          <Link
            to="/blog"
            search={(prev) => ({ ...prev, tag: undefined })}
            activeOptions={{ includeSearch: true, explicitUndefined: true }}
            aria-current={!tag ? "page" : false}
            aria-label="all"
            title="all"
          />
        }
      >
        <LayoutGrid data-icon="inline-start" />
        all
      </Badge>
      {POST_TAGS.map((item) => (
        <TagBadge key={item.id} tag={item.id} />
      ))}
    </nav>
  );
}
