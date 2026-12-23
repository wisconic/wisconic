import { expect, test } from 'vite-plus/test'
import { renderWithRouter } from '#/test/render-route'
import type { PostTag } from '#/lib/tags'
import { PostList } from './PostList'

const posts: Array<{
  slug: string
  title: string
  description: string
  published: string
  tags: Array<PostTag>
}> = [
  {
    slug: 'overhaul',
    title: 'Lets Try This Again',
    description: 'From a Docusaurus to TanStack & and AI foundation',
    published: '2026-12-22',
    tags: ['underconstruction', 'slop'],
  },
  {
    slug: 'blogs-i-keep-open',
    title: 'Come back to these',
    description: 'TkDodo, Tanner, TanStack.',
    published: '2026-12-21',
    tags: [],
  },
]

test('lists posts with titles and dates', async () => {
  const screen = await renderWithRouter(<PostList posts={posts} />)

  await expect.element(screen.getByRole('link', { name: /Lets Try This Again/ })).toBeVisible()
  await expect.element(screen.getByRole('link', { name: /Come back to these/ })).toBeVisible()
  await expect.element(screen.getByText('Dec 22')).toBeVisible()
})

test('shows the empty state when there are no posts', async () => {
  const screen = await renderWithRouter(<PostList posts={[]} />)

  await expect.element(screen.getByText('No posts yet.')).toBeVisible()
})
