"use client"

import { ProductForm } from "@/components/form/product-form"
import { Button } from "@/components/ui/button"
import useApi from "@/hooks/useApi"
import type { productSchema } from "@/lib/schemas"
import { getErrorMessage, safeToast } from "@/lib/utils"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ArrowLeft, Loader2, XCircle } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import type { z } from "zod"

type ProductFormValues = z.infer<typeof productSchema>

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string
  const api = useApi()
  const queryClient = useQueryClient()

  const { data: product, isLoading: isLoadingProduct, error: productError } = useQuery({
    queryKey: ["product", productId],
    queryFn: async () => {
      const response = await api.get(`/admin/products/${productId}`)
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch product")
      }
      return response.data
    },
  })

  const { data: categories, isLoading: isLoadingCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await api.get("/admin/categories")
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch categories")
      }
      return response.data
    },
  })

  const updateMutation = useMutation({
    mutationFn: async (data: ProductFormValues) => {
      const response = await api.put(`/admin/products/${productId}`, data)
      if (!response.success) {
        throw new Error(response.message || "Failed to update product")
      }
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] })
      safeToast("success", "تم تحديث المنتج بنجاح")
      router.push("/dashboard/products")
    },
    onError: (error: Error) => {
      safeToast("error", getErrorMessage(error))
    },
  })

  if (isLoadingProduct) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center p-4">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <h1 className="text-xl font-semibold text-gray-900">جاري تحميل المنتج...</h1>
      </div>
    )
  }

  if (productError) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center text-red-600">
        <XCircle className="h-12 w-12 mb-4" />
        <h1 className="text-2xl font-bold">{getErrorMessage(productError)}</h1>
        <Button className="mt-4" asChild>
          <Link href="/dashboard/products">العودة إلى المنتجات</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">تعديل المنتج</h1>
          <p className="mt-2 text-gray-600">قم بتعديل تفاصيل المنتج الخاص بك</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            العودة إلى المنتجات
          </Link>
        </Button>
      </div>

      <ProductForm
        initialData={{
          ...(product as any),
          // Ensure category is an ID string for the form/select & API
          category:
            typeof (product as any)?.category === "string"
              ? (product as any)?.category
              : (product as any)?.category?.id || (product as any)?.category?._id || "",
          // Keep price as string to align with backend and schema coercion
          price: (product as any)?.price ?? "",
        } as ProductFormValues}
        categories={categories || []}
        isLoadingCategories={isLoadingCategories}
        onSubmit={async (data) => {
          // Normalize payload before sending to API
          const payload: ProductFormValues = {
            ...data,
            category:
              typeof (data as any)?.category === "string"
                ? (data as any)?.category
                : (data as any)?.category?.id || (data as any)?.category?._id || "",
          }
          return updateMutation.mutate(payload)
        }}
        submitButtonText="تحديث المنتج"
        loadingButtonText="جاري التحديث..."
      />
    </div>
  )
}
