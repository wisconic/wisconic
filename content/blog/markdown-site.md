---
title: Markdown, server-rendered
description: The old Docusaurus starter is gone. This site is TanStack Start plus local Markdown.
published: '2026-12-22'
---

The previous site was a Docusaurus 3.0 tutorial with a couple of personal pages taped on. This rebuild keeps the writing in `.md` files and lets TanStack Start render them on the server.

## How a page gets here

1. Drop a Markdown file in `content/blog` or `content/pages`.
2. Content Collections validates the frontmatter.
3. TanStack Markdown renders the body during SSR, then again on client navigation.

```tsx
import { Markdown } from '@tanstack/markdown/react'

export function Article({ source }: { source: string }) {
  return <Markdown headingAnchors>{source}</Markdown>
}
```

No MDX runtime, no docs plugin maze. Just files and routes.
