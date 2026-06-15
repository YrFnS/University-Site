import { z } from 'zod'

export const userCreateSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(200),
  password: z.string().min(8).max(100),
  avatar: z.string().url().optional().nullable(),
  roleId: z.string().min(1),
  isActive: z.boolean().optional(),
})

export const userUpdateSchema = z.object({
  email: z.string().email().optional(),
  name: z.string().min(1).max(200).optional(),
  password: z.string().min(8).max(100).optional(),
  avatar: z.string().url().optional().nullable(),
  roleId: z.string().min(1).optional(),
  isActive: z.boolean().optional(),
})
