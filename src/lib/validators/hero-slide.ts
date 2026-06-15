import { z } from 'zod'

export const heroSlideCreateSchema = z.object({
  title: z.string().min(1).max(500),
  subtitle: z.string().max(500).optional().nullable(),
  description: z.string().optional().nullable(),
  backgroundImage: z.string().url().optional().nullable(),
  videoUrl: z.string().url().optional().nullable(),
  ctaText: z.string().max(100).optional().nullable(),
  ctaUrl: z.string().max(500).optional().nullable(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
})

export const heroSlideUpdateSchema = heroSlideCreateSchema.partial()
