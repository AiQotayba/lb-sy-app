"use client"

import { CategoryForm } from "@/components/form/category-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import useApi from "@/hooks/useApi";
import { categorySchema } from "@/lib/schemas";
import { getErrorMessage, safeToast } from "@/lib/utils";
import { ArrowLeft, Loader2, XCircle } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { z } from "zod";

type CategoryFormValues = z.infer<typeof categorySchema>

export default function EditCategoryPage() {
  const router = useRouter()
  const params = useParams()
  const categoryId = params.id as string
  const api = useApi()

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [category, setCategory] = useState<CategoryFormValues | null>(null)

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const response = await api.get(`/admin/categories/${categoryId}`)
        const categoryData = response.data

        if (categoryData) {
          setCategory(categoryData)
        } else {
          setError("لم يتم العثور على الفئة.")
        }
      } catch (error) {
        setError(getErrorMessage(error) || "حدث خطأ أثناء تحميل الفئة.")
      } finally {
        setIsLoading(false)
      }
    }
    fetchCategory()
  }, [categoryId])

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      const response = await api.put<CategoryFormValues>(`/admin/categories/${category?.id as string}`, data)

      if (response.success) {
        safeToast("success", "تم تحديث الفئة بنجاح")
        router.push("/dashboard/categories")
      } else {
        safeToast("error", response.message || "فشل تحديث الفئة. الرجاء المحاولة مرة أخرى.")
      }
    } catch (error) {
      safeToast("error", getErrorMessage(error) || "حدث خطأ غير متوقع. الرجاء المحاولة مرة أخرى.")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center p-4">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <h1 className="text-xl font-semibold text-gray-900">جاري تحميل الفئة...</h1>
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
          <Link href="/dashboard/categories">العودة إلى الفئات</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">تعديل الفئة</h1>
          <p className="mt-2 text-gray-600">قم بتعديل تفاصيل الفئة الخاصة بك</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard/categories">
            <ArrowLeft className="mr-2 h-4 w-4" />
            العودة إلى الفئات
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>معلومات الفئة</CardTitle>
          <CardDescription>قم بتحديث التفاصيل الأساسية للفئة الخاصة بك</CardDescription>
        </CardHeader>
        <CardContent>
          <CategoryForm
            initialData={category || undefined}
            onSubmit={onSubmit}
            submitText="تحديث الفئة"
          />
        </CardContent>
      </Card>
    </div>
  )
}
