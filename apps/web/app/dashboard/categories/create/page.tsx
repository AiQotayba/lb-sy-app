"use client"

import { CategoryForm } from "@/components/form/category-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import useApi from "@/hooks/useApi";
import { categorySchema } from "@/lib/schemas";
import { getErrorMessage, safeToast } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { z } from "zod";

type CategoryFormValues = z.infer<typeof categorySchema>

export default function CreateCategoryPage() {
  const router = useRouter()
  const api = useApi()

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      const response: any = await api.post("/admin/categories", data)

      if (!response.success) {
        safeToast('error', getErrorMessage(response.error) || "فشل إنشاء الفئة. الرجاء المحاولة مرة أخرى.")
      } else {
        safeToast('success', "تم إنشاء الفئة بنجاح")
        router.push("/dashboard/categories")
      }
    } catch (error) {
      safeToast('error', getErrorMessage(error) || "حدث خطأ غير متوقع. الرجاء المحاولة مرة أخرى.")
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">إضافة فئة جديدة</h1>
          <p className="mt-2 text-gray-600">املأ التفاصيل لإنشاء فئة منتجات جديدة</p>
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
          <CardDescription>أدخل التفاصيل الأساسية للفئة الخاصة بك</CardDescription>
        </CardHeader>
        <CardContent>
          <CategoryForm onSubmit={onSubmit} />
        </CardContent>
      </Card>
    </div>
  )
}
