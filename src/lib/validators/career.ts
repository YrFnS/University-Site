import { z } from 'zod'

export const careerCreateSchema = z.object({
  title: z.string().min(1).max(500),
  slug: z.string().min(1).max(500),
  description: z.string().min(1),
  requirements: z.string().optional().nullable(),
  location: z.string().max(200).optional().nullable(),
  type: z.enum(['full-time', 'part-time', 'contract', 'internship']).default('full-time'),
  department: z.string().max(200).optional().nullable(),
  applicationUrl: z.string().url().optional().nullable(),
  deadline: z.string().datetime().optional().nullable(),
  isPublished: z.boolean().optional(),
})

export const careerUpdateSchema = careerCreateSchema.partial()
