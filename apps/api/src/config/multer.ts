import type { Request, RequestHandler } from "express"
import multer, { type FileFilterCallback } from "multer"
// Remove or comment out the specific Multer type import if not used elsewhere for this purpose:
// import type { Multer } from "multer" 

// File filter for images only
const imageFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
  // Check if file is an image
  if (file.mimetype.startsWith("image/")) {
    cb(null, true)
  } else {
    cb(new Error("Only image files are allowed (jpg, jpeg, png, webp, gif)"))
  }
}

// Multer configuration for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: Number.parseInt(process.env.MAX_FILE_SIZE || "20971520"), // 20MB default
    files: 10, // Maximum 10 files
  },
  fileFilter: imageFilter,
})

export const uploadSingle: RequestHandler = upload.single("image")
export const uploadMultiple: RequestHandler = upload.array("images", 10)
export const uploadFields: RequestHandler = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "images", maxCount: 10 },
])

// Error handling middleware for multer
export const handleMulterError = (error: any, req: Request, res: any, next: any) => {
  if (error instanceof multer.MulterError) {
    
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        error: {
          code: "FILE_TOO_LARGE",
            message: "File size exceeds the maximum limit of 20MB",
        },
      })
    }
    if (error.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        error: {
          code: "TOO_MANY_FILES",
          message: "Maximum 10 files allowed",
        },
      })
    }
    if (error.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({
        success: false,
        error: {
          code: "UNEXPECTED_FIELD",
          message: "Unexpected file field",
        },
      })
    }
  }

  if (error.message.includes("Only image files")) {
    return res.status(400).json({
      success: false,
      error: {
        code: "INVALID_FILE_TYPE",
        message: error.message,
      },
    })
  }

  next(error)
}
