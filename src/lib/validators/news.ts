import { z } from 'zod'

export const newsCreateSchema = z.object({
  title: z.string().min(1).max(500),
  slug: z.string().min(1).max(500),
  excerpt: z.string().max(2000).optional().nullable(),
  content: z.string().min(1),
  coverImage: z.string().url().optional().nullable(),
  gallery: z.string().optional().nullable(),
  isFeatured: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  publishedAt: z.string().datetime().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  tags: z.string().optional().nullable(),
  authorId: z.string().optional().nullable(),
  views: z.number().int().min(0).optional(),
})

export const newsUpdateSchema = newsCreateSchema.partial()
