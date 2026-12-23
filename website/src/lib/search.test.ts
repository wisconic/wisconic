import { describe, expect, it } from 'vite-plus/test'
import { blogSearchSchema } from './search'

describe('blogSearchSchema', () => {
  it('defaults sort to newest and leaves tag empty', () => {
    expect(blogSearchSchema.parse({})).toEqual({ sort: 'newest' })
  })

  it('keeps known tags and sort values', () => {
    expect(blogSearchSchema.parse({ tag: 'slop', sort: 'oldest' })).toEqual({
      tag: 'slop',
      sort: 'oldest',
    })
  })

  it('drops unknown tags and invalid sort values', () => {
    expect(blogSearchSchema.parse({ tag: 'finished', sort: 'sideways' })).toEqual({
      sort: 'newest',
    })
  })
})
