import type { IUser } from "@/models/User.model"

declare global {
  namespace Express {
    interface Request {
      user?: IUser
      lang: "en" | "ar"
      file?: Express.Multer.File
      files?: Express.Multer.File[]
    }
  }
}
