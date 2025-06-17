import { z } from "zod"

// Schema for Product
export const productSchema = z.object({
  nameEn: z.string().min(1, "Product name (English) is required."),
  nameAr: z.string().min(1, "Product name (Arabic) is required."),
  descriptionEn: z.string().min(1, "Description (English) is required."),
  descriptionAr: z.string().min(1, "Description (Arabic) is required."),
  categoryId: z.string().min(1, "Category is required."),
  hsCode: z.string().optional(),
  isFeatured: z.boolean().default(false),
  images: z.array(z.string()).min(1, "At least one image is required.").max(5, "Maximum 5 images allowed."),
  certifications: z.array(z.object({ type: z.string(), image: z.string() })).optional(), // Placeholder for now
})

// Schema for Category
export const categorySchema = z.object({
  nameEn: z.string().min(1, "Category name (English) is required."),
  nameAr: z.string().min(1, "Category name (Arabic) is required."),
  slugEn: z.string().min(1, "Slug (English) is required."),
  slugAr: z.string().min(1, "Slug (Arabic) is required."),
  descriptionEn: z.string().optional(),
  descriptionAr: z.string().optional(),
  image: z.string().nullable().optional(),
})

// Schema for User (Create)
export const createUserSchema = z.object({
  username: z.string().min(1, "Username is required."),
  email: z.string().email("Invalid email address.").min(1, "Email is required."),
  password: z.string().min(6, "Password must be at least 6 characters long."),
  role: z.enum(["admin", "editor"], { required_error: "Role is required." }),
  isActive: z.boolean().default(true),
})

// Schema for User (Edit) - password is optional
export const editUserSchema = z.object({
  username: z.string().min(1, "Username is required."),
  email: z.string().email("Invalid email address.").min(1, "Email is required."),
  password: z.string().min(6, "Password must be at least 6 characters long.").optional().or(z.literal("")),
  role: z.enum(["admin", "editor"], { required_error: "Role is required." }),
  isActive: z.boolean().default(true),
})
