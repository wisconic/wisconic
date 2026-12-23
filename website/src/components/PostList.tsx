import { Link } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { TagBadge } from '#/components/TagBadge'
import { formatDate } from '#/lib/content'
import type { PostTag } from '#/lib/tags'

type PostListItem = {
  slug: string
  title: string
  description: string
  published: string
  tags: Array<PostTag>
}

export function PostList({
  posts,
  showTags = false,
}: {
  posts: Array<PostListItem>
  showTags?: boolean
}) {
  if (posts.length === 0) {
    return (
      <Empty className="items-start p-0 text-left">
        <EmptyHeader className="items-start">
          <EmptyTitle>No posts in this pile yet.</EmptyTitle>
          <EmptyDescription>
            Check back when something new lands here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0 sm:gap-4">
      {posts.map((post) => (
        <li key={post.slug}>
          <Card className="post-card">
            <CardHeader>
              <CardTitle>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="post-card-link text-foreground no-underline"
                >
                  {post.title}
                </Link>
              </CardTitle>
              <CardDescription>{post.description}</CardDescription>
            </CardHeader>
            {showTags && post.tags.length > 0 ? (
              <CardContent>
                <p className="tag-row post-card-tags m-0">
                  {post.tags.map((tag) => (
                    <TagBadge key={tag} tag={tag} />
                  ))}
                </p>
              </CardContent>
            ) : null}
            <CardFooter>
              <time
                className="text-sm text-muted-foreground"
                dateTime={post.published}
              >
                {formatDate(post.published)}
              </time>
            </CardFooter>
          </Card>
        </li>
      ))}
    </ul>
  )
}
