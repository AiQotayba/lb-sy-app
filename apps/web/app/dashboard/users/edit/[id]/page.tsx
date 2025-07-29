"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import useApi from "@/hooks/useApi"
import { editUserSchema } from "@/lib/schemas"
import { getErrorMessage } from "@/lib/utils"

import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery } from "@tanstack/react-query"
import { ArrowRight, Eye, EyeOff, Loader2, Save, XCircle } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import type { z } from "zod"

type EditUserFormValues = z.infer<typeof editUserSchema>

export default function EditUserPage() {
  const router = useRouter()
  const params = useParams()
  const userId = params.id as string
  const api = useApi()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditUserFormValues>({
    resolver: zodResolver(editUserSchema),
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

  const { isLoading, error } = useQuery({
    queryKey: ["user", userId],
    queryFn: async () => {
      const response = await api.get(`/admin/users/${userId}`)
      if (!response.success) {
        const errorMessage = getErrorMessage(response)
        throw new Error(errorMessage)
      }
      const user = response.data
      if (!user) throw new Error("لم يتم العثور على المستخدم.")
      reset({
        username: user.username,
        email: user.email,
        password: "",
        role: user.role,
        isActive: user.isActive,
      })
      return user
    },
  })

  const onSubmit = async (data: EditUserFormValues) => {
    console.log(data);
    
    try {
      const userToUpdate = {
        username: data.username,
        email: data.email,
        password: data.password || undefined,
        role: data.role,
        isActive: data.isActive,
      }

      const response = await api.put(`/admin/users/${userId}`, userToUpdate)

      if (response.success && response.data) {
        toast.success(`تم تحديث المستخدم "${data.username}" بنجاح.`)
        router.push("/dashboard/users")
      } else {
        const errorMessage = getErrorMessage(response)
        toast.error(errorMessage)
      }
    } catch (err: any) {
      const errorMessage = getErrorMessage(err)
      toast.error(errorMessage)

      // توزيع الأخطاء من السيرفر على الحقول
      if (err?.response?.data?.errors) {
        const errorsFromAPI = err.response.data.errors
        for (const key in errorsFromAPI) {
          setError(key as keyof EditUserFormValues, {
            type: "server",
            message: errorsFromAPI[key],
          })
        }
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div dir="rtl" className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center text-red-600">
        <XCircle className="h-12 w-12 mb-4" />
        <h1 className="text-2xl font-bold">{getErrorMessage(error)}</h1>
        <Button className="mt-4" asChild>
          <Link href="/dashboard/users">العودة إلى قائمة المستخدمين</Link>
        </Button>
      </div>
    )
  }

  return (
    <div dir="rtl" className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">تعديل مستخدم</h1>
          <p className="mt-2 text-gray-600">قم بتحديث معلومات المستخدم المطلوبة</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard/users">
            <ArrowRight className="ml-2 h-4 w-4" />
            العودة
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>بيانات المستخدم</CardTitle>
          <CardDescription>قم بتعديل المعلومات الخاصة بهذا المستخدم</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username">اسم المستخدم *</Label>
                <Input id="username" {...register("username")} placeholder="مثلاً: ahmad.salem" />
                {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني *</Label>
                <Input id="email" type="email" {...register("email")} placeholder="مثلاً: user@example.com" />
                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">كلمة المرور (اتركها فارغة للإبقاء على الحالية)</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="أدخل كلمة مرور جديدة"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute left-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">الدور *</Label>
                <Select
                  value={role}
                  dir="rtl"
                  onValueChange={(value) => setValue("role", value as "admin" | "editor", { shouldValidate: true })}
                >
                  <SelectTrigger id="role">
                    <SelectValue placeholder="اختر الدور" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">مدير</SelectItem>
                    <SelectItem value="editor">محرر</SelectItem>
                  </SelectContent>
                </Select>
                {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
              </div>
            </div>

            <div className="flex items-center space-x-2 gap-2">
              <Checkbox
                id="isActive"
                checked={isActive}
                onCheckedChange={(checked) => setValue("isActive", checked as boolean, { shouldValidate: true })}
              />
              <Label htmlFor="isActive">الحساب مفعل</Label>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-2"></div>
                  جاري التحديث...
                </>
              ) : (
                <>
                  <Save className="ml-2 h-4 w-4" />
                  تحديث المستخدم
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
