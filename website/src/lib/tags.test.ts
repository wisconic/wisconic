import { describe, expect, it } from 'vite-plus/test'
import { getTag, isPostTag, POST_TAGS } from './tags'

describe('post tags', () => {
  it('recognizes the published tag ids', () => {
    expect(POST_TAGS.map((tag) => tag.id)).toEqual(['underconstruction', 'slop'])
    expect(isPostTag('slop')).toBe(true)
    expect(isPostTag('finished')).toBe(false)
  })

  it('returns metadata for a known tag', () => {
    expect(getTag('underconstruction')?.label).toBe('under construction')
  })
})
