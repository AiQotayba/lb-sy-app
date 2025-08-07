"use client"

import { ProductForm } from "@/components/form/product-form"
import { Button } from "@/components/ui/button"
import useApi from "@/hooks/useApi"
import type { productSchema } from "@/lib/schemas"
import { safeToast } from "@/lib/utils"
import { useQuery } from "@tanstack/react-query"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { z } from "zod"

type ProductFormValues = z.infer<typeof productSchema>

export default function CreateProductPage() {
  const router = useRouter()
  const api = useApi()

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

  const onSubmit = async (data: ProductFormValues) => {
    try {
      const response = await api.post("/admin/products", data)
      if (response.success) {
        safeToast('success', "تم إنشاء المنتج بنجاح")
        router.push("/dashboard/products")
      } else {
        safeToast('error', response.message || "فشل في إنشاء المنتج")
      }
    } catch (error) {
      safeToast('error', "حدث خطأ غير متوقع")
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">إضافة منتج جديد</h1>
          <p className="mt-2 text-gray-600">املأ التفاصيل لإنشاء منتج جديد</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            العودة إلى المنتجات
          </Link>
        </Button>
      </div>

      <ProductForm
        categories={categories || []}
        isLoadingCategories={isLoadingCategories}
        onSubmit={onSubmit}
        submitButtonText="حفظ المنتج"
        loadingButtonText="جاري الحفظ..."
      />
    </div>
  )
}
