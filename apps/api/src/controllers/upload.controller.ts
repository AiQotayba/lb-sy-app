import type { Request, Response } from "express"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { asyncHandler } from "@/middlewares/error.middleware"
import { ValidationError } from "@/middlewares/error.middleware"
import sharp from "sharp"
import path from "path"
import fs from "fs/promises"
import { SecurityUtil } from "@/utils/security"

export class UploadController {
  // Admin: Upload single image
  static uploadImage = asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) {
      throw new ValidationError("No image file provided")
    }

    try {
      // Process image with Sharp
      const processedImage = await sharp(req.file.buffer)
        .resize(1200, 800, {
          fit: "inside",
          withoutEnlargement: true,
        })
        .jpeg({
          quality: 80,
          progressive: true,
        })
        .toBuffer()

      // Generate unique filename
      const timestamp = Date.now()
      const randomString = SecurityUtil.generateSecureToken(8)
      const filename = `${timestamp}-${randomString}.jpg`
      const uploadDir = path.join(process.cwd(), "uploads", "images")
      const filepath = path.join(uploadDir, filename)

      // Ensure upload directory exists
      await fs.mkdir(uploadDir, { recursive: true })

      // Save processed image
      await fs.writeFile(filepath, processedImage)

      // Generate URL (adjust based on your server configuration)
      const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`
      const imageUrl = `${baseUrl}/uploads/images/${filename}`

      ApiResponseUtil.success(
        res,
        {
          url: imageUrl,
          filename,
          size: processedImage.length,
          dimensions: {
            width: 1200,
            height: 800,
          },
        },
        "Image uploaded successfully",
        201,
      )
    } catch (error) {
      throw new ValidationError("Failed to process image")
    }
  })

  // Admin: Upload multiple images
  static uploadMultipleImages = asyncHandler(async (req: Request, res: Response) => {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      throw new ValidationError("No image files provided")
    }

    if (req.files.length > 10) {
      throw new ValidationError("Maximum 10 images allowed")
    }

    try {
      const uploadPromises = req.files.map(async (file) => {
        // Process image with Sharp
        const processedImage = await sharp(file.buffer)
          .resize(1200, 800, {
            fit: "inside",
            withoutEnlargement: true,
          })
          .jpeg({
            quality: 80,
            progressive: true,
          })
          .toBuffer()

        // Generate unique filename
        const timestamp = Date.now()
        const randomString = SecurityUtil.generateSecureToken(8)
        const filename = `${timestamp}-${randomString}.jpg`
        const uploadDir = path.join(process.cwd(), "uploads", "images")
        const filepath = path.join(uploadDir, filename)

        // Ensure upload directory exists
        await fs.mkdir(uploadDir, { recursive: true })

        // Save processed image
        await fs.writeFile(filepath, processedImage)

        // Generate URL
        const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`
        const imageUrl = `${baseUrl}/uploads/images/${filename}`

        return {
          url: imageUrl,
          filename,
          size: processedImage.length,
          originalName: file.originalname,
        }
      })

      const uploadedImages = await Promise.all(uploadPromises)

      ApiResponseUtil.success(
        res,
        {
          images: uploadedImages,
          count: uploadedImages.length,
        },
        "Images uploaded successfully",
        201,
      )
    } catch (error) {
      throw new ValidationError("Failed to process one or more images")
    }
  })

  // Admin: Delete uploaded image
  static deleteImage = asyncHandler(async (req: Request, res: Response) => {
    const { filename } = req.params

    if (!filename) {
      throw new ValidationError("Filename is required")
    }

    // Validate filename format (security check)
    if (!/^[\w\-. ]+\.(jpg|jpeg|png|webp|gif)$/i.test(filename)) {
      throw new ValidationError("Invalid filename format")
    }

    try {
      const filepath = path.join(process.cwd(), "uploads", "images", filename)

      // Check if file exists
      await fs.access(filepath)

      // Delete file
      await fs.unlink(filepath)

      ApiResponseUtil.success(res, null, "Image deleted successfully")
    } catch (error: any) {
      if (error.code === "ENOENT") {
        throw new ValidationError("Image file not found")
      }
      throw new ValidationError("Failed to delete image")
    }
  })

  // Get image info
  static getImageInfo = asyncHandler(async (req: Request, res: Response) => {
    const { filename } = req.params

    if (!filename) {
      throw new ValidationError("Filename is required")
    }

    try {
      const filepath = path.join(process.cwd(), "uploads", "images", filename)

      // Check if file exists and get stats
      const stats = await fs.stat(filepath)

      // Get image metadata
      const metadata = await sharp(filepath).metadata()

      const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`
      const imageUrl = `${baseUrl}/uploads/images/${filename}`

      ApiResponseUtil.success(
        res,
        {
          url: imageUrl,
          filename,
          size: stats.size,
          dimensions: {
            width: metadata.width,
            height: metadata.height,
          },
          format: metadata.format,
          createdAt: stats.birthtime,
          modifiedAt: stats.mtime,
        },
        "Image info retrieved successfully",
      )
    } catch (error: any) {
      if (error.code === "ENOENT") {
        throw new ValidationError("Image file not found")
      }
      throw new ValidationError("Failed to get image info")
    }
  })
}
