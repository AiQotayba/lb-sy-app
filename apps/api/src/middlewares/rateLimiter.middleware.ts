import rateLimit from "express-rate-limit"
import type { Request, Response } from "express"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { SecurityUtil } from "@/utils/security"
import { logger } from "@/utils/logger"

// General rate limiter for public APIs
export const publicRateLimit = rateLimit({
  windowMs: Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS || "900000"), // 15 minutes
  max: Number.parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100"), // 100 requests per window
  message: {
    success: false,
    error: {
      code: "RATE_LIMIT_EXCEEDED",
      message: "Too many requests from this IP, please try again later",
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    return SecurityUtil.getClientIP(req)
  },
  handler: (req: Request, res: Response) => {
    logger.warn("Rate limit exceeded", {
      ip: SecurityUtil.getClientIP(req),
      userAgent: req.get("User-Agent"),
      path: req.path,
    })

    ApiResponseUtil.error(res, "RATE_LIMIT_EXCEEDED", "Too many requests from this IP, please try again later", 429)
  },
})

// Stricter rate limiter for authentication endpoints
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 login attempts per window
  message: {
    success: false,
    error: {
      code: "AUTH_RATE_LIMIT_EXCEEDED",
      message: "Too many authentication attempts, please try again later",
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    return SecurityUtil.getClientIP(req)
  },
  handler: (req: Request, res: Response) => {
    logger.warn("Auth rate limit exceeded", {
      ip: SecurityUtil.getClientIP(req),
      userAgent: req.get("User-Agent"),
      path: req.path,
    })

    ApiResponseUtil.error(
      res,
      "AUTH_RATE_LIMIT_EXCEEDED",
      "Too many authentication attempts, please try again later",
      429,
    )
  },
})

// Rate limiter for contact form submissions
export const contactRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // 3 contact submissions per hour
  message: {
    success: false,
    error: {
      code: "CONTACT_RATE_LIMIT_EXCEEDED",
      message: "Too many contact form submissions, please try again later",
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    return SecurityUtil.getClientIP(req)
  },
  handler: (req: Request, res: Response) => {
    logger.warn("Contact rate limit exceeded", {
      ip: SecurityUtil.getClientIP(req),
      userAgent: req.get("User-Agent"),
      email: req.body?.email,
    })

    ApiResponseUtil.error(
      res,
      "CONTACT_RATE_LIMIT_EXCEEDED",
      "Too many contact form submissions, please try again later",
      429,
    )
  },
})

// Rate limiter for file uploads
export const uploadRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 uploads per window
  message: {
    success: false,
    error: {
      code: "UPLOAD_RATE_LIMIT_EXCEEDED",
      message: "Too many file uploads, please try again later",
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    return SecurityUtil.getClientIP(req)
  },
  handler: (req: Request, res: Response) => {
    logger.warn("Upload rate limit exceeded", {
      ip: SecurityUtil.getClientIP(req),
      userAgent: req.get("User-Agent"),
      userId: req.user?._id,
    })

    ApiResponseUtil.error(res, "UPLOAD_RATE_LIMIT_EXCEEDED", "Too many file uploads, please try again later", 429)
  },
})
