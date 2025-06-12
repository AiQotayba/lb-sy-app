import { z } from "zod"

export const CreateCategoryRequestSchema = z.object({
  name: z.object({
    en: z.string().min(1).max(100),
    ar: z.string().min(1).max(100),
  }),
  slug: z.string().min(1).max(100),
  image: z.string().url().optional(),
})

export const UpdateCategoryRequestSchema = CreateCategoryRequestSchema.partial()

export type CreateCategoryRequest = z.infer<typeof CreateCategoryRequestSchema>
export type UpdateCategoryRequest = z.infer<typeof UpdateCategoryRequestSchema>
