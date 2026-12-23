import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Markdown } from '#/components/Markdown'
import { Page } from '#/components/Page'
import { TagLink } from '#/components/TagLink'
import { formatDate, getPost } from '#/lib/content'
import { pageHead } from '#/lib/seo'

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => {
    const post = getPost(params.slug)
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData, params }) =>
    pageHead({
      title: loaderData?.title ?? 'Post not found',
      description: loaderData?.description ?? '',
      path: `/blog/${params.slug}`,
      type: 'article',
    }),
  notFoundComponent: MissingPost,
  component: BlogPost,
})

function MissingPost() {
  const { slug } = Route.useParams()

  return (
    <Page>
      <h1 className="mt-0 mb-3 text-3xl font-semibold tracking-tight">
        Post not found
      </h1>
      <p className="text-muted-foreground">
        There is no post named {slug}.{' '}
        <Link to="/blog" search={{ tag: undefined, sort: 'newest' }}>
          Back to the blog
        </Link>
      </p>
    </Page>
  )
}

function BlogPost() {
  const post = Route.useLoaderData()

  return (
    <Page>
      <article>
        <p className="m-0 text-sm text-muted-foreground">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
        </p>
        <h1 className="mt-2 mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        {post.tags.length > 0 ? (
          <div className="mb-5 flex flex-wrap gap-x-3 gap-y-1">
            {post.tags.map((tag) => (
              <TagLink key={tag} tag={tag} />
            ))}
          </div>
        ) : null}
        <Markdown content={post.content} />
      </article>
    </Page>
  )
}
