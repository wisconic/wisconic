import { allPages, allPosts } from 'content-collections'

export function getPage(slug: string) {
  return allPages.find((page) => page.slug === slug)
}

export function getPosts() {
  return [...allPosts].sort((a, b) => b.published.localeCompare(a.published))
}

export function getPost(slug: string) {
  return allPosts.find((post) => post.slug === slug)
}

export function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
