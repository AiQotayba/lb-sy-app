import { adminRoutes } from "@/routes/admin.routes"
import { publicRoutes } from "@/routes/public.routes"
import cors from "cors"
import express, { type Application } from "express"
import helmet from "helmet"
import path from "path"
// import Seed from "@/seed"
import { errorHandler, notFoundHandler } from "@/middlewares/error.middleware"
import { logger } from "@/utils/logger"

export const createApp = (): Application => {
  const app = express()

  // ==================== SECURITY MIDDLEWARE ====================

  // Helmet for security headers
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
          connectSrc: ["'self'"],
          fontSrc: ["'self'"],
          objectSrc: ["'none'"],
          mediaSrc: ["'self'"],
          frameSrc: ["'none'"],
        },
      },
    }),
  )

  // CORS configuration
  const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") || [
    "http://localhost:3000",
    "https://lb-sy.com",
    "https://www.lb-sy.com",
    "http://104.28.244.147:3000",
    "http://148.230.118.197:3000",
  ]
  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (mobile apps, Postman, etc.)
        if (!origin) return callback(null, true)

        // In development, allow all origins
        if (process.env.NODE_ENV === "development") {
          return callback(null, true)
        }

        // In production, be more flexible with origins
        if (allowedOrigins.includes(origin)) {
          callback(null, true)
        } else {
          // Allow common production domains and subdomains
          const isAllowed = allowedOrigins.some(allowedOrigin => {
            // Check exact match
            if (allowedOrigin === origin) return true
            
            // Check if origin matches a wildcard pattern
            if (allowedOrigin.startsWith("*.")) {
              const domain = allowedOrigin.substring(2)
              return origin.endsWith(domain)
            }
            
            // Check if origin is a subdomain of allowed origin
            if (origin.endsWith(allowedOrigin.replace(/^https?:\/\//, ""))) {
              return true
            }
            
            return false
          })
          
          // Additional check for IP-based origins in production
          if (!isAllowed && process.env.NODE_ENV === "production") {
            // Allow IP-based origins on port 3000 for production
            const ipPattern = /^http:\/\/\d+\.\d+\.\d+\.\d+:3000$/
            if (ipPattern.test(origin)) {
              logger.info(`Allowing IP-based origin: ${origin}`)
              return callback(null, true)
            }
          }
          
          if (isAllowed) {
            callback(null, true)
          } else {
            // Log the blocked origin for debugging
            logger.warn(`CORS blocked origin: ${origin}`)
            callback(new Error("Not allowed by CORS"))
          }
        }
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "Accept-Language"],
    }),
  )

  // ==================== BODY PARSING MIDDLEWARE ====================

  app.use(express.json({ limit: "10mb" }))
  app.use(express.urlencoded({ extended: true, limit: "10mb" }))

  // ==================== STATIC FILES ====================

  // Serve uploaded images
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")))

  // ==================== REQUEST LOGGING ====================

  app.use((req, res, next) => {
    logger.info(`${req.method} ${req.path}`, {
      ip: req.ip,
      userAgent: req.get("User-Agent"),
      query: req.query,
    })
    next()
  })

  // ==================== API ROUTES ====================

  // Health check endpoint (before rate limiting)
  app.get("/", (req, res) => {
    res.status(200).json({
      success: true,
      message: "Professional Backend API",
      version: process.env.API_VERSION || "1.0.0",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development",
    })
  })

  // API routes
  app.use("/api/public", publicRoutes)
  app.use("/api/admin", adminRoutes)
  // app.use("/api/seed", Seed)

  // ==================== ERROR HANDLING ====================

  // 404 handler for undefined routes
  app.use(notFoundHandler)

  // Global error handler
  app.use(errorHandler)

  return app
}
