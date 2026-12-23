import { Link, createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Page } from '#/components/Page'
import { PostList } from '#/components/PostList'
import { TagBadge } from '#/components/TagBadge'
import { getPosts } from '#/lib/content'
import { blogSearchSchema } from '#/lib/search'
import { pageHead } from '#/lib/seo'
import { SITE_DESCRIPTION } from '#/lib/site'
import { POST_TAGS, getTag } from '#/lib/tags'

export const Route = createFileRoute('/blog/')({
  validateSearch: blogSearchSchema,
  loaderDeps: ({ search }) => ({ tag: search.tag }),
  loader: ({ deps }) => getPosts(deps.tag),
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
  const activeTag = tag ? getTag(tag) : undefined

  return (
    <Page>
      <h1 className="mt-0 mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Blog
      </h1>
      <p className="mt-0 mb-3 text-muted-foreground">
        {activeTag
          ? activeTag.blurb
          : 'Loose notes. Some of them might even be finished.'}
      </p>
      <div className="mb-5 flex flex-wrap gap-2">
        <Badge
          variant={tag ? 'outline' : 'default'}
          render={
            <Link
              to="/blog"
              search={{ tag: undefined }}
              activeOptions={{ includeSearch: true, explicitUndefined: true }}
              aria-current={!tag ? 'page' : false}
            />
          }
        >
          all
        </Badge>
        {POST_TAGS.map((item) => (
          <TagBadge key={item.id} tag={item.id} active={tag === item.id} />
        ))}
      </div>
      <div className="mt-6 sm:mt-8">
        {posts.length === 0 && tag ? (
          <Empty className="items-start p-0 text-left">
            <EmptyHeader className="items-start">
              <EmptyTitle>Nothing tagged here yet</EmptyTitle>
              <EmptyDescription>
                No posts in this pile yet. Try{' '}
                <a href="https://tkdodo.eu/blog">TkDodo</a>,{' '}
                <a href="https://tannerlinsley.com/">Tanner Linsley</a>, or{' '}
                <a href="https://tanstack.com/blog">TanStack</a>.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <PostList posts={posts} showTags />
        )}
      </div>
    </Page>
  )
}
