import mongoose from "mongoose"
import { logger } from "@/utils/logger"

export class DatabaseConnection {
  private static instance: DatabaseConnection
  private isConnected = false

  private constructor() { }

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection()
    }
    return DatabaseConnection.instance
  }

  public async connect(): Promise<void> {
    if (this.isConnected) {
      logger.info("Database already connected")
      return
    }

    try {
      const mongoUri = process.env.MONGODB_URI
      console.log(mongoUri);

      if (!mongoUri) {
        throw new Error("MONGODB_URI environment variable is not defined")
      }

      await mongoose.connect(mongoUri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        bufferCommands: false,
        // useNewUrlParser: true,
        // useUnifiedTopology: true,
        // bufferMaxEntries: 0,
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

export const connectDB = () => DatabaseConnection.getInstance().connect()
export const disconnectDB = () => DatabaseConnection.getInstance().disconnect()
