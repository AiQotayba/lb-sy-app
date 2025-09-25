import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MessageSquare, Phone, Send, Star, Users, Zap } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"

export default function ContactSection() {
    const t = useTranslations('contacts')
    const locale = useLocale()
    return (
        <section
            className="py-20 relative overflow-hidden "
            aria-labelledby="interest-heading"
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
        >
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50"></div>
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 blur-3xl"></div>

            <div className="container mx-auto px-4 max-w-6xl relative">
                {/* Main Content */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full px-6 py-3 border border-[#E53935]/20 mb-6 ltr:flex-row-reverse">
                        <MessageSquare className="h-5 w-5 text-[#E53935]" />
                        <span className="text-sm font-bold text-[#E53935]">{t('contact')}</span>
                    </div>

                    <h2 id="interest-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                        {t('title')}
                    </h2>

                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                        {t('description')}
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
                                        {t('whyChooseUs')}
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2">
                                                <Star className="h-5 w-5 text-[#E53935]" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">{t('highQuality')}</div>
                                                <div className="text-sm text-gray-600">{t('organicProducts')}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2">
                                                <Zap className="h-5 w-5 text-[#E53935]" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">{t('fastResponse')}</div>
                                                <div className="text-sm text-gray-600">{t('within24Hours')}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2">
                                                <Users className="h-5 w-5 text-[#E53935]" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">{t('excellentCustomerService')}</div>
                                                <div className="text-sm text-gray-600">{t('continuousSupport')}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side - CTA Buttons */}
                            <div className="space-y-6">
                                <div className="text-center lg:text-right">
                                    <h4 className="text-xl font-bold text-gray-900 mb-4 text-start">
                                        {t('chooseContactMethod')}
                                    </h4>
                                    <p className="text-gray-600 mb-6 text-start">
                                        {t('weAreHereToHelpYouFindTheBestProducts')}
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
                                            {t('sendMessage')}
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
                                            {t('callUsNow')}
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
                                            {t('sendEmail')}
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