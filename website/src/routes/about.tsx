import { createFileRoute, notFound } from '@tanstack/react-router'
import { Markdown } from '#/components/Markdown'
import { Page } from '#/components/Page'
import { getPage } from '#/lib/content'
import { pageHead } from '#/lib/seo'

export const Route = createFileRoute('/about')({
  loader: () => {
    const page = getPage('about')
    if (!page) throw notFound()
    return page
  },
  head: ({ loaderData }) =>
    pageHead({
      title: loaderData?.title ?? 'About',
      description: loaderData?.description ?? '',
      path: '/about',
    }),
  component: AboutPage,
})

function AboutPage() {
  const page = Route.useLoaderData()

  return (
    <Page>
      <h1 className="mt-0 mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        {page.title}
      </h1>
      <Markdown content={page.content} />
    </Page>
  )
}
