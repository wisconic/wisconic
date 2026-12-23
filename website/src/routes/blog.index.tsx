import { Link, createFileRoute, stripSearchParams } from '@tanstack/react-router'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { cn } from '@/lib/utils'
import { Page } from '#/components/Page'
import { PostList } from '#/components/PostList'
import { TagLink } from '#/components/TagLink'
import { getPosts } from '#/lib/content'
import { blogSearchDefaults, blogSearchSchema } from '#/lib/search'
import { pageHead } from '#/lib/seo'
import { SITE_DESCRIPTION } from '#/lib/site'
import { POST_TAGS, getTag } from '#/lib/tags'

const filterLinkClass =
  'text-sm text-muted-foreground no-underline transition-colors hover:text-foreground'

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
  const { tag, sort } = Route.useSearch()
  const posts = Route.useLoaderData()
  const activeTag = tag ? getTag(tag) : undefined

  return (
    <Page>
      <h1 className="mt-0 mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Blog
      </h1>
      <p className="mt-0 mb-3 text-muted-foreground">
        {activeTag ? activeTag.blurb : 'Notes, drafts, and the occasional finished piece.'}
      </p>
      <div className="mb-8 flex flex-col gap-3">
        <nav aria-label="Post tags" className="flex flex-wrap gap-x-4 gap-y-2">
          <Link
            to="/blog"
            search={(prev) => ({ ...prev, tag: undefined })}
            className={cn(filterLinkClass, !tag && 'text-foreground')}
            activeOptions={{ includeSearch: true, explicitUndefined: true }}
            aria-current={!tag ? 'page' : false}
          >
            all
          </Link>
          {POST_TAGS.map((item) => (
            <TagLink key={item.id} tag={item.id} active={tag === item.id} />
          ))}
        </nav>
        <nav aria-label="Sort posts" className="flex flex-wrap gap-x-4 gap-y-2">
          <Link
            to="/blog"
            search={(prev) => ({ ...prev, sort: 'newest' })}
            className={cn(filterLinkClass, sort === 'newest' && 'text-foreground')}
            aria-current={sort === 'newest' ? 'page' : false}
          >
            newest
          </Link>
          <Link
            to="/blog"
            search={(prev) => ({ ...prev, sort: 'oldest' })}
            className={cn(filterLinkClass, sort === 'oldest' && 'text-foreground')}
            aria-current={sort === 'oldest' ? 'page' : false}
          >
            oldest
          </Link>
        </nav>
      </div>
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
    </Page>
  )
}
