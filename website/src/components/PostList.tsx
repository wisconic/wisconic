import { Link } from '@tanstack/react-router'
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
    return <p className="text-[var(--muted)]">No posts in this pile yet.</p>
  }

  return (
    <ul className="m-0 list-none space-y-3 p-0 sm:space-y-4">
      {posts.map((post) => (
        <li key={post.slug} className="post-card">
          <Link
            to="/blog/$slug"
            params={{ slug: post.slug }}
            className="post-card-link text-lg font-semibold text-[var(--ink)] no-underline"
          >
            {post.title}
          </Link>
          <p className="mt-1 mb-2 text-[var(--muted)]">{post.description}</p>
          {showTags && post.tags.length > 0 ? (
            <p className="tag-row post-card-tags mt-2 mb-2">
              {post.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </p>
          ) : null}
          <time
            className="block text-sm text-[var(--muted)]"
            dateTime={post.published}
          >
            {formatDate(post.published)}
          </time>
        </li>
      ))}
    </ul>
  )
}
