import type { Document, Types } from "mongoose"

export interface IUser extends Document {
  _id: Types.ObjectId
  username: string
  password: string
  email: string
  role: "admin" | "editor"
  refreshToken?: string
  lastLogin?: Date
  createdAt: Date
  updatedAt: Date
  comparePassword(password: string): Promise<boolean>
}

export interface IUserPayload {
  id: string
  username: string
  role: "admin" | "editor"
}

export interface IAuthTokens {
  accessToken: string
  refreshToken: string
}
