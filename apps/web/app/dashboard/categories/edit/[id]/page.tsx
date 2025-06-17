"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Save, Loader2, XCircle } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { ImageUpload } from "@/components/shared/image-upload"
import { useForm, Controller } from "react-hook-form" // Import Controller
import { zodResolver } from "@hookform/resolvers/zod"
import { categorySchema } from "@/lib/schemas"
import type { z } from "zod"
import { apiGetCategoryBySlug, apiUpdateCategory } from "@/lib/mock-api-data"
import { RichTextEditor } from "@/components/shared/rich-text-editor" // Import RichTextEditor
import { Skeleton } from "@/components/ui/skeleton"

type CategoryFormValues = z.infer<typeof categorySchema>

export default function EditCategoryPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const categoryId = params.id as string // Assuming ID is passed, not slug for edit

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    control, // Add control for Controller
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      nameEn: "",
      nameAr: "",
      slugEn: "",
      slugAr: "",
      descriptionEn: "",
      descriptionAr: "",
      image: null,
    },
  })

  const image = watch("image")

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategory = async () => {
      setIsLoading(true)
      setError(null)
      // In a real app, you'd fetch by ID. For mock, we'll find by ID.
      const response = await apiGetCategoryBySlug(categoryId) // Using slug for mock, but ideally by ID
      const category = response.data

      if (category) {
        reset({
          nameEn: category.name,
          nameAr: category.name, // Assuming English name for Arabic if no specific Arabic mock
          slugEn: category.slug,
          slugAr: category.slug, // Assuming English slug for Arabic
          descriptionEn: category.description,
          descriptionAr: category.description, // Assuming English description for Arabic
          image: category.image,
        })
      } else {
        setError("Category not found.")
      }
      setIsLoading(false)
    }
    fetchCategory()
  }, [categoryId, reset])

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      const categoryToUpdate = {
        name: data.nameEn,
        slug: data.slugEn,
        description: data.descriptionEn,
        image: data.image,
      }

      const response = await apiUpdateCategory(categoryId, categoryToUpdate)

      if (response.data) {
        toast({
          title: "Category Updated!",
          description: "Your category has been updated successfully.",
        })
        router.push("/dashboard/categories")
      } else {
        toast({
          title: "Error",
          description: response.error || "Failed to update category. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleImageAdd = (newImage: string) => {
    setValue("image", newImage, { shouldValidate: true })
  }

  const handleImageRemove = () => {
    setValue("image", null, { shouldValidate: true })
  }

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center p-4">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <h1 className="text-xl font-semibold text-gray-900">Loading Category...</h1>
        <div className="w-full max-w-2xl mt-8 space-y-4">
          <Skeleton className="h-10 w-full" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center text-red-600">
        <XCircle className="h-12 w-12 mb-4" />
        <h1 className="text-2xl font-bold">{error}</h1>
        <Button className="mt-4" asChild>
          <Link href="/dashboard/categories">Back to Categories</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Category</h1>
          <p className="mt-2 text-gray-600">Modify the details of your category</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard/categories">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Categories
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Category Information</CardTitle>
          <CardDescription>Update the basic details for your category</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nameEn">Category Name (English) *</Label>
                <Input id="nameEn" {...register("nameEn")} placeholder="e.g., Honey Products" />
                {errors.nameEn && <p className="text-red-500 text-sm">{errors.nameEn.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameAr">Category Name (Arabic) *</Label>
                <Input id="nameAr" {...register("nameAr")} dir="rtl" placeholder="مثال: منتجات العسل" />
                {errors.nameAr && <p className="text-red-500 text-sm">{errors.nameAr.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="slugEn">Slug (English) *</Label>
                <Input id="slugEn" {...register("slugEn")} placeholder="e.g., honey-products" />
                {errors.slugEn && <p className="text-red-500 text-sm">{errors.slugEn.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="slugAr">Slug (Arabic) *</Label>
                <Input id="slugAr" {...register("slugAr")} dir="rtl" placeholder="مثال: منتجات-العسل" />
                {errors.slugAr && <p className="text-red-500 text-sm">{errors.slugAr.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="descriptionEn">Description (English)</Label>
                <Controller
                  name="descriptionEn"
                  control={control}
                  render={({ field }) => (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Short description of the category..."
                    />
                  )}
                />
                {errors.descriptionEn && <p className="text-red-500 text-sm">{errors.descriptionEn.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="descriptionAr">Description (Arabic)</Label>
                <Controller
                  name="descriptionAr"
                  control={control}
                  render={({ field }) => (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="وصف قصير للفئة..."
                      className="[&_.ql-editor]:text-right [&_.ql-editor]:dir-rtl"
                    />
                  )}
                />
                {errors.descriptionAr && <p className="text-red-500 text-sm">{errors.descriptionAr.message}</p>}
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="space-y-2">
              <Label>Category Image</Label>
              <ImageUpload
                images={image ? [image] : []}
                onImageAdd={handleImageAdd}
                onImageRemove={handleImageRemove}
                maxImages={1}
                maxSizeMB={3}
                aspectRatio="video"
              />
              {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
              <p className="text-sm text-muted-foreground">Recommended size: 600x400px</p>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Updating Category...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Update Category
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
