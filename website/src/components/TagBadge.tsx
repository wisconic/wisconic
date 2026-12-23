import { Link, useSearch } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getTag, isPostTag, type PostTag } from "#/lib/tags";

export function TagBadge({
  tag,
  iconOnly = false,
  mark = false,
}: {
  tag: PostTag;
  iconOnly?: boolean;
  mark?: boolean;
}) {
  const meta = getTag(tag);
  const search = useSearch({ strict: false });
  const active = isPostTag(search.tag) && search.tag === tag;

  if (!meta) return null;

  const Icon = meta.icon;

  return (
    <Badge
      variant={active ? (mark ? "mark" : "default") : "outline"}
      className={cn(iconOnly && "px-1.5")}
      render={
        <Link
          to="/blog"
          search={(prev) => ({ ...prev, tag })}
          activeOptions={{ includeSearch: true }}
          aria-current={active ? "page" : false}
          aria-label={meta.label}
          title={meta.label}
        />
      }
    >
      <Icon data-icon={iconOnly ? undefined : "inline-start"} />
      {iconOnly ? null : meta.shortLabel}
    </Badge>
  );
}
