import { Link } from '@tanstack/react-router'
import { getTag, type PostTag } from '#/lib/tags'

export function TagBadge({
  tag,
  active = false,
}: {
  tag: PostTag
  active?: boolean
}) {
  const meta = getTag(tag)
  if (!meta) return null

  return (
    <Link
      to="/blog"
      search={{ tag }}
      className={active ? 'tag-badge is-active' : 'tag-badge'}
      activeOptions={{ includeSearch: true }}
      aria-current={active ? 'page' : false}
    >
      <span aria-hidden="true">{meta.emoji}</span>
      {meta.label}
    </Link>
  )
}
