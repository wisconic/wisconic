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
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-5 sm:py-14">
      <h1 className="mt-0 mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        {page.title}
      </h1>
      <Markdown content={page.content} />
    </main>
  )
}
