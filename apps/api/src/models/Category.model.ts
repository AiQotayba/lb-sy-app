import { Schema, model, type Document, type Types } from "mongoose"

export interface ICategory extends Document {
  _id: Types.ObjectId
  name: {
    en: string
    ar: string
  }
  slug: string,
  image?: string
  products: Types.ObjectId[]
  productCount?: number
  createdAt: Date
  updatedAt: Date
}

const CategorySchema = new Schema<ICategory>(
  {
    name: {
      en: {
        type: String,
        required: [true, "English name is required"],
        trim: true,
        maxlength: [100, "English name cannot exceed 100 characters"],
      },
      ar: {
        type: String,
        required: [true, "Arabic name is required"],
        trim: true,
        maxlength: [100, "Arabic name cannot exceed 100 characters"],
      },
    },
    slug: { 
        type: String,
        required: [true, "slug is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[a-z0-9-]+$/, "slug can only contain lowercase letters, numbers, and hyphens"], 
    },
    image: {
      type: String,
      validate: {
        validator: (v: string) => {
          if (!v) return true // Allow empty values
          // Check if it's a valid URL
          try {
            new URL(v)
            return true
          } catch {
            return false
          }
        },
        message: "Image must be a valid URL",
      },
    },
    products: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
)

// Indexes for performance and text search
CategorySchema.index({ "name.en": "text", "name.ar": "text" })
CategorySchema.index({ createdAt: -1 })

// Virtual for product count
CategorySchema.virtual("productCount", {
  ref: "Product",
  localField: "_id",
  foreignField: "category",
  count: true,
})

// Pre-save middleware to generate slugs if not provided
CategorySchema.pre("save", function (next) {
  if (!this.slug && this.name.en) {
    this.slug = this.name.en
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()
  }

  if (!this.slug && this.name.ar) {
    this.slug = this.name.ar.toLowerCase().replace(/\s+/g, "-").replace(/-+/g, "-").trim()
  }

  next()
})

export const Category = model<ICategory>("Category", CategorySchema)
