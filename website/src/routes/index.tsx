import { createFileRoute } from '@tanstack/react-router'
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

      <section className="mt-10 flex flex-col gap-4">
        <h2 className="m-0 text-xl font-semibold">Latest posts</h2>
        <div className="flex flex-wrap gap-2">
          {POST_TAGS.map((tag) => (
            <TagBadge key={tag.id} tag={tag.id} />
          ))}
        </div>
        <PostList posts={posts} />
      </section>
    </Page>
  )
}
