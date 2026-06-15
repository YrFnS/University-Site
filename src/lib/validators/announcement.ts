import { z } from 'zod'

export const announcementCreateSchema = z.object({
  title: z.string().min(1).max(500),
  content: z.string().min(1),
  type: z.enum(['info', 'warning', 'urgent', 'maintenance']).default('info'),
  isPinned: z.boolean().optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional().nullable(),
  isActive: z.boolean().optional(),
})

export const announcementUpdateSchema = announcementCreateSchema.partial()
