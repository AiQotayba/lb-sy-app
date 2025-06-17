import mongoose from "mongoose"
import { logger } from "@/utils/logger"

export class DatabaseConnection {
  private static instance: DatabaseConnection
  private isConnected = false
  private connectionPromise: Promise<void> | null = null

  private constructor() { }

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection()
    }
    return DatabaseConnection.instance
  }

  public async connect(): Promise<void> {
    // If we're already connected, return
    if (this.isConnected) {
      logger.info("Database already connected")
      return
    }

    // If there's an ongoing connection attempt, wait for it
    if (this.connectionPromise) {
      return this.connectionPromise
    }

    // Create new connection promise
    this.connectionPromise = this.createConnection()
    return this.connectionPromise
  }

  private async createConnection(): Promise<void> {
    try {
      const mongoUri = process.env.MONGODB_URI
      console.log(mongoUri)

      if (!mongoUri) {
        throw new Error("MONGODB_URI environment variable is not defined")
      }

      // Check if there's an existing connection
      if (mongoose.connection.readyState === 1) {
        logger.info("Using existing MongoDB connection")
        this.isConnected = true
        return
      }

      // Close any existing connections
      if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect()
      }

      await mongoose.connect(mongoUri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        bufferCommands: false, 
      })

      this.isConnected = true
      logger.info("Connected to MongoDB successfully")

      // Handle connection events
      mongoose.connection.on("error", (error) => {
        logger.error("MongoDB connection error:", error)
        this.isConnected = false
      })

      mongoose.connection.on("disconnected", () => {
        logger.warn("MongoDB disconnected")
        this.isConnected = false
      })

      mongoose.connection.on("reconnected", () => {
        logger.info("MongoDB reconnected")
        this.isConnected = true
      })
    } catch (error) {
      logger.error("Failed to connect to MongoDB:", error)
      this.isConnected = false
      throw error
    } finally {
      this.connectionPromise = null
    }
  }

  public async disconnect(): Promise<void> {
    if (!this.isConnected) {
      return
    }

    try {
      await mongoose.disconnect()
      this.isConnected = false
      logger.info("Disconnected from MongoDB")
    } catch (error) {
      logger.error("Error disconnecting from MongoDB:", error)
      throw error
    }
  }

  public getConnectionStatus(): boolean {
    return this.isConnected
  }
}

// Export singleton instance
const dbConnection = DatabaseConnection.getInstance()
export const connectDB = () => dbConnection.connect()
export const disconnectDB = () => dbConnection.disconnect()
