import { z } from 'zod'

export const researchCreateSchema = z.object({
  name: z.string().min(1).max(500),
  slug: z.string().min(1).max(500),
  description: z.string().min(1),
  coverImage: z.string().url().optional().nullable(),
  directorName: z.string().max(200).optional().nullable(),
  website: z.string().url().optional().nullable(),
  contactEmail: z.string().email().optional().nullable(),
  isActive: z.boolean().optional(),
})

export const researchUpdateSchema = researchCreateSchema.partial()
