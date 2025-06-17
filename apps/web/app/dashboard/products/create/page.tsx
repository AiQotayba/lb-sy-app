"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { ImageUpload } from "@/components/shared/image-upload"
import { useForm, Controller } from "react-hook-form" // Import Controller
import { zodResolver } from "@hookform/resolvers/zod"
import { productSchema } from "@/lib/schemas"
import type { z } from "zod"
import { apiCreateProduct, apiGetCategories } from "@/lib/mock-api-data"
import { useEffect, useState } from "react"
import { RichTextEditor } from "@/components/shared/rich-text-editor" // Import RichTextEditor
import { Skeleton } from "@/components/ui/skeleton"

type ProductFormValues = z.infer<typeof productSchema>

export default function CreateProductPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [categories, setCategories] = useState<any[]>([])
  const [loadingCategories, setLoadingCategories] = useState(true)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control, // Add control for Controller
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      nameEn: "",
      nameAr: "",
      descriptionEn: "",
      descriptionAr: "",
      categoryId: "",
      hsCode: "",
      isFeatured: false,
      images: [],
      certifications: [],
    },
  })

  const images = watch("images")
  const isFeatured = watch("isFeatured")
  const categoryId = watch("categoryId")

  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true)
      const response = await apiGetCategories(1, 100) // Fetch all categories
      if (response.data) {
        setCategories(response.data)
      } else {
        toast({
          title: "Error",
          description: response.error || "Failed to load categories.",
          variant: "destructive",
        })
      }
      setLoadingCategories(false)
    }
    fetchCategories()
  }, [toast])

  const onSubmit = async (data: ProductFormValues) => {
    const selectedCategory = categories.find((cat) => cat.id === data.categoryId)
    if (!selectedCategory) {
      toast({
        title: "Validation Error",
        description: "Selected category is invalid.",
        variant: "destructive",
      })
      return
    }

    try {
      const productToCreate = {
        name: data.nameEn,
        description: data.descriptionEn,
        category: { id: selectedCategory.id, name: selectedCategory.name },
        hsCode: data.hsCode,
        isFeatured: data.isFeatured,
        images: data.images,
        certifications: data.certifications,
      }

      const response = await apiCreateProduct(productToCreate)

      if (response.data) {
        toast({
          title: "Product Created!",
          description: "Your new product has been added successfully.",
        })
        router.push("/dashboard/products")
      } else {
        toast({
          title: "Error",
          description: response.error || "Failed to create product. Please try again.",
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
    setValue("images", [...images, newImage], { shouldValidate: true })
  }

  const handleImageRemove = (index: number) => {
    setValue(
      "images",
      images.filter((_, i) => i !== index),
      { shouldValidate: true },
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
          <p className="mt-2 text-gray-600">Fill in the details to create a new product entry</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Information</CardTitle>
          <CardDescription>Enter the basic details for your product</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nameEn">Product Name (English) *</Label>
                <Input id="nameEn" {...register("nameEn")} placeholder="e.g., Organic Honey" />
                {errors.nameEn && <p className="text-red-500 text-sm">{errors.nameEn.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameAr">Product Name (Arabic) *</Label>
                <Input id="nameAr" {...register("nameAr")} dir="rtl" placeholder="مثال: عسل عضوي" />
                {errors.nameAr && <p className="text-red-500 text-sm">{errors.nameAr.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="descriptionEn">Description (English) *</Label>
                <Controller
                  name="descriptionEn"
                  control={control}
                  render={({ field }) => (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Detailed description of the product..."
                    />
                  )}
                />
                {errors.descriptionEn && <p className="text-red-500 text-sm">{errors.descriptionEn.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="descriptionAr">Description (Arabic) *</Label>
                <Controller
                  name="descriptionAr"
                  control={control}
                  render={({ field }) => (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="وصف تفصيلي للمنتج..."
                      className="[&_.ql-editor]:text-right [&_.ql-editor]:dir-rtl"
                    />
                  )}
                />
                {errors.descriptionAr && <p className="text-red-500 text-sm">{errors.descriptionAr.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="categoryId">Category *</Label>
                {loadingCategories ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={categoryId}
                    onValueChange={(value) => setValue("categoryId", value, { shouldValidate: true })}
                  >
                    <SelectTrigger id="categoryId">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {errors.categoryId && <p className="text-red-500 text-sm">{errors.categoryId.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="hsCode">HS Code</Label>
                <Input id="hsCode" {...register("hsCode")} placeholder="e.g., 0409.00.00" />
                {errors.hsCode && <p className="text-red-500 text-sm">{errors.hsCode.message}</p>}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isFeatured"
                checked={isFeatured}
                onCheckedChange={(checked) => setValue("isFeatured", checked as boolean, { shouldValidate: true })}
              />
              <Label htmlFor="isFeatured">Mark as Featured Product</Label>
            </div>

            {/* Image Upload Section */}
            <div className="space-y-2">
              <Label>Product Images</Label>
              <ImageUpload
                images={images}
                onImageAdd={handleImageAdd}
                onImageRemove={handleImageRemove}
                maxImages={5}
                maxSizeMB={3}
                aspectRatio="square"
              />
              {errors.images && <p className="text-red-500 text-sm">{errors.images.message}</p>}
            </div>

            {/* Certifications Section (Placeholder) */}
            <div className="space-y-2">
              <Label>Certifications</Label>
              <p className="text-sm text-muted-foreground">Add product certifications (e.g., Organic, HALAL)</p>
              {/* Future: Add dynamic fields for certifications */}
              <Button type="button" variant="outline" className="mt-2">
                Add Certification
              </Button>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving Product...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Product
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
