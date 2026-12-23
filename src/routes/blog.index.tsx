import { Link, createFileRoute } from '@tanstack/react-router'
import { formatDate, getPosts } from '#/lib/content'
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '#/lib/site'

export const Route = createFileRoute('/blog/')({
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
  const posts = getPosts()

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-14">
      <h1 className="mt-0 mb-3 text-4xl font-semibold tracking-tight">Blog</h1>
      <p className="mt-0 text-[var(--muted)]">
        Notes, mostly unfinished, written in Markdown.
      </p>
      <ul className="mt-8 list-none space-y-4 p-0">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4"
          >
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="text-lg font-semibold text-[var(--ink)] no-underline"
            >
              {post.title}
            </Link>
            <p className="mt-1 mb-2 text-[var(--muted)]">{post.description}</p>
            <time className="text-sm text-[var(--muted)]" dateTime={post.published}>
              {formatDate(post.published)}
            </time>
          </li>
        ))}
      </ul>
    </main>
  )
}
