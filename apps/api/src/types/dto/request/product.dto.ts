import { z } from "zod"

export const CreateProductRequestSchema = z.object({
  name: z.object({
    en: z.string().min(1).max(200),
    ar: z.string().min(1).max(200),
  }),
  description: z.object({
    en: z.string().min(1).max(2000),
    ar: z.string().min(1).max(2000),
  }),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/),
  images: z.array(z.string().url()).min(1).max(10),
  certifications: z
    .array(
      z.object({
        type: z.string().min(1).max(100),
        image: z.string().url(),
      }),
    )
    .optional(),
  hsCode: z.string().min(1).max(20),
  isFeatured: z.boolean().optional(),
})

export const UpdateProductRequestSchema = CreateProductRequestSchema.partial()

export type CreateProductRequest = z.infer<typeof CreateProductRequestSchema>
export type UpdateProductRequest = z.infer<typeof UpdateProductRequestSchema>

export interface LocalizedString {
  en: string
  ar: string
}
