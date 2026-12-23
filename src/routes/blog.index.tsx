import { Link, createFileRoute } from '@tanstack/react-router'
import { TagBadge } from '#/components/TagBadge'
import { formatDate, getPosts } from '#/lib/content'
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '#/lib/site'
import { POST_TAGS, getTag, isPostTag } from '#/lib/tags'

export const Route = createFileRoute('/blog/')({
  validateSearch: (search: Record<string, unknown>) => ({
    tag: isPostTag(search.tag) ? search.tag : undefined,
  }),
  head: () => ({
    links: [{ rel: 'canonical', href: `${SITE_URL}/blog` }],
    meta: [
      { title: `Blog | ${SITE_TITLE}` },
      { name: 'description', content: SITE_DESCRIPTION },
    ],
  }),
  component: BlogIndex,
})

function BlogIndex() {
  const { tag } = Route.useSearch()
  const posts = getPosts(tag)
  const activeTag = tag ? getTag(tag) : undefined

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-5 sm:py-14">
      <h1 className="mt-0 mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">Blog</h1>
      <p className="mt-0 mb-3 text-[var(--muted)]">
        {activeTag
          ? `Filtered to ${activeTag.emoji} ${activeTag.label}.`
          : 'Loose notes. Some of them might even be finished.'}
      </p>
      <p className="tag-row mb-5">
        <Link
          to="/blog"
          search={{ tag: undefined }}
          className={tag ? 'tag-badge' : 'tag-badge is-active'}
          activeOptions={{ includeSearch: true, explicitUndefined: true }}
          aria-current={!tag ? 'page' : false}
        >
          all
        </Link>
        {POST_TAGS.map((item) => (
          <TagBadge key={item.id} tag={item.id} active={tag === item.id} />
        ))}
      </p>
      {posts.length === 0 ? (
        <p className="text-[var(--muted)]">No posts in this pile yet.</p>
      ) : (
        <ul className="mt-6 list-none space-y-3 p-0 sm:mt-8 sm:space-y-4">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3 sm:p-4"
            >
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="text-lg font-semibold text-[var(--ink)] no-underline"
              >
                {post.title}
              </Link>
              <p className="mt-1 mb-2 text-[var(--muted)]">{post.description}</p>
              <p className="tag-row mt-2 mb-2">
                {post.tags.map((postTag) => (
                  <TagBadge key={postTag} tag={postTag} />
                ))}
              </p>
              <time
                className="block text-sm text-[var(--muted)]"
                dateTime={post.published}
              >
                {formatDate(post.published)}
              </time>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
