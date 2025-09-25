"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { safeToast } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react"
import { useRouter } from "next/navigation"
import { memo, useCallback, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const loginSchema = z.object({
  username: z.string().min(1, "اسم المستخدم مطلوب"),
  password: z.string().min(1, "كلمة المرور مطلوبة"),
})

type LoginFormData = z.infer<typeof loginSchema>

interface PasswordInputProps {
  register: any
  errors: any
  isSubmitting: boolean
  showPassword: boolean
  onTogglePassword: () => void
}

const PasswordInput = memo<PasswordInputProps>(({ 
  register, 
  errors, 
  isSubmitting, 
  showPassword, 
  onTogglePassword 
}) => (
  <div className="space-y-2">
    <Label htmlFor="password">كلمة المرور</Label>
    <div className="relative">
      <Input
        id="password"
        type={showPassword ? "text" : "password"}
        {...register("password")}
        disabled={isSubmitting}
        placeholder="ادخل كلمة المرور"
        aria-invalid={errors.password ? "true" : "false"}
        aria-describedby={errors.password ? "password-error" : undefined}
      />
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="absolute left-0 top-0 h-full px-3 py-2 hover:bg-transparent"
        onClick={onTogglePassword}
        disabled={isSubmitting}
        aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
      >
        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </Button>
    </div>
    {errors.password && (
      <p id="password-error" className="text-sm text-red-500" role="alert">
        {errors.password.message}
      </p>
    )}
  </div>
))

PasswordInput.displayName = "PasswordInput"

const LoginPage = memo(() => {
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  })

  const togglePassword = useCallback(() => {
    setShowPassword(prev => !prev)
  }, [])

  const onSubmit = useCallback(async (data: LoginFormData) => {
    try {
      await login(data.username, data.password)
      safeToast('success', 'تم تسجيل الدخول بنجاح')
      router.push("/dashboard")
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "فشل في تسجيل الدخول"
      safeToast('error', errorMessage)
      
      // Set form errors for better UX
      if (errorMessage.includes('username') || errorMessage.includes('اسم المستخدم')) {
        setError('username', { message: 'اسم المستخدم غير صحيح' })
      } else if (errorMessage.includes('password') || errorMessage.includes('كلمة المرور')) {
        setError('password', { message: 'كلمة المرور غير صحيحة' })
      }
    }
  }, [login, router, setError])

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8" 
      dir="rtl" 
      lang="ar"
    >
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full flex items-center justify-center mb-4">
            <LogIn className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">تسجيل الدخول</h1>
          <p className="mt-2 text-sm text-gray-600">ادخل إلى لوحة تحكم الإدارة</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">مرحباً بعودتك</CardTitle>
            <CardDescription className="text-center">
              أدخل بيانات الدخول للوصول إلى لوحة التحكم
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              <div className="space-y-2">
                <Label htmlFor="username">اسم المستخدم</Label>
                <Input
                  id="username"
                  type="text"
                  {...register("username")}
                  disabled={isSubmitting}
                  placeholder="ادخل اسم المستخدم"
                  aria-invalid={errors.username ? "true" : "false"}
                  aria-describedby={errors.username ? "username-error" : undefined}
                  autoComplete="username"
                  autoFocus
                />
                {errors.username && (
                  <p id="username-error" className="text-sm text-red-500" role="alert">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <PasswordInput
                register={register}
                errors={errors}
                isSubmitting={isSubmitting}
                showPassword={showPassword}
                onTogglePassword={togglePassword}
              />

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] transition-all duration-300" 
                disabled={isSubmitting}
                aria-describedby={isSubmitting ? "loading-message" : undefined}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جاري تسجيل الدخول...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    تسجيل الدخول
                  </>
                )}
              </Button>
              
              {isSubmitting && (
                <p id="loading-message" className="text-sm text-gray-500 text-center" role="status">
                  يرجى الانتظار...
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
})

LoginPage.displayName = "LoginPage"

export default LoginPage
