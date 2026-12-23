# wisconic

A personal site, eventually.

Markdown lives in `content/`. TanStack Start renders it on the server.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add a post

Create `content/blog/my-post.md`:

```md
---
title: My post
description: One sentence about it.
published: '2026-12-22'
tags:
  - underconstruction
  - slop
---

Write here.
```

The slug is the filename. Pages work the same way under `content/pages`.

## Build

```bash
npm run build
```

Vercel detects TanStack Start from `vercel.json` and deploys Nitro output.
