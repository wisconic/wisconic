import { createFileRoute } from '@tanstack/react-router'
import { Page } from '#/components/Page'
import { PostList } from '#/components/PostList'
import { getPosts } from '#/lib/content'
import { pageHead } from '#/lib/seo'
import { SITE_DESCRIPTION, SITE_TITLE } from '#/lib/site'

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
      <h1 className="mt-0 mb-8 text-3xl font-semibold tracking-tight sm:text-5xl">
        {SITE_TITLE}
      </h1>
      <PostList posts={posts} />
    </Page>
  )
}
