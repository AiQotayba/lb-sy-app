"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Building2, Clock, Mail, MapPin, Package, Phone, Send, Users } from "lucide-react"
import Link from "next/link"

export default function ContactContent() {
  const breadcrumbItems = [
    { label: "الرئيسية", href: "/" },
    { label: "اتصل بنا" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Enhanced Breadcrumb */}
        <div className="mb-8">
          <CustomBreadcrumb items={breadcrumbItems} className="mb-4" />
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
            اتصل بنا
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            نحن هنا لمساعدتك في جميع احتياجاتك. تواصل معنا للاستفسارات عن المنتجات، الطلبات بالجملة، أو أي أسئلة أخرى
          </p>
        </div>

        {/* Main Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-[#E53935] flex items-center gap-3">
                <Send className="h-6 w-6" />
                أرسل لنا رسالة
              </CardTitle>
              <CardDescription className="text-gray-600 text-lg">
                املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-gray-700 font-medium">الاسم الأول</Label>
                  <Input
                    id="firstName"
                    placeholder="أدخل اسمك الأول"
                    className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-gray-700 font-medium">اسم العائلة</Label>
                  <Input
                    id="lastName"
                    placeholder="أدخل اسم العائلة"
                    className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-medium">البريد الإلكتروني</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-gray-700 font-medium">رقم الهاتف</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="أدخل رقم هاتفك"
                  className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-gray-700 font-medium">الموضوع</Label>
                <Input
                  id="subject"
                  placeholder="أدخل موضوع الرسالة"
                  className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-700 font-medium">الرسالة</Label>
                <Textarea
                  id="message"
                  placeholder="اكتب رسالتك هنا..."
                  rows={6}
                  className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935] resize-none"
                />
              </div>

              <Button
                className="w-full bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Send className="mr-2 h-5 w-5" />
                إرسال الرسالة
              </Button>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Company Info */}
            <Card className="bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 border-[#E53935]/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-[#E53935] flex items-center gap-3">
                  <Building2 className="h-6 w-6" />
                  معلومات الشركة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Building2 className="h-6 w-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">مجموعة اللوزي وبركات التجارية</h3>
                    <p className="text-gray-600">شركة رائدة في تجارة وتوزيع المنتجات الغذائية</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Users className="h-6 w-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">خدمة العملاء</h3>
                    <p className="text-gray-600">فريق متخصص لخدمتك على مدار الساعة</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Package className="h-6 w-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">منتجات عالية الجودة</h3>
                    <p className="text-gray-600">نقدم أفضل المنتجات الغذائية العربية</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Details */}
            <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-[#E53935] flex items-center gap-3">
                  <Phone className="h-6 w-6" />
                  معلومات التواصل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Phone className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">الهاتف</h3>
                    <p className="text-gray-600">+963 123 456 789</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Mail className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">البريد الإلكتروني</h3>
                    <p className="text-gray-600">info@al-louzi-barakat.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <MapPin className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">العنوان</h3>
                    <p className="text-gray-600">حلب، سوريا</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Clock className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">ساعات العمل</h3>
                    <p className="text-gray-600">الأحد - الخميس: 8:00 ص - 6:00 م</p>
                    <p className="text-gray-600">الجمعة - السبت: 9:00 ص - 4:00 م</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            طرق أخرى للتواصل
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center p-6 bg-gradient-to-br from-gray-50 to-white border-gray-200 hover:border-[#E53935]/30 transition-all duration-300 group">
              <div className="bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Phone className="h-8 w-8 text-[#E53935]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">اتصل بنا مباشرة</h3>
              <p className="text-gray-600 mb-4">للحصول على إجابة سريعة</p>
              <Button
                variant="outline"
                className="border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white"
              >
                اتصل الآن
              </Button>
            </Card>

            <Card className="text-center p-6 bg-gradient-to-br from-gray-50 to-white border-gray-200 hover:border-[#E53935]/30 transition-all duration-300 group">
              <div className="bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Mail className="h-8 w-8 text-[#E53935]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">راسلنا عبر البريد</h3>
              <p className="text-gray-600 mb-4">للاستفسارات التفصيلية</p>
              <Button
                variant="outline"
                className="border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white"
              >
                أرسل بريد
              </Button>
            </Card>

            <Card className="text-center p-6 bg-gradient-to-br from-gray-50 to-white border-gray-200 hover:border-[#E53935]/30 transition-all duration-300 group">
              <div className="bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Package className="h-8 w-8 text-[#E53935]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">اطلب عرض سعر</h3>
              <p className="text-gray-600 mb-4">للطلبات بالجملة</p>
              <Button
                variant="outline"
                className="border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white"
                asChild
              >
                <Link href="/products">تصفح المنتجات</Link>
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="hidden lg:block fixed top-20 left-10 w-20 h-20 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse pointer-events-none"></div>
      <div className="hidden lg:block fixed bottom-20 right-10 w-16 h-16 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>
      <div className="hidden lg:block fixed top-1/2 left-20 w-12 h-12 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-5 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>
    </div>
  )
}
