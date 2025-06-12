import { Schema, model, type Document, type Types } from "mongoose"

export interface IContact extends Document {
  _id: Types.ObjectId
  companyName: string
  email: string
  products: Types.ObjectId[]
  message: string
  gdprConsent: boolean
  language: "en" | "ar"
  ipAddress?: string
  userAgent?: string
  status: "new" | "read" | "replied" | "archived"
  createdAt: Date
  updatedAt: Date
}

const ContactSchema = new Schema<IContact>(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [200, "Company name cannot exceed 200 characters"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: [100, "Email cannot exceed 100 characters"],
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
      index: true,
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      minlength: [10, "Message must be at least 10 characters"],
      maxlength: [2000, "Message cannot exceed 2000 characters"],
    },
    gdprConsent: {
      type: Boolean,
      required: [true, "GDPR consent is required"],
      validate: {
        validator: (v: boolean) => v === true,
        message: "GDPR consent must be accepted",
      },
    },
    language: {
      type: String,
      enum: {
        values: ["en", "ar"],
        message: "Language must be either en or ar",
      },
      required: [true, "Language is required"],
      index: true,
    },
    ipAddress: {
      type: String,
      maxlength: [45, "IP address cannot exceed 45 characters"], // IPv6 support
    },
    userAgent: {
      type: String,
      maxlength: [500, "User agent cannot exceed 500 characters"],
    },
    status: {
      type: String,
      enum: {
        values: ["new", "read", "replied", "archived"],
        message: "Invalid status",
      },
      default: "new",
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
)

// Indexes for performance
ContactSchema.index({ createdAt: -1 })
ContactSchema.index({ status: 1, createdAt: -1 })
ContactSchema.index({ email: 1, createdAt: -1 })
ContactSchema.index({ language: 1, createdAt: -1 })

export const Contact = model<IContact>("Contact", ContactSchema)
