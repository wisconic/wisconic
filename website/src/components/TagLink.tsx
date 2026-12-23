import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import { getTag, type PostTag } from '#/lib/tags'

const tagLinkClass =
  'text-sm text-muted-foreground no-underline transition-colors hover:text-foreground'

export function TagLink({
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
      search={(prev) => ({ ...prev, tag })}
      className={cn(tagLinkClass, active && 'text-foreground')}
      activeOptions={{ includeSearch: true }}
      aria-current={active ? 'page' : false}
    >
      {meta.label}
    </Link>
  )
}
