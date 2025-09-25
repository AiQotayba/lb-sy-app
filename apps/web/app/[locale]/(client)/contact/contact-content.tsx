"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { safeToast } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { Building2, Globe, Loader2, MapPin, Package, Phone, Send, Users } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

// Schema for contact form validation - will be created dynamically based on locale
const createContactFormSchema = (t: any) => z.object({
  companyName: z.string().min(1, t('formValidation.companyNameRequired')).max(200, t('formValidation.companyNameMaxLength')),
  email: z.string().email(t('formValidation.emailRequired')).max(100, t('formValidation.emailMaxLength')),
  message: z.string().min(10, t('formValidation.messageMinLength')).max(2000, t('formValidation.messageMaxLength')),
  gdprConsent: z.boolean().refine((val) => val === true, { message: t('formValidation.gdprConsentRequired') }),
})

export default function ContactContent() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const t = useTranslations('contact')
  const locale = useLocale()
  
  // Create schema with translations
  const contactFormSchema = createContactFormSchema(t)
  type ContactFormData = z.infer<typeof contactFormSchema>
  
  const breadcrumbItems = [
    { label: t('home'), href: "/" },
    { label: t('contactUs') }
  ]

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      companyName: "",
      email: "",
      message: "",
      gdprConsent: false,
    },
  })

  const gdprConsent = watch("gdprConsent")

  const contactCenters = [
    {
      name: locale === 'ar' ? "مركز سرمدا" : "Sarmada Center",
      phone: "+90 535 372 25 71",
      location: locale === 'ar' ? "سرمدا، تركيا" : "Sarmada, Turkey"
    },
    {
      name: locale === 'ar' ? "مركز حلب" : "Aleppo Center",
      phone: "+963 933 643 955",
      location: locale === 'ar' ? "حلب، سوريا" : "Aleppo, Syria"
    },
    {
      name: locale === 'ar' ? "مركز دمشق" : "Damascus Center",
      phone: "+963 985 643 955",
      location: locale === 'ar' ? "دمشق، سوريا" : "Damascus, Syria"
    }
  ]

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/louzi_barakat_",
      icon: (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/Allouzitrading",
      icon: (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    }
  ]

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          language: locale, // Set language based on current locale
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || t('errorMessage'))
      }

      safeToast('success', t('successMessage'))
      reset() // Reset form after successful submission
      
    } catch (error) {
      console.error('Contact form error:', error)
      safeToast('error', error instanceof Error ? error.message : t('errorMessage'))
    } finally {
      setIsSubmitting(false)
    }
  }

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
            {t('heroTitle')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('heroDescription')}
          </p>
        </div>

        {/* Main Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-xl h-max">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-[#E53935] flex items-center gap-3">
                <Send className="h-6 w-6" />
                {t('sendMessage')}
              </CardTitle>
              <CardDescription className="text-gray-600 text-lg">
                {t('formDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-gray-700 font-medium">{t('companyName')}</Label>
                  <Input
                    id="companyName"
                    {...register("companyName")}
                    placeholder={t('companyNamePlaceholder')}
                    className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935]"
                    disabled={isSubmitting}
                    aria-invalid={errors.companyName ? "true" : "false"}
                  />
                  {errors.companyName && (
                    <p className="text-sm text-red-500" role="alert">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">{t('email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder={t('emailPlaceholder')}
                    className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935]"
                    disabled={isSubmitting}
                    aria-invalid={errors.email ? "true" : "false"}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-700 font-medium">{t('message')}</Label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder={t('messagePlaceholder')}
                    rows={6}
                    className="border-gray-300 focus:border-[#E53935] focus:ring-[#E53935] resize-none"
                    disabled={isSubmitting}
                    aria-invalid={errors.message ? "true" : "false"}
                  />
                  {errors.message && (
                    <p className="text-sm text-red-500" role="alert">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-3 space-x-reverse">
                  <Checkbox
                    id="gdprConsent"
                    checked={gdprConsent}
                    onCheckedChange={(checked) => setValue("gdprConsent", checked as boolean)}
                    disabled={isSubmitting}
                    className="mx-1"
                  />
                  <div className="space-y-1">
                    <Label htmlFor="gdprConsent" className="text-sm text-gray-700">
                      {t('gdprConsent')}
                    </Label>
                    {errors.gdprConsent && (
                      <p className="text-sm text-red-500" role="alert">
                        {errors.gdprConsent.message}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      {t('sending')}
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      {t('sendMessage')}
                    </>
                  )}
                </Button>
              </form>
              
            </CardContent>
            
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Company Info */}
            <Card className="bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 border-[#E53935]/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-[#E53935] flex items-center gap-3">
                  <Building2 className="h-6 w-6" />
                  {t('companyInfo')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Building2 className="h-6 w-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{t('companyName')}</h3>
                    <p className="text-gray-600">{t('companyDescription')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Users className="h-6 w-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{t('customerService')}</h3>
                    <p className="text-gray-600">{t('customerServiceDescription')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <Package className="h-6 w-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{t('highQualityProducts')}</h3>
                    <p className="text-gray-600">{t('highQualityProductsDescription')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Centers */}
            <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-[#E53935] flex items-center gap-3">
                  <Phone className="h-6 w-6" />
                  {t('contactCenters')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactCenters.map((center, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="bg-[#E53935]/10 p-3 rounded-full">
                      <Phone className="h-5 w-5 text-[#E53935]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{center.name}</h3>
                      <p className="text-gray-600" dir="ltr">{center.phone}</p>
                      <p className="text-sm text-gray-500">{center.location}</p>
                    </div>
                  </div>
                ))}

                <div className="flex items-center gap-4">
                  <div className="bg-[#E53935]/10 p-3 rounded-full">
                    <MapPin className="h-5 w-5 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{t('addresses')}</h3>
                    <p className="text-gray-600">{t('addressesDescription')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-[#E53935] flex items-center gap-3">
                  <Globe className="h-6 w-6" />
                  {t('socialMedia')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-gray-600 hover:text-[#E53935] transition-all duration-300 group"
                  >
                    <div className="bg-[#E53935]/10 p-3 rounded-full group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </div>
                    <span className="font-medium">{social.name}</span>
                  </a>
                ))}
              </CardContent>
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
