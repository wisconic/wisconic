import { defineCollection, defineConfig } from '@content-collections/core'
import { z } from 'zod'

const postTag = z.enum(['underconstruction', 'slop', 'finished'])

const pages = defineCollection({
  name: 'pages',
  directory: 'content/pages',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
  transform: (document) => ({
    ...document,
    slug: document._meta.path,
  }),
})

const posts = defineCollection({
  name: 'posts',
  directory: 'content/blog',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tags: z.array(postTag).default([]),
    content: z.string(),
  }),
  transform: (document) => ({
    ...document,
    slug: document._meta.path,
  }),
})

export default defineConfig({
  content: [pages, posts],
})
