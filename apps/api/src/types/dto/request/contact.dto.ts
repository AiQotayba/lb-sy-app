import { z } from "zod"

export const ContactRequestSchema = z.object({
  companyName: z.string().min(1).max(200),
  email: z.string().email().max(100),
  message: z.string().min(10).max(2000),
  gdprConsent: z.boolean().refine((val) => val === true, { message: "GDPR consent is required" }),
  language: z.enum(["en", "ar"]),
})

export type ContactRequest = z.infer<typeof ContactRequestSchema>
