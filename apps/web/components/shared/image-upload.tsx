"use client"

import type React from "react"

import { useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Upload, XCircle } from "lucide-react"

interface ImageUploadProps {
  images: string[]
  onImageAdd: (image: string) => void
  onImageRemove: (index: number) => void
  maxImages?: number
  maxSizeMB?: number
  aspectRatio?: "square" | "video"
}

export function ImageUpload({
  images,
  onImageAdd,
  onImageRemove,
  maxImages = 5,
  maxSizeMB = 3,
  aspectRatio = "square",
}: ImageUploadProps) {
  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files.length > 0) {
        const file = event.target.files[0]

        if (file.size > maxSizeMB * 1024 * 1024) {
          alert(`File size exceeds ${maxSizeMB}MB limit.`)
          return
        }

        const reader = new FileReader()
        reader.onloadend = () => {
          // In a real application, you would upload this file to a storage service (e.g., Vercel Blob, Cloudinary)
          // and receive a public URL. For this mock, we'll use the Data URL directly.
          onImageAdd(reader.result as string)
        }
        reader.readAsDataURL(file)
      }
    },
    [onImageAdd, maxSizeMB],
  )

  const imageContainerClasses = aspectRatio === "square" ? "aspect-square" : "aspect-video"

  return (
    <div className="space-y-2">
      <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4`}>
        {images.map((img, index) => (
          <div key={index} className={`relative rounded-md overflow-hidden border ${imageContainerClasses}`}>
            <img
              src={img || "/placeholder.svg"}
              alt={`Uploaded Image ${index + 1}`}
              className="w-full h-full object-cover"
              loading="lazy" // Added lazy loading
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute top-1 right-1 h-6 w-6 rounded-full"
              onClick={() => onImageRemove(index)}
            >
              <XCircle className="h-4 w-4" />
            </Button>
          </div>
        ))}
        {images.length < maxImages && (
          <label
            htmlFor="image-upload"
            className={`flex flex-col items-center justify-center rounded-md border-2 border-dashed cursor-pointer hover:bg-gray-50 transition-colors ${imageContainerClasses}`}
          >
            <Upload className="h-8 w-8 text-muted-foreground" />
            <span className="text-sm text-muted-foreground mt-2">Add Image</span>
            <input id="image-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
          </label>
        )}
      </div>
      <p className="text-sm text-muted-foreground">
        Upload up to {maxImages} images (Max {maxSizeMB}MB each). For production, consider using `next/image` and a
        dedicated image optimization service.
      </p>
    </div>
  )
}
