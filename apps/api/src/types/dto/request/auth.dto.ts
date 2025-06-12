import { z } from "zod"

export const LoginRequestSchema = z.object({
  username: z.string().min(3).max(50),
  password: z.string().min(6).max(100),
})

export const RefreshTokenRequestSchema = z.object({
  refreshToken: z.string().min(1),
})

export const SignUpRequestSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  email: z.string().email(),
  role: z.enum(["editor"]).optional(),
  // Add other fields as necessary
})

export type LoginRequest = z.infer<typeof LoginRequestSchema>
export type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>
export type SignUpRequest = z.infer<typeof SignUpRequestSchema>
