import { Schema, model, type Model } from "mongoose"
import bcrypt from "bcrypt"
import type { IUser } from "@/types/custom/user"

interface IUserMethods {
  comparePassword(password: string): Promise<boolean>
}

interface IUserModel extends Model<IUser, {}, IUserMethods> {
  findByUsername(username: string): Promise<IUser | null>
}

const UserSchema = new Schema<IUser, IUserModel, IUserMethods>(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [50, "Username cannot exceed 50 characters"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // Don't include password in queries by default
    },
    role: {
      type: String,
      enum: {
        values: ["admin", "editor"],
        message: "Role must be either admin or editor",
      },
      default: "editor",
      required: true,
    },
    refreshToken: {
      type: String,
      select: false,
    },
    lastLogin: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password
        delete ret.refreshToken
        delete ret.__v
        return ret
      },
    },
  },
)

// Indexes for performance
UserSchema.index({ username: 1 })
UserSchema.index({ role: 1 })
UserSchema.index({ lastLogin: -1 })

// Pre-save middleware to hash password
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()

  try {
    const saltRounds = Number.parseInt(process.env.BCRYPT_ROUNDS || "12")
    this.password = await bcrypt.hash(this.password, saltRounds)
    next()
  } catch (error) {
    next(error as Error)
  }
})

// Instance method to compare password
UserSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  return bcrypt.compare(password, this.password)
}

// Static method to find user by username
UserSchema.statics.findByUsername = function (username: string) {
  return this.findOne({ username }).select("+password")
}

export const User = model<IUser, IUserModel>("User", UserSchema)
