import { JWTConfig } from "@/config/jwt"
import { User } from "@/models/User.model"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { logger } from "@/utils/logger"
import type { NextFunction, Request, Response } from "express"

export interface AuthenticatedRequest extends Request {
  user: any
}

export const authenticateToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(" ")[1] // Bearer TOKEN

    if (!token) {
      ApiResponseUtil.error(res, "MISSING_TOKEN", "Access token is required", 401)
      return
    }

    const decoded = JWTConfig.verifyAccessToken(token)
    const user = await User.findById(decoded.id)

    if (!user) {
      ApiResponseUtil.error(res, "USER_NOT_FOUND", "User not found", 401)
      return
    }

    req.user = user
    next()
  } catch (error: any) {
    logger.error("Authentication error:", error)

    if (error.name === "TokenExpiredError") {
      ApiResponseUtil.error(res, "TOKEN_EXPIRED", "Access token has expired", 401)
    } else if (error.name === "JsonWebTokenError") {
      ApiResponseUtil.error(res, "INVALID_TOKEN", "Invalid access token", 401)
    } else {
      ApiResponseUtil.error(res, "AUTH_ERROR", "Authentication failed", 401)
    }
  }
}

export const requireRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      ApiResponseUtil.error(res, "UNAUTHORIZED", "Authentication required", 401)
      return
    }

    if (!roles.includes(req.user.role)) {
      ApiResponseUtil.error(res, "FORBIDDEN", "Insufficient permissions", 403)
      return
    }

    next()
  }
}

// Middleware to require admin role
export const requireAdmin = requireRole("admin")

// Middleware to require admin or editor role
export const requireAdminOrEditor = requireRole("admin", "editor")

// Optional authentication - doesn't fail if no token provided
export const optionalAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(" ")[1]

    if (token) {
      const decoded = JWTConfig.verifyAccessToken(token)
      const user = await User.findById(decoded.id)
      if (user) {
        req.user = user
      }
    }

    next()
  } catch (error) {
    // Ignore authentication errors for optional auth
    next()
  }
}
