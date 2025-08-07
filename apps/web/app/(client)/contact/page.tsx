"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PhoneInput } from "@/components/ui/phone-input"
import { Textarea } from "@/components/ui/textarea"
import { safeToast } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { Building, CheckCircle, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"

const contactFormSchema = z.object({
  companyName: z.string()
    .min(2, "اسم الشركة يجب أن يكون على الأقل حرفين")
    .max(100, "اسم الشركة يجب أن يكون أقل من 100 حرف"),
  email: z.string()
    .email("يرجى إدخال عنوان بريد إلكتروني صحيح")
    .min(5, "البريد الإلكتروني يجب أن يكون على الأقل 5 أحرف")
    .max(100, "البريد الإلكتروني يجب أن يكون أقل من 100 حرف"),
  phone: z.string()
    .regex(/^\+?[1-9]\d{1,14}$/, "يرجى إدخال رقم هاتف صحيح")
    .optional()
    .or(z.literal("")),
  message: z.string()
    .min(10, "الرسالة يجب أن تكون على الأقل 10 أحرف")
    .max(1000, "الرسالة يجب أن تكون أقل من 1000 حرف"),
  gdprConsent: z.boolean()
    .refine((val) => val === true, {
      message: "يجب الموافقة على معالجة البيانات الشخصية",
    }),
})

type ContactFormData = z.infer<typeof contactFormSchema>

interface ApiResponse {
  success: boolean
  data?: {
    id: string
    status: string
    createdAt: string
  }
  message?: string
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)


  useEffect(() => {
    setIsVisible(true)
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
    setValue,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      companyName: "",
      email: "",
      phone: "",
      message: "",
      gdprConsent: false,
    },
    mode: "onChange",
  })

  const gdprConsent = watch("gdprConsent")

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      const requestBody = {
        ...data,
        language: "ar", // Arabic language
        status: "New", // Default status for new contacts
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      })

      const result: ApiResponse = await response.json()


      if (!response.ok || !result.success) {
        const errorMessage = result.message || "فشل في إرسال الرسالة"
        throw new Error(errorMessage)
      }

      setIsSubmitted(true)
      safeToast('success', "تم إرسال الرسالة بنجاح! سنتواصل معك خلال 24 ساعة.")
    } catch (error) {
      safeToast('error', `خطأ: ${error instanceof Error ? error.message : "فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى."}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const breadcrumbItems = [
    { label: "الرئيسية", href: "/" },
    { label: "اتصل بنا" }
  ]

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <CustomBreadcrumb items={breadcrumbItems} className="mb-6" />
        <div className="max-w-2xl mx-auto text-center">
          <Card className="border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" aria-hidden="true" />
              <h1 className="text-2xl font-bold text-green-900 mb-2">تم إرسال الرسالة بنجاح!</h1>
              <p className="text-green-700 mb-6">شكراً لك على التواصل معنا. سنتواصل معك خلال 24 ساعة.</p>
              <Button
                onClick={() => {
                  setIsSubmitted(false)
                  reset()
                }}
                aria-label="إرسال رسالة أخرى"
              >
                إرسال رسالة أخرى
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative">
        <CustomBreadcrumb items={breadcrumbItems} className="mb-6" />

        {/* Enhanced Hero Section */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-[#E53935]/20 shadow-2xl">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full px-6 py-3 border border-[#E53935]/20 mb-6">
                <MessageSquare className="h-5 w-5 text-[#E53935]" />
                <span className="text-sm font-bold text-[#E53935]">تواصل معنا</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                اتصل بنا
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                تواصل معنا للاستفسارات عن المنتجات، الطلبات بالجملة، أو أي أسئلة حول خدمات مجموعة اللوزي وبركات التجارية
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Card */}
            <Card className={`relative overflow-hidden transition-all duration-1000 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'} bg-white/90 backdrop-blur-sm border-[#E53935]/20 shadow-xl`}>
              <CardHeader className="relative">
                <CardTitle className="flex items-center gap-3 text-xl text-[#E53935]">
                  <div className="p-2 bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-xl">
                    <Building className="h-6 w-6" />
                  </div>
                  معلومات الاتصال
                </CardTitle>
                <CardDescription className="text-gray-600">نحن هنا لمساعدتك في استفساراتك</CardDescription>
              </CardHeader>
              <CardContent className="relative flex flex-col space-y-6">
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 rounded-xl border border-[#E53935]/20 hover:border-[#E53935]/40 transition-all duration-300 group">
                  <div className="p-3 bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <Mail className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-semibold text-gray-900">البريد الإلكتروني</p>
                    <a href="mailto:info@allouzibaraka.com" className="text-sm text-gray-600 hover:text-[#E53935] transition-colors">
                      info@allouzibaraka.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 rounded-xl border border-[#E53935]/20 hover:border-[#E53935]/40 transition-all duration-300 group">
                  <div className="p-3 bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <Phone className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-semibold text-gray-900">الهاتف</p>
                    <div className="flex flex-col space-y-1">
                      <a href="tel:+905353722571" className="text-sm text-gray-600 hover:text-[#E53935] transition-colors">
                        صفوان اللوزي: +905353722571
                      </a>
                      <a href="tel:+963933643955" className="text-sm text-gray-600 hover:text-[#E53935] transition-colors">
                        محمد بركات: +963933643955
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 rounded-xl border border-[#E53935]/20 hover:border-[#E53935]/40 transition-all duration-300 group">
                  <div className="p-3 bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-semibold text-gray-900">العنوان</p>
                    <address className="text-sm text-gray-600 not-italic">
                      سرمدا, ادلب, سوريا
                      <br />
                      مجموعة اللوزي وبركات التجارية
                    </address>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className={`relative overflow-hidden transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'} bg-white/90 backdrop-blur-sm border-[#E53935]/20 shadow-xl`}>
              <CardHeader className="relative">
                <CardTitle className="flex items-center gap-3 text-xl text-[#E53935]">
                  <div className="p-2 bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-xl">
                    <Send className="h-6 w-6" />
                  </div>
                  أرسل لنا رسالة
                </CardTitle>
                <CardDescription className="text-gray-600">املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن</CardDescription>
              </CardHeader>
              <CardContent className="relative flex flex-col">
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col space-y-2">
                      <Label htmlFor="companyName" className="font-medium text-gray-900">اسم الشركة *</Label>
                      <Input
                        id="companyName"
                        {...register("companyName")}
                        placeholder="اسم شركتك"
                        className="bg-white/70 border-gray-200 focus:border-[#E53935] focus:ring-[#E53935]/20 transition-all duration-300"
                        aria-invalid={!!errors.companyName}
                        aria-describedby={errors.companyName ? "companyName-error" : undefined}
                      />
                      {errors.companyName && (
                        <p id="companyName-error" className="text-sm text-red-600">
                          {typeof errors.companyName.message === 'string' 
                            ? errors.companyName.message 
                            : 'خطأ في اسم الشركة'}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Label htmlFor="email" className="font-medium text-gray-900">البريد الإلكتروني *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...register("email")}
                        placeholder="your@email.com"
                        className="bg-white/70 border-gray-200 focus:border-[#E53935] focus:ring-[#E53935]/20 transition-all duration-300"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-sm text-red-600">
                          {typeof errors.email.message === 'string' 
                            ? errors.email.message 
                            : 'خطأ في البريد الإلكتروني'}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Label htmlFor="phone" className="font-medium text-gray-900">رقم الهاتف</Label>
                    <PhoneInput
                      id="phone"
                      {...register("phone")}
                      placeholder="+963 933643955"
                      className="bg-white/70 border-gray-200 focus:border-[#E53935] focus:ring-[#E53935]/20 transition-all duration-300"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="text-sm text-red-600">
                        {typeof errors.phone.message === 'string' 
                          ? errors.phone.message 
                          : 'خطأ في رقم الهاتف'}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Label htmlFor="message" className="font-medium text-gray-900">الرسالة *</Label>
                    <Textarea
                      id="message"
                      {...register("message")}
                      placeholder="أخبرنا عن متطلباتك، المنتجات التي تهمك، أو أي أسئلة لديك..."
                      rows={6}
                      className="bg-white/70 border-gray-200 focus:border-[#E53935] focus:ring-[#E53935]/20 transition-all duration-300"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-sm text-red-600">
                        {typeof errors.message.message === 'string' 
                          ? errors.message.message 
                          : 'خطأ في الرسالة'}
                      </p>
                    )}
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 rounded-lg border border-[#E53935]/20">
                    <Checkbox
                      id="gdprConsent"
                      checked={gdprConsent}
                      onCheckedChange={(checked) => {
                        // Update the form value directly
                        const value = checked === true
                        setValue("gdprConsent", value, { shouldValidate: true })
                      }}
                      className="mt-1"
                      aria-invalid={!!errors.gdprConsent}
                      aria-describedby={errors.gdprConsent ? "gdpr-error" : undefined}
                    />
                    <div className="flex flex-col w-full">
                      <Label htmlFor="gdprConsent" className="w-full text-sm leading-relaxed text-gray-700">
                        أوافق على معالجة بياناتي الشخصية للرد على استفساري. ستتم معالجة بياناتك وفقاً لسياسة الخصوصية الخاصة بنا. *
                      </Label>
                      {errors.gdprConsent && (
                        <p id="gdpr-error" className="w-full text-sm text-red-600 mt-1">
                          {typeof errors.gdprConsent.message === 'string' 
                            ? errors.gdprConsent.message 
                            : 'يجب الموافقة على معالجة البيانات الشخصية'}
                        </p>
                      )}
                    </div>
                  </div>

                  <Alert className="bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 border-[#E53935]/20">
                    <AlertDescription className="text-gray-700">
                      <strong>ملاحظة:</strong> جميع الحقول المميزة بـ * مطلوبة. نرد عادةً خلال 24 ساعة في أيام العمل.
                    </AlertDescription>
                  </Alert>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                    disabled={isSubmitting || (!isDirty && !Object.keys(errors).length)}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" aria-hidden="true" />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                        إرسال الرسالة
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
