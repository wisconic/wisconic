export const POST_TAGS = [
  {
    id: 'underconstruction',
    label: 'under construction',
    blurb: 'Drafts. Unfinished, and subject to edit without warning.',
  },
  {
    id: 'slop',
    label: 'slop ahead',
    blurb: 'Beware of un-proofed AI slop.',
  },
] as const

export type PostTag = (typeof POST_TAGS)[number]['id']

export function isPostTag(value: unknown): value is PostTag {
  return POST_TAGS.some((tag) => tag.id === value)
}

export function getTag(id: PostTag) {
  return POST_TAGS.find((tag) => tag.id === id)
}
