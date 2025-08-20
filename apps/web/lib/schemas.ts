import { z } from "zod"

// Schema for Product
export const productSchema = z
  .object({
    name: z.object({ en: z.string().min(1, "Product name (English) is required."), ar: z.string().min(1, "Product name (Arabic) is required.") }),
    description: z.object({ en: z.string().optional().default(""), ar: z.string().optional().default("") }),
    category: z.string().min(1, "Category is required."),
    images: z.array(z.string()).min(1, "At least one image is required.").max(5, "Maximum 5 images allowed."),
    // Accept number from input and coerce to string to match backend model
    price: z.coerce.string().optional(),
    viewHome: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    const en = (data.description?.en ?? "").trim()
    const ar = (data.description?.ar ?? "").trim()

    // If one description is provided, require the other
    if (en && !ar) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["description", "ar"],
        message: "الوصف بالعربية مطلوب عند إدخال الوصف بالإنجليزية.",
      })
    }
    if (ar && !en) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["description", "en"],
        message: "English description is required when Arabic description is provided.",
      })
    }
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
  role: z.enum(["admin", "editor"]).optional(),
  isActive: z.boolean().optional(),
})
