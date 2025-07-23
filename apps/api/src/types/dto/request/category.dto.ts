import { z } from "zod"

export const CreateCategoryRequestSchema = z.object({
  name: z.object({
    en: z.string().min(1).max(100),
    ar: z.string().min(1).max(100),
  }),
  slug: z.string()
    .min(1, "Slug is required")
    .max(100, "Slug cannot exceed 100 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  image: z.string().url().optional(),
})

export const UpdateCategoryRequestSchema = CreateCategoryRequestSchema.partial()

export type CreateCategoryRequest = z.infer<typeof CreateCategoryRequestSchema>
export type UpdateCategoryRequest = z.infer<typeof UpdateCategoryRequestSchema>
