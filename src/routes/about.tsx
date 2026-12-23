import { createFileRoute, notFound } from '@tanstack/react-router'
import { Markdown } from '#/components/Markdown'
import { getPage } from '#/lib/content'
import { SITE_TITLE } from '#/lib/site'

export const Route = createFileRoute('/about')({
  loader: () => {
    const page = getPage('about')
    if (!page) throw notFound()
    return page
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'About'} | ${SITE_TITLE}` },
      { name: 'description', content: loaderData?.description ?? '' },
    ],
  }),
  component: AboutPage,
})

function AboutPage() {
  const page = Route.useLoaderData()

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-14">
      <h1 className="mt-0 mb-6 text-4xl font-semibold tracking-tight">
        {page.title}
      </h1>
      <Markdown content={page.content} />
    </main>
  )
}
