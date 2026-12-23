import { Link, createFileRoute } from '@tanstack/react-router'
import { Page } from '#/components/Page'
import { PostList } from '#/components/PostList'
import { TagBadge } from '#/components/TagBadge'
import { getPosts } from '#/lib/content'
import { pageHead } from '#/lib/seo'
import { SITE_DESCRIPTION, SITE_TAGLINE, SITE_TITLE } from '#/lib/site'
import { POST_TAGS } from '#/lib/tags'

export const Route = createFileRoute('/')({
  loader: () => getPosts(),
  head: () =>
    pageHead({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      path: '/',
    }),
  component: Home,
})

function Home() {
  const posts = Route.useLoaderData()

  return (
    <Page>
      <p className="m-0 text-sm uppercase tracking-[0.18em] text-muted-foreground">
        Coming soon-ish
      </p>
      <h1 className="mt-2 mb-3 text-3xl font-semibold tracking-tight sm:text-5xl">
        {SITE_TITLE}
      </h1>
      <p className="m-0 text-base text-muted-foreground sm:text-lg">{SITE_TAGLINE}</p>
      <p className="mt-3 mb-0">
        <Link to="/about">About</Link>
        {' · '}
        <Link to="/blog" search={{ tag: undefined }}>
          Blog
        </Link>
      </p>

      <section className="mt-10">
        <h2 className="mt-0 mb-3 text-xl font-semibold">Latest posts</h2>
        <p className="tag-row mb-4">
          {POST_TAGS.map((tag) => (
            <TagBadge key={tag.id} tag={tag.id} />
          ))}
        </p>
        <PostList posts={posts} />
      </section>
    </Page>
  )
}
