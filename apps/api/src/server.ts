import { createApp } from "@/app"
import { connectDB } from "@/config/db"
import { logger } from "@/utils/logger"
import * as Sentry from "@sentry/node"
import dotenv from "dotenv"

// Load environment variables
dotenv.config()

// Initialize Sentry for error tracking (production only)
if (process.env.NODE_ENV === "production" && process.env.SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    tracesSampleRate: 0.1,
  })
}

const PORT = process.env.PORT || 4100
const NODE_ENV = process.env.NODE_ENV || "development"

async function startServer() {
  try {
    // Connect to database
    await connectDB()
    logger.info("Database connected successfully")

    // Create Express app
    const app = createApp()

    // Start server
    const server = app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT} in ${NODE_ENV} mode`)
      logger.info(`📚 API Documentation: http://localhost:${PORT}/api/public/health`)
      logger.info(`🔧 Admin API: http://localhost:${PORT}/api/admin`)
    })

    // Graceful shutdown
    const gracefulShutdown = (signal: string) => {
      logger.info(`${signal} received. Starting graceful shutdown...`)

      server.close(async () => {
        logger.info("HTTP server closed")

        try {
          // Close database connection
          const { disconnectDB } = await import("@/config/db")
          await disconnectDB()
          logger.info("Database connection closed")

          process.exit(0)
        } catch (error) {
          logger.error("Error during graceful shutdown:", error)
          process.exit(1)
        }
      })

      // Force close after 30 seconds
      setTimeout(() => {
        logger.error("Could not close connections in time, forcefully shutting down")
        process.exit(1)
      }, 30000)
    }

    // Handle shutdown signals
    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"))
    process.on("SIGINT", () => gracefulShutdown("SIGINT"))

    // Handle uncaught exceptions
    process.on("uncaughtException", (error) => {
      logger.error("Uncaught Exception:", error)
      if (process.env.NODE_ENV === "production") {
        Sentry.captureException(error)
      }
      process.exit(1)
    })

    // Handle unhandled promise rejections
    process.on("unhandledRejection", (reason, promise) => {
      logger.error("Unhandled Rejection at:", promise, "reason:", reason)
      if (process.env.NODE_ENV === "production") {
        Sentry.captureException(reason)
      }
      process.exit(1)
    })
  } catch (error) {
    logger.error("Failed to start server:", error)
    if (process.env.NODE_ENV === "production") {
      Sentry.captureException(error)
    }
    process.exit(1)
  }
}

// Start the server
startServer()
