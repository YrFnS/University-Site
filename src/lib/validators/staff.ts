import { z } from 'zod'

export const staffCreateSchema = z.object({
  name: z.string().min(1).max(200),
  photo: z.string().url().optional().nullable(),
  position: z.string().min(1).max(200),
  type: z.enum(['professor', 'assistant', 'lecturer', 'researcher', 'admin']).default('professor'),
  biography: z.string().optional().nullable(),
  email: z.string().email().optional().nullable(),
  phone: z.string().max(50).optional().nullable(),
  socialLinks: z.string().optional().nullable(),
  facultyId: z.string().optional().nullable(),
  departmentId: z.string().optional().nullable(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
})

export const staffUpdateSchema = staffCreateSchema.partial()
