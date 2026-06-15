import { z } from 'zod'

export const facultyCreateSchema = z.object({
  name: z.string().min(1).max(500),
  slug: z.string().min(1).max(500),
  coverImage: z.string().url().optional().nullable(),
  description: z.string().min(1),
  deanName: z.string().max(200).optional().nullable(),
  deanPhoto: z.string().url().optional().nullable(),
  deanMessage: z.string().optional().nullable(),
  contactEmail: z.string().email().optional().nullable(),
  contactPhone: z.string().max(50).optional().nullable(),
  website: z.string().url().optional().nullable(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
})

export const facultyUpdateSchema = facultyCreateSchema.partial()
