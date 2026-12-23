import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { BlogFilters } from '#/components/BlogFilters'
import { BlogSort } from '#/components/BlogSort'
import { Page } from '#/components/Page'
import { PostList } from '#/components/PostList'
import { getPosts } from '#/lib/content'
import { blogSearchDefaults, blogSearchSchema } from '#/lib/search'
import { pageHead } from '#/lib/seo'
import { SITE_DESCRIPTION } from '#/lib/site'
import { getTag } from '#/lib/tags'

export const Route = createFileRoute('/blog/')({
  validateSearch: blogSearchSchema,
  search: {
    middlewares: [stripSearchParams(blogSearchDefaults)],
  },
  loaderDeps: ({ search }) => ({ tag: search.tag, sort: search.sort }),
  loader: ({ deps }) => getPosts(deps.tag, deps.sort),
  head: ({ match }) => {
    const tag = match.search.tag
    return pageHead({
      title: tag ? `Blog · ${getTag(tag)?.label ?? tag}` : 'Blog',
      description: SITE_DESCRIPTION,
      path: tag ? `/blog?tag=${tag}` : '/blog',
    })
  },
  component: BlogIndex,
})

function BlogIndex() {
  const { tag } = Route.useSearch()
  const posts = Route.useLoaderData()

  return (
    <Page>
      <h1 className="mt-0 mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        Blog
      </h1>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <BlogFilters />
        <BlogSort />
      </div>
      {posts.length === 0 && tag ? (
        <Empty className="items-start p-0 text-left">
          <EmptyHeader className="items-start">
            <EmptyTitle>Nothing here yet</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <PostList posts={posts} />
      )}
    </Page>
  )
}
