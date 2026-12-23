import { Link } from '@tanstack/react-router'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Empty, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { TagBadge } from '#/components/TagBadge'
import { formatShortDate } from '#/lib/content'
import type { PostTag } from '#/lib/tags'

type PostListItem = {
  slug: string
  title: string
  description: string
  published: string
  tags: Array<PostTag>
}

export function PostList({ posts }: { posts: Array<PostListItem> }) {
  if (posts.length === 0) {
    return (
      <Empty className="items-start p-0 text-left">
        <EmptyHeader className="items-start">
          <EmptyTitle>No posts yet.</EmptyTitle>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {posts.map((post) => (
        <li key={post.slug}>
          <Card size="sm">
            <CardHeader>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="text-foreground no-underline hover:underline"
              >
                <CardTitle>{post.title}</CardTitle>
                <CardDescription className="truncate">
                  {post.description}
                </CardDescription>
              </Link>
              <div className="flex items-center justify-between gap-2">
                <time
                  className="text-xs text-muted-foreground"
                  dateTime={post.published}
                >
                  {formatShortDate(post.published)}
                </time>
                {post.tags.length > 0 ? (
                  <div className="flex flex-wrap justify-end gap-1">
                    {post.tags.map((tag) => (
                      <TagBadge key={tag} tag={tag} iconOnly mark />
                    ))}
                  </div>
                ) : null}
              </div>
            </CardHeader>
          </Card>
        </li>
      ))}
    </ul>
  )
}
