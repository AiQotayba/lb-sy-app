import type { NextFunction, Request, Response } from "express"
import type { ZodSchema } from "zod"
import { ValidationError } from "./error.middleware"

export const validateRequest = (schema: {
  body?: ZodSchema
  query?: ZodSchema
  params?: ZodSchema
}) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      // Validate request body
      if (schema.body) {
        const bodyResult = schema.body.safeParse(req.body)
        if (!bodyResult.success) {
          const errors = bodyResult.error.errors.map((err) => ({
            field: err.path.join("."),
            message: err.message,
          }))
          return next(new ValidationError("Request body validation failed", errors))
        }
        req.body = bodyResult.data
      }

      // Validate query parameters
      if (schema.query) {
        const queryResult = schema.query.safeParse(req.query)
        if (!queryResult.success) {
          const errors = queryResult.error.errors.map((err) => ({
            field: err.path.join("."),
            message: err.message,
          }))
          return next(new ValidationError("Query parameters validation failed", errors))
        }
        req.query = queryResult.data
      }

      // Validate route parameters
      if (schema.params) {
        const paramsResult = schema.params.safeParse(req.params)
        if (!paramsResult.success) {
          const errors = paramsResult.error.errors.map((err) => ({
            field: err.path.join("."),
            message: err.message,
          }))
          return next(new ValidationError("Route parameters validation failed", errors))
        }
        req.params = paramsResult.data
      }

      next()
    } catch (error) {
      return next(new ValidationError("Validation failed"))
    }
  }
}

// Common parameter validation schemas
import { z } from "zod"

export const mongoIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId"),
})

export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseInt(val) : 1)),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseInt(val) : 10)),
  sort: z.string().optional(),
  order: z.enum(["asc", "desc"]).optional(),
})
