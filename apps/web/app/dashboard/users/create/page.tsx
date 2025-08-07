"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import useApi from "@/hooks/useApi"
import { createUserSchema } from "@/lib/schemas"
import { safeToast } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeft, Eye, EyeOff, Save } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import type { z } from "zod"

type CreateUserFormValues = z.infer<typeof createUserSchema>

export default function CreateUserPage() {
  const router = useRouter()
  const api = useApi()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      role: "editor",
      isActive: true,
    },
  })

  const role = watch("role")
  const isActive = watch("isActive")

  const [showPassword, setShowPassword] = useState(false)

  const onSubmit = async (data: CreateUserFormValues) => {
    try {
      const response = await api.post("/admin/users", data)

      if (response.data) {
        safeToast('success', `تم إنشاء المستخدم "${data.username}" بنجاح.`)
        router.push("/dashboard/users")
      } else {
        safeToast('error',
          `حدث خطأ: ${(response as any).message || "فشل إنشاء المستخدم. الرجاء المحاولة لاحقًا."
          }`
        )
      }
    } catch (error) {
      safeToast('error',
        `خطأ غير متوقع: ${error instanceof Error ? error.message : "حاول مرة أخرى لاحقًا."
        }`
      )
    }
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* عنوان الصفحة + زر العودة */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">إضافة مستخدم جديد</h1>
          <p className="mt-2 text-gray-600">قم بإنشاء مستخدم جديد وتعيين دوره</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard/users" className="flex items-center">
            <ArrowLeft className="ml-2 h-4 w-4" />
            العودة إلى المستخدمين
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>تفاصيل المستخدم</CardTitle>
          <CardDescription>أدخل المعلومات المطلوبة للمستخدم الجديد</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* اسم المستخدم و البريد */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="username">اسم المستخدم *</Label>
                <Input
                  id="username"
                  {...register("username")}
                  placeholder="مثلاً: ahmad.salem"
                  aria-invalid={!!errors.username}
                />
                {errors.username && (
                  <p role="alert" className="text-red-600 text-sm">
                    {errors.username.message}
                  </p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor="email">البريد الإلكتروني *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="مثلاً: user@example.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p role="alert" className="text-red-600 text-sm">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* كلمة المرور و الدور */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1 relative">
                <Label htmlFor="password">كلمة المرور *</Label>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="أدخل كلمة المرور"
                  aria-invalid={!!errors.password}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute left-0 top-[1.75rem] px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "إخفاء كلمة المرور" : "عرض كلمة المرور"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
                {errors.password && (
                  <p role="alert" className="text-red-600 text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="role">الدور *</Label>
                <Select
                  value={role}
                  dir="rtl"
                  onValueChange={(value) =>
                    setValue("role", value as "admin" | "editor", {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger id="role" aria-invalid={!!errors.role}>
                    <SelectValue placeholder="اختر الدور" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">مدير</SelectItem>
                    <SelectItem value="editor">محرر</SelectItem>
                  </SelectContent>
                </Select>
                {errors.role && (
                  <p role="alert" className="text-red-600 text-sm">
                    {errors.role.message}
                  </p>
                )}
              </div>
            </div>

            {/* تفعيل الحساب */}
            <div className="flex items-center space-x-2 gap-2">
              <Checkbox
                id="isActive"
                checked={isActive}
                onCheckedChange={(checked) =>
                  setValue("isActive", checked as boolean, { shouldValidate: true })
                }
              />
              <Label htmlFor="isActive">الحساب مفعل</Label>
            </div>

            {/* زر الإرسال */}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-2"></div>
                  جاري الإنشاء...
                </>
              ) : (
                <>
                  <Save className="ml-2 h-4 w-4" />
                  إنشاء المستخدم
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
