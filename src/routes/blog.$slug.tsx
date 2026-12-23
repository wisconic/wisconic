import { createFileRoute, notFound } from '@tanstack/react-router'
import { Markdown } from '#/components/Markdown'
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
    <main className="mx-auto w-full max-w-2xl px-5 py-14">
      <article>
        <p className="m-0 text-sm text-[var(--muted)]">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
        </p>
        <h1 className="mt-2 mb-6 text-4xl font-semibold tracking-tight">
          {post.title}
        </h1>
        <Markdown content={post.content} />
      </article>
    </main>
  )
}
