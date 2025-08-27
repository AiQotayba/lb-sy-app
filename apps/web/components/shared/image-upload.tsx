"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import useApi from "@/hooks/useApi"
import { safeToast } from "@/lib/utils"
import { Loader2, Upload, XCircle } from "lucide-react"
import { useCallback, useState } from "react"

interface ImageUploadProps {
  images: string[]
  onImageAdd: (image: string) => void
  onImageRemove: (index: number) => void
  maxImages?: number
  maxSizeMB?: number
  aspectRatio?: "square" | "video"
  multiple?: boolean
}

export function ImageUpload({
  images,
  onImageAdd,
  onImageRemove,
  maxImages = 5,
  maxSizeMB = 3,
  aspectRatio = "square",
  multiple = false,
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const api = useApi()

  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append("image", file)
    const url = process.env.NEXT_PUBLIC_BASE_API
    
    if (!url) {
      throw new Error("API base URL is not configured")
    }
    
    const response = await fetch(`${url}/admin/upload/image`, {
      method: "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${response.statusText}`)
    }

    const result = await response.json()
    
    if (!result || typeof result !== 'object') {
      throw new Error("Invalid response format from server")
    }
    
    if (!result.data || !result.data.url) {
      throw new Error("Response missing image URL")
    }
    
    return result.data.url
  }

  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files.length > 0) {
        const file = event.target.files[0]

        if (file.size > maxSizeMB * 1024 * 1024) {
          safeToast("error", `File size exceeds ${maxSizeMB}MB limit.`)
          return;
        }

        setIsUploading(true)
        try {
          const imageUrl = await uploadImage(file)
          onImageAdd(imageUrl)
          safeToast("success", "Image uploaded successfully")
        } catch (error) {
          console.error("Upload error:", error)
          safeToast("error", error instanceof Error ? error.message : "Failed to upload image")
        } finally {
          setIsUploading(false)
        }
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
              loading="lazy"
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
            className={`flex flex-col items-center justify-center rounded-md border-2 border-dashed cursor-pointer hover:bg-gray-50 transition-colors ${imageContainerClasses} ${isUploading ? "opacity-50 cursor-not-allowed" : ""
              }`}
          >
            {isUploading ? (
              <Loader2 className="h-8 w-8 text-muted-foreground animate-spin" />
            ) : (
              <Upload className="h-8 w-8 text-muted-foreground" />
            )}
            <span className="text-sm text-muted-foreground mt-2">
              {isUploading ? "Uploading..." : "Add Image"}
            </span>
            <input
              id="image-upload"
              type="file"
              className="sr-only"
              multiple={multiple}
              onChange={handleFileChange}
              accept="image/*"
              disabled={isUploading}
            />
          </label>
        )}
      </div>
      <p className="text-sm text-muted-foreground">
        قم بتحميل ما يصل إلى {maxImages} صور (بحد أقصى {maxSizeMB} ميغابايت لكل منهما). سيتم تحسين الصور وتخزينها تلقائيًا على الخادم.
      </p>
    </div>
  )
}
