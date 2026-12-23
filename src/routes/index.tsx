import { Link, createFileRoute } from '@tanstack/react-router'
import { formatDate, getPosts } from '#/lib/content'
import { SITE_DESCRIPTION, SITE_TAGLINE, SITE_TITLE } from '#/lib/site'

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
    <main className="mx-auto w-full max-w-2xl px-5 py-14">
      <p className="m-0 text-sm uppercase tracking-[0.18em] text-[var(--muted)]">
        Wisconic
      </p>
      <h1 className="mt-3 mb-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        {SITE_TITLE}
      </h1>
      <p className="mt-0 text-lg text-[var(--muted)]">{SITE_TAGLINE}</p>
      <p className="text-[var(--muted)]">
        Proud Cheesehead. This is a small personal site: Markdown files,
        server-rendered with TanStack Start.
      </p>
      <p>
        <Link to="/about">About</Link>
        {' · '}
        <Link to="/blog">Blog</Link>
      </p>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">Latest posts</h2>
        <ul className="m-0 list-none space-y-4 p-0">
          {posts.map((post) => (
            <li key={post.slug} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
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
      </section>
    </main>
  )
}
