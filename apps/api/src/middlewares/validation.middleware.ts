import type { Request, Response, NextFunction } from "express"
import type { ZodSchema } from "zod"
import { ApiResponseUtil } from "@/utils/apiResponse"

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
          ApiResponseUtil.error(res, "VALIDATION_ERROR", "Request body validation failed", 400, errors)
          return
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
          ApiResponseUtil.error(res, "VALIDATION_ERROR", "Query parameters validation failed", 400, errors)
          return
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
          ApiResponseUtil.error(res, "VALIDATION_ERROR", "Route parameters validation failed", 400, errors)
          return
        }
        req.params = paramsResult.data
      }

      next()
    } catch (error) {
      ApiResponseUtil.error(res, "VALIDATION_ERROR", "Validation failed", 400)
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
