import { Link } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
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
    <Badge
      variant={active ? 'default' : 'outline'}
      render={
        <Link
          to="/blog"
          search={{ tag }}
          activeOptions={{ includeSearch: true }}
          aria-current={active ? 'page' : false}
        />
      }
    >
      <span aria-hidden="true">{meta.emoji}</span>
      {meta.label}
    </Badge>
  )
}
