import { Link, getRouteApi } from "@tanstack/react-router";
import { ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const blogRoute = getRouteApi("/blog/");

export function BlogSort() {
  const { sort } = blogRoute.useSearch();

  return (
    <nav aria-label="Sort posts" className="flex items-center gap-1">
      <Link
        to="/blog"
        search={(prev) => ({ ...prev, sort: "newest" })}
        aria-label="newest"
        aria-current={sort === "newest" ? "page" : false}
        className={cn(
          buttonVariants({
            variant: sort === "newest" ? "default" : "ghost",
            size: "icon-sm",
          }),
        )}
      >
        <ArrowDownAZ />
      </Link>
      <Link
        to="/blog"
        search={(prev) => ({ ...prev, sort: "oldest" })}
        aria-label="oldest"
        aria-current={sort === "oldest" ? "page" : false}
        className={cn(
          buttonVariants({
            variant: sort === "oldest" ? "default" : "ghost",
            size: "icon-sm",
          }),
        )}
      >
        <ArrowUpAZ />
      </Link>
    </nav>
  );
}
