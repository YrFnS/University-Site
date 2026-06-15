import { z } from 'zod'

// Settings are dynamic key-value, but we validate the structure
export const settingsUpdateSchema = z.record(z.string(), z.string().max(10000))
