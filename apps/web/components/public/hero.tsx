"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Phone, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    return (
        <section className="relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-orange-50 opacity-60"></div>
            <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E53935' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>

            <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-8 py-20 max-w-7xl relative z-10">
                <div className={`flex-1 space-y-8 text-center lg:text-right transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                        <Star className="w-4 h-4" />
                        <span>منتجات عالية الجودة منذ 2013</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-black leading-tight mb-4 tracking-tight gap-2"
                        style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                        مجموعة اللوزي وبركات التجارية
                        {/* <span className="block text-[#E53935] bg-gradient-to-r from-[#E53935] to-[#b71c1c] bg-clip-text text-transparent">
                            رائدة في استيراد المنتجات العالمية
                        </span> */}
                    </h1>

                    {/* Description */}
                    <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                        شركتنا  رائدة في استيراد  جميع المنتجات والمشروبات والبراندات الاوربية والعربية والأسيوية تأسست عام 2013 بهدف تقديم جميع منتجات عالية الجودة للمستهلك
                    </p>

                    {/* Features */}
                    {/* <div className="flex flex-wrap justify-center lg:justify-end gap-4 mb-8">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Globe className="w-4 h-4 text-[#E53935]" />
                            <span>تصدير عالمي</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Award className="w-4 h-4 text-[#E53935]" />
                            <span>شهادات دولية</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Star className="w-4 h-4 text-[#E53935]" />
                            <span>جودة عالية</span>
                        </div>
                    </div> */}

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
                        <Button

                            className="group flex items-center gap-3 bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-8 py-4 rounded-full shadow-xl transition-all duration-300 text-lg transform hover:scale-105 hover:shadow-2xl"
                        >
                            <Link href="/products" className="flex items-center gap-3">
                                {/* <Package className="w-5 h-5 transition-transform group-hover:rotate-12" /> */}
                                <span>تصفح منتجاتنا</span>
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>

                        <Button

                            variant="outline"
                            className="group border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white font-bold px-8 py-4 rounded-full transition-all duration-300 text-lg transform hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            <Link href="/contact" className="flex items-center gap-3">
                                <Phone className="w-5 h-5 transition-transform group-hover:rotate-12" />
                                <span>تواصل معنا</span>
                            </Link>
                        </Button>
                    </div>

                    {/* Stats */}
                    {/* <div className="flex flex-wrap justify-center lg:justify-end gap-8 pt-8 border-t border-gray-200">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-[#E53935]">+500</div>
                            <div className="text-sm text-gray-600">منتج متنوع</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-[#E53935]">+50</div>
                            <div className="text-sm text-gray-600">دولة حول العالم</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-[#E53935]">+10</div>
                            <div className="text-sm text-gray-600">سنوات خبرة</div>
                        </div>
                    </div> */}
                </div>

                {/* Logo Section */}
                <div className={`flex-1 flex justify-center items-center transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-12 opacity-0 scale-95'}`}>
                    <div className="relative">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full blur-2xl opacity-20 animate-pulse"></div>

                        {/* Main Logo */}
                        <div className="relative bg-white rounded-full p-4 shadow-2xl border-8 border-[#E53935] transform hover:scale-105 transition-all duration-300 hover:rotate-3">
                            <Image
                                src="/images/al-louzi-barakat-logo.png"
                                alt="Al-Louzi & Barakat Logo"
                                width={200}
                                height={200}
                                className="rounded-full"
                            />
                        </div>

                        {/* Floating Elements */}
                        <div className="absolute -top-4 -right-4 bg-[#E53935] text-white p-2 rounded-full shadow-lg animate-bounce">
                            <Star className="w-4 h-4" />
                        </div>
                        <div className="absolute -bottom-4 -left-4 bg-[#b71c1c] text-white p-2 rounded-full shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}>
                            <Award className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg className="w-full h-16 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path
                        d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                        opacity=".25"
                        fill="currentColor"
                    ></path>
                    <path
                        d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                        opacity=".5"
                        fill="currentColor"
                    ></path>
                    <path
                        d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                        fill="currentColor"
                    ></path>
                </svg>
            </div>
        </section>
    )
}