import type { Request, Response, NextFunction } from "express"
import { logger } from "@/utils/logger"
import { ApiResponseUtil } from "@/utils/apiResponse"

export interface AppError extends Error {
  statusCode?: number
  code?: string
  isOperational?: boolean
}

export class CustomError extends Error implements AppError {
  public statusCode: number
  public code: string
  public isOperational: boolean

  constructor(message: string, statusCode = 500, code = "INTERNAL_ERROR") {
    super(message)
    this.statusCode = statusCode
    this.code = code
    this.isOperational = true

    Error.captureStackTrace(this, this.constructor)
  }
}

export class ValidationError extends CustomError {
  constructor(message: string, details?: any) {
    super(message, 400, "VALIDATION_ERROR")
    this.name = "ValidationError"
  }
}

export class NotFoundError extends CustomError {
  constructor(resource: string) {
    super(`${resource} not found`, 404, "NOT_FOUND")
    this.name = "NotFoundError"
  }
}

export class UnauthorizedError extends CustomError {
  constructor(message = "Unauthorized access") {
    super(message, 401, "UNAUTHORIZED")
    this.name = "UnauthorizedError"
  }
}

export class ForbiddenError extends CustomError {
  constructor(message = "Forbidden access") {
    super(message, 403, "FORBIDDEN")
    this.name = "ForbiddenError"
  }
}

export class ConflictError extends CustomError {
  constructor(message: string) {
    super(message, 409, "CONFLICT")
    this.name = "ConflictError"
  }
}

// Global error handler middleware
export const errorHandler = (error: AppError, req: Request, res: Response, next: NextFunction): void => {
  let statusCode = error.statusCode || 500
  let code = error.code || "INTERNAL_ERROR"
  let message = error.message || "Internal server error"
  let details: any = null

  // Handle Mongoose validation errors
  if (error.name === "ValidationError") {
    statusCode = 400
    code = "VALIDATION_ERROR"
    message = "Validation failed"
    details = Object.values((error as any).errors).map((err: any) => ({
      field: err.path,
      message: err.message,
    }))
  }

  // Handle Mongoose duplicate key errors
  if (error.name === "MongoServerError" && (error as any).code === 11000) {
    statusCode = 409
    code = "DUPLICATE_ERROR"
    const field = Object.keys((error as any).keyPattern)[0]
    message = `${field} already exists`
  }

  // Handle Mongoose cast errors (invalid ObjectId)
  if (error.name === "CastError") {
    statusCode = 400
    code = "INVALID_ID"
    message = "Invalid ID format"
  }

  // Handle JWT errors
  if (error.name === "JsonWebTokenError") {
    statusCode = 401
    code = "INVALID_TOKEN"
    message = "Invalid token"
  }

  if (error.name === "TokenExpiredError") {
    statusCode = 401
    code = "TOKEN_EXPIRED"
    message = "Token has expired"
  }

  // Log error details
  logger.error("Error occurred:", {
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack,
      code,
      statusCode,
    },
    request: {
      method: req.method,
      url: req.url,
      ip: req.ip,
      userAgent: req.get("User-Agent"),
    },
  })

  // Don't expose internal errors in production
  if (process.env.NODE_ENV === "production" && statusCode === 500) {
    message = "Internal server error"
    details = null
  }

  ApiResponseUtil.error(res, code, message, statusCode, details)
}

// 404 handler for undefined routes
export const notFoundHandler = (req: Request, res: Response): void => {
  ApiResponseUtil.error(res, "ROUTE_NOT_FOUND", `Route ${req.method} ${req.originalUrl} not found`, 404)
}

// Async error wrapper
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}
