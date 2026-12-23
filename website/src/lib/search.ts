import { z } from 'zod'

export const blogSearchSchema = z.object({
  tag: z.enum(['underconstruction', 'slop', 'finished']).optional().catch(undefined),
})
