import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MessageSquare, Phone, Send, Star, Users, Zap } from "lucide-react"
import Link from "next/link"

export default function ContactSection() {
    return (
        <section
            className="py-20 relative overflow-hidden"
            aria-labelledby="interest-heading"
        >
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50"></div>
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 blur-3xl"></div>

            <div className="container mx-auto px-4 max-w-6xl relative">
                {/* Main Content */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full px-6 py-3 border border-[#E53935]/20 mb-6">
                        <MessageSquare className="h-5 w-5 text-[#E53935]" />
                        <span className="text-sm font-bold text-[#E53935]">تواصل معنا</span>
                    </div>

                    <h2 id="interest-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                        مهتم بمنتجاتنا؟
                    </h2>

                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                        تواصل معنا اليوم للحصول على عروض أسعار خاصة وعينات من منتجاتنا عالية الجودة
                    </p>
                </div>

                {/* Enhanced CTA Card */}
                <Card className="bg-white/90 backdrop-blur-sm border-2 border-[#E53935]/20 shadow-2xl overflow-hidden">
                    <CardContent className="p-8 md:p-12">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            {/* Left Side - Content */}
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                                        لماذا تختار مجموعة اللوزي وبركات؟
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2">
                                                <Star className="h-5 w-5 text-[#E53935]" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">جودة عالية</div>
                                                <div className="text-sm text-gray-600">منتجات عضوية 100%</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2">
                                                <Zap className="h-5 w-5 text-[#E53935]" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">استجابة سريعة</div>
                                                <div className="text-sm text-gray-600">خلال 24 ساعة</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2">
                                                <Users className="h-5 w-5 text-[#E53935]" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">خدمة عملاء متميزة</div>
                                                <div className="text-sm text-gray-600">دعم متواصل</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side - CTA Buttons */}
                            <div className="space-y-6">
                                <div className="text-center lg:text-right">
                                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                                        اختر طريقة التواصل المفضلة لديك
                                    </h4>
                                    <p className="text-gray-600 mb-6">
                                        نحن هنا لمساعدتك في العثور على أفضل المنتجات
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="w-full bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 text-lg"
                                    >
                                        <Link href="/contact" className="flex items-center justify-center gap-2">
                                            <Mail className="h-5 w-5" />
                                            إرسال رسالة
                                        </Link>
                                    </Button>

                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="w-full border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 text-lg"
                                        asChild
                                    >
                                        <Link href="tel:+905353722571" className="flex items-center justify-center gap-2">
                                            <Phone className="h-5 w-5" />
                                            اتصل بنا الآن
                                        </Link>
                                    </Button>

                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="w-full border-2 border-gray-300 text-gray-700 hover:border-[#E53935] hover:text-[#E53935] font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 text-lg"
                                        asChild
                                    >
                                        <Link href="mailto:info@allouzibaraka.com" className="flex items-center justify-center gap-2">
                                            <Send className="h-5 w-5" />
                                            إرسال بريد إلكتروني
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
} 