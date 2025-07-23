import { z } from "zod"

// Schema for Product
export const productSchema = z.object({
  name: z.object({ en: z.string().min(1, "Product name (English) is required."), ar: z.string().min(1, "Product name (Arabic) is required.") }),
  description: z.object({ en: z.string().min(1, "Description (English) is required."), ar: z.string().min(1, "Description (Arabic) is required.") }),
  category: z.string().min(1, "Category is required."),
  price: z.number().min(0.01, "Price is required and must be greater than 0."),
  images: z.array(z.string()).min(1, "At least one image is required.").max(5, "Maximum 5 images allowed."),
  certifications: z.array(z.object({ type: z.string(), image: z.string() })).optional(), // Placeholder for now
})

// Schema for Category
export const categorySchema = z.object({
  id: z.string().optional(),
  name: z.object({ en: z.string().min(1, "Category name (English) is required."), ar: z.string().min(1, "Category name (Arabic) is required.") }),
  slug: z.string()
    .min(1, "Slug is required.")
    .max(100, "Slug cannot exceed 100 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  image: z.string().nullable().optional(),
})

// Schema for User (Create)
export const createUserSchema = z.object({
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "editor"]),
  isActive: z.boolean().default(true).optional(), // <-- required with default
})

// Schema for User (Edit) - password is optional
export const editUserSchema = z.object({
  username: z.string().min(1, "Username is required."),
  email: z.string().email("Invalid email address.").min(1, "Email is required."),
  password: z.string().min(6, "Password must be at least 6 characters long.").optional().or(z.literal("")),
  role: z.enum(["admin", "editor"], { required_error: "Role is required." }),
  isActive: z.boolean(),
})
