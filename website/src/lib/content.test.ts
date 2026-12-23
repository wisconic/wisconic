import { describe, expect, it } from 'vite-plus/test'
import { formatDate, formatShortDate, getPost, getPosts } from './content'

describe('content helpers', () => {
  it('sorts posts newest first by default', () => {
    const posts = getPosts()
    expect(posts.map((post) => post.slug)).toEqual(['overhaul', 'blogs-i-keep-open'])
  })

  it('filters by tag and can sort oldest first', () => {
    expect(getPosts('slop').map((post) => post.slug)).toEqual(['overhaul'])
    expect(getPosts(undefined, 'oldest').map((post) => post.slug)).toEqual([
      'blogs-i-keep-open',
      'overhaul',
    ])
  })

  it('finds a post by slug and formats dates', () => {
    expect(getPost('overhaul')?.title).toBe('Lets Try This Again')
    expect(formatDate('2026-12-22')).toBe('December 22, 2026')
    expect(formatShortDate('2026-12-22')).toBe('Dec 22')
  })
})
