import { z } from 'zod'

export const programCreateSchema = z.object({
  name: z.string().min(1).max(500),
  slug: z.string().min(1).max(500),
  degreeType: z.enum(['bachelor', 'master', 'phd', 'diploma', 'certificate']),
  duration: z.string().max(100).optional().nullable(),
  fees: z.string().max(200).optional().nullable(),
  requirements: z.string().optional().nullable(),
  curriculum: z.string().optional().nullable(),
  description: z.string().min(1),
  facultyId: z.string().optional().nullable(),
  departmentId: z.string().optional().nullable(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
})

export const programUpdateSchema = programCreateSchema.partial()
