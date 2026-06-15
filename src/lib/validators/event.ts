import { z } from 'zod'

export const eventCreateSchema = z.object({
  title: z.string().min(1).max(500),
  slug: z.string().min(1).max(500),
  description: z.string().min(1),
  coverImage: z.string().url().optional().nullable(),
  gallery: z.string().optional().nullable(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional().nullable(),
  locationId: z.string().optional().nullable(),
  registrationUrl: z.string().url().optional().nullable(),
  speakers: z.string().optional().nullable(),
  isFeatured: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  tags: z.string().optional().nullable(),
})

export const eventUpdateSchema = eventCreateSchema.partial()
