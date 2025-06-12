import { Schema, model, type Document, type Types } from "mongoose"

export interface ICertification {
  type: string
  image: string
}

export interface IProduct extends Document {
  _id: Types.ObjectId
  name: {
    en: string
    ar: string
  }
  description: {
    en: string
    ar: string
  }
  category: Types.ObjectId
  images: string[]
  createdAt: Date
  updatedAt: Date
}

const CertificationSchema = new Schema<ICertification>(
  {
    type: {
      type: String,
      required: [true, "Certification type is required"],
      trim: true,
      maxlength: [100, "Certification type cannot exceed 100 characters"],
      enum: {
        values: ["HALAL", "ISO", "EU Organic", "FDA", "HACCP", "BRC", "Other"],
        message: "Invalid certification type",
      },
    },
    image: {
      type: String,
      required: [true, "Certification image is required"],
      validate: {
        validator: (v: string) => /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i.test(v),
        message: "Certification image must be a valid URL",
      },
    },
  },
  { _id: false },
)

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      en: {
        type: String,
        required: [true, "English name is required"],
        trim: true,
        maxlength: [200, "English name cannot exceed 200 characters"],
      },
      ar: {
        type: String,
        required: [true, "Arabic name is required"],
        trim: true,
        maxlength: [200, "Arabic name cannot exceed 200 characters"],
      },
    },
    description: {
      en: {
        type: String,
        required: [true, "English description is required"],
        trim: true,
        maxlength: [2000, "English description cannot exceed 2000 characters"],
      },
      ar: {
        type: String,
        required: [true, "Arabic description is required"],
        trim: true,
        maxlength: [2000, "Arabic description cannot exceed 2000 characters"],
      },
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true,
    },
    images: [
      {
        type: String,
        required: true,
        validate: {
          validator: (v: string) => /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i.test(v),
          message: "Each image must be a valid URL",
        },
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
)

// Indexes for performance and search
ProductSchema.index({ "name.en": "text", "name.ar": "text", "description.en": "text", "description.ar": "text" })
ProductSchema.index({ category: 1, isFeatured: -1 })
ProductSchema.index({ createdAt: -1 })

// Validation for images array
ProductSchema.path("images").validate(
  (images: string[]) => images.length >= 1 && images.length <= 10,
  "Product must have between 1 and 10 images",
)

// Post-save middleware to update category's products array
ProductSchema.post("save", async (doc) => {
  try {
    const Category = model("Category")
    await Category.findByIdAndUpdate(doc.category, {
      $addToSet: { products: doc._id },
    })
  } catch (error) {
    console.error("Error updating category products:", error)
  }
})

// Post-remove middleware to remove product from category
ProductSchema.post("findOneAndDelete", async (doc) => {
  if (doc) {
    try {
      const Category = model("Category")
      await Category.findByIdAndUpdate(doc.category, {
        $pull: { products: doc._id },
      })
    } catch (error) {
      console.error("Error removing product from category:", error)
    }
  }
})

export const Product = model<IProduct>("Product", ProductSchema)
