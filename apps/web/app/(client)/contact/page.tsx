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
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"

const contactFormSchema = z.object({
  companyName: z.string()
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name must be less than 100 characters"),
  email: z.string()
    .email("Please enter a valid email address")
    .min(5, "Email must be at least 5 characters")
    .max(100, "Email must be less than 100 characters"),
  phone: z.string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  message: z.string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
  gdprConsent: z.boolean()
  // .refine((val) => val === true, {
  //   message: "You must consent to the processing of your personal data",
  // }),
})

type ContactFormData = z.infer<typeof contactFormSchema>

interface ApiResponse {
  data?: {
    id: string
    status: string
    createdAt: string
  }
  error?: string
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      companyName: "",
      email: "",
      phone: "",
      message: "",
      gdprConsent: true,
    },
    mode: "onChange",
  })
  console.log(watch("gdprConsent"), errors)
  const gdprConsent = watch("gdprConsent")

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          language: "en", // Default language
          status: "new", // Default status for new contacts
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message")
      }

      setIsSubmitted(true)
      toast.success(`Message Sent! ID: ${result.data.id} Your message has been sent successfully. We'll get back to you within 24 hours.`)
    } catch (error) {
      toast.error(`Error: ${error instanceof Error ? error.message : "Failed to send message. Please try again."}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Contact" }
  ]

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <CustomBreadcrumb items={breadcrumbItems} className="mb-6" />
        <div className="max-w-2xl mx-auto text-center">
          <Card className="border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" aria-hidden="true" />
              <h1 className="text-2xl font-bold text-green-900 mb-2">Message Sent Successfully!</h1>
              <p className="text-green-700 mb-6">Thank you for contacting us. We'll get back to you within 24 hours.</p>
              <Button
                onClick={() => {
                  setIsSubmitted(false)
                  reset()
                }}
                aria-label="Send another message"
              >
                Send Another Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <CustomBreadcrumb items={breadcrumbItems} className="mb-6" />

      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          تواصل معنا للاستفسارات عن المنتجات، الطلبات بالجملة، أو أي أسئلة حول خدمات مجموعة اللوزي وبركات التجارية
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
              <CardDescription>We're here to help with your inquiries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <div>
                  <p className="font-medium">Email</p>
                  <a href="mailto:info@foodcorp.com" className="text-sm text-gray-600 hover:text-blue-600">
                    info@foodcorp.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium">Phone</p>
                  <a href="tel:+905353722571" className="text-sm text-gray-600 hover:text-blue-600">
                    صفوان اللوزي: +905353722571
                  </a>
                  <br />
                  <a href="tel:+963933643955" className="text-sm text-gray-600 hover:text-blue-600">
                    محمد بركات: +963933643955
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <div>
                  <p className="font-medium">Address</p>
                  <address className="text-sm text-gray-600 not-italic">
                    123 Business Ave
                    <br />
                    New York, NY 10001
                  </address>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Business Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you as soon as possible</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input
                      id="companyName"
                      {...register("companyName")}
                      placeholder="Your company name"
                      aria-invalid={!!errors.companyName}
                      aria-describedby={errors.companyName ? "companyName-error" : undefined}
                    />
                    {errors.companyName && (
                      <p id="companyName-error" className="text-sm text-red-600">
                        {errors.companyName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="your@email.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="text-sm text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <PhoneInput
                    id="phone"
                    {...register("phone")}
                    placeholder="+1 (555) 123-4567"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="text-sm text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder="Tell us about your requirements, products of interest, or any questions you have..."
                    rows={6}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="text-sm text-red-600">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="gdprConsent"
                    checked={gdprConsent}
                    onCheckedChange={(checked) => {
                      const event = {
                        target: {
                          name: "gdprConsent",
                          checked: checked === true,
                        },
                      } as React.ChangeEvent<HTMLInputElement>
                      register("gdprConsent").onChange(event)
                    }}
                    aria-invalid={!!errors.gdprConsent}
                    aria-describedby={errors.gdprConsent ? "gdpr-error" : undefined}
                  />
                  <div className="w-full">
                    <Label htmlFor="gdprConsent" className="w-full text-sm leading-relaxed">
                      I consent to the processing of my personal data for the purpose of responding to my inquiry. Your
                      data will be handled in accordance with our privacy policy. *
                    </Label>
                    {errors.gdprConsent && (
                      <p id="gdpr-error" className="w-full text-sm text-red-600 mt-1">
                        {errors.gdprConsent.message}
                      </p>
                    )}
                  </div>
                </div>

                <Alert>
                  <AlertDescription>
                    <strong>Note:</strong> All fields marked with * are required. We typically respond within 24 hours
                    during business days.
                  </AlertDescription>
                </Alert>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting || (!isDirty && !Object.keys(errors).length)}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" aria-hidden="true" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
