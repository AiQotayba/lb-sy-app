import { z } from "zod"

export const CreateProductRequestSchema = z.object({
  name: z.object({
    en: z.string().min(1).max(200),
    ar: z.string().min(1).max(200),
  }),
  description: z.object({
    en: z.string().max(2000).optional(),
    ar: z.string().max(2000).optional(),
  }),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/),
  images: z.array(z.string().url()).min(1).max(10),
  isFeatured: z.boolean().optional(),
  // Accept number or string from clients, store/validate as string
  price: z.coerce.string().optional(),
  viewHome: z.boolean().optional(),
})

export const UpdateProductRequestSchema = CreateProductRequestSchema.partial()

export type CreateProductRequest = z.infer<typeof CreateProductRequestSchema>
export type UpdateProductRequest = z.infer<typeof UpdateProductRequestSchema>

export interface LocalizedString {
  en: string
  ar: string
}
