"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Save } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { ImageUpload } from "@/components/shared/image-upload"
import { useForm, Controller } from "react-hook-form" // Import Controller
import { zodResolver } from "@hookform/resolvers/zod"
import { categorySchema } from "@/lib/schemas"
import type { z } from "zod"
import { apiCreateCategory } from "@/lib/mock-api-data"
import { RichTextEditor } from "@/components/shared/rich-text-editor" // Import RichTextEditor

type CategoryFormValues = z.infer<typeof categorySchema>

export default function CreateCategoryPage() {
  const router = useRouter()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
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

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      const categoryToCreate = {
        name: data.nameEn,
        slug: data.slugEn,
        description: data.descriptionEn,
        image: data.image,
      }

      const response = await apiCreateCategory(categoryToCreate)

      if (response.data) {
        toast({
          title: "Category Created!",
          description: "Your new category has been added successfully.",
        })
        router.push("/dashboard/categories")
      } else {
        toast({
          title: "Error",
          description: response.error || "Failed to create category. Please try again.",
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Add New Category</h1>
          <p className="mt-2 text-gray-600">Fill in the details to create a new product category</p>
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
          <CardDescription>Enter the basic details for your category</CardDescription>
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
                  Saving Category...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Category
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
