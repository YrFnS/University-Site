import { z } from 'zod'

export const testimonialCreateSchema = z.object({
  name: z.string().min(1).max(200),
  position: z.string().max(200).optional().nullable(),
  photo: z.string().url().optional().nullable(),
  content: z.string().min(1).max(5000),
  rating: z.number().int().min(1).max(5).default(5),
  isActive: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
})

export const testimonialUpdateSchema = testimonialCreateSchema.partial()
