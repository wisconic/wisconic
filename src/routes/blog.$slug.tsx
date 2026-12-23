import { createFileRoute, notFound } from '@tanstack/react-router'
import { Markdown } from '#/components/Markdown'
import { TagBadge } from '#/components/TagBadge'
import { formatDate, getPost } from '#/lib/content'
import { SITE_TITLE, SITE_URL } from '#/lib/site'

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => {
    const post = getPost(params.slug)
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData, params }) => ({
    links: [{ rel: 'canonical', href: `${SITE_URL}/blog/${params.slug}` }],
    meta: [
      { title: `${loaderData?.title ?? 'Post'} | ${SITE_TITLE}` },
      { name: 'description', content: loaderData?.description ?? '' },
    ],
  }),
  component: BlogPost,
})

function BlogPost() {
  const post = Route.useLoaderData()

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-5 sm:py-14">
      <article>
        <p className="m-0 text-sm text-[var(--muted)]">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
        </p>
        <h1 className="mt-2 mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        {post.tags.length > 0 ? (
          <p className="tag-row mb-5">
            {post.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </p>
        ) : null}
        <Markdown content={post.content} />
      </article>
    </main>
  )
}
