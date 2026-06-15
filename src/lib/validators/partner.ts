import { z } from 'zod'

export const partnerCreateSchema = z.object({
  name: z.string().min(1).max(200),
  logo: z.string().url().min(1),
  website: z.string().url().optional().nullable(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
})

export const partnerUpdateSchema = partnerCreateSchema.partial()
