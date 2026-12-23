import { Link, createFileRoute } from '@tanstack/react-router'
import { TagBadge } from '#/components/TagBadge'
import { formatDate, getPosts } from '#/lib/content'
import { SITE_DESCRIPTION, SITE_TAGLINE, SITE_TITLE } from '#/lib/site'
import { POST_TAGS } from '#/lib/tags'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: 'description', content: SITE_DESCRIPTION },
    ],
  }),
  component: Home,
})

function Home() {
  const posts = getPosts()

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-5 sm:py-14">
      <p className="tag-row mb-4">
        {POST_TAGS.map((tag) => (
          <TagBadge key={tag.id} tag={tag.id} />
        ))}
      </p>
      <p className="m-0 text-sm uppercase tracking-[0.18em] text-[var(--muted)]">
        Coming soon-ish
      </p>
      <h1 className="mt-2 mb-3 text-3xl font-semibold tracking-tight sm:text-5xl">
        {SITE_TITLE}
      </h1>
      <p className="m-0 text-base text-[var(--muted)] sm:text-lg">{SITE_TAGLINE}</p>
      <p className="mt-3 mb-0">
        <Link to="/about">About</Link>
        {' · '}
        <Link to="/blog" search={{ tag: undefined }}>
          Blog
        </Link>
      </p>

      <section className="mt-10">
        <h2 className="mt-0 mb-3 text-xl font-semibold">Latest posts</h2>
        <ul className="m-0 list-none space-y-3 p-0 sm:space-y-4">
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
              <time
                className="block text-sm text-[var(--muted)]"
                dateTime={post.published}
              >
                {formatDate(post.published)}
              </time>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
