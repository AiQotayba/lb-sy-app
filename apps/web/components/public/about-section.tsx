"use client"

import { Award, Clock, Globe, Shield } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"

export default function AboutSection() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    const features = [
        {
            icon: Shield,
            title: "منتجات عالية الجودة",
            description: "نلتزم بأعلى معايير الجودة العالمية"
        },
        {
            icon: Clock,
            title: "خبرة واسعة",
            description: "أكثر من 10 سنوات في مجال التصدير"
        },
        {
            icon: Globe,
            title: "تصدير عالمي",
            description: "نصدر إلى أكثر من 50 دولة حول العالم"
        },
    ]

    return (
        <section className="relative py-20 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50 opacity-60"></div>
            <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E53935' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Image Section */}
                    <div className={`flex-1 flex justify-center transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
                        <div className="relative">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-2xl blur-2xl opacity-20 animate-pulse"></div>

                            {/* Main Image */}
                            <div className="relative bg-white rounded-2xl p-4 shadow-2xl border-4 border-[#E53935] transform hover:scale-105 transition-all duration-300 hover:rotate-1">
                                <Image
                                    src="https://cdn.salla.sa/REYnY/WPuLTMoWVotlVTHCt9I2PlCds8s3vYIvJdipM8yc.png"
                                    alt="Arabic Food Products"
                                    width={400}
                                    height={300}
                                    className="rounded-xl object-contain"
                                />
                            </div>

                            {/* Floating Badge */}
                            {/* <div className="absolute -top-4 -right-4 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-4 py-2 rounded-full shadow-lg animate-bounce">
                                <span className="text-sm font-bold">منذ 2010</span>
                            </div> */}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className={`flex-1 space-y-8 text-right transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                            <Award className="w-4 h-4" />
                            <span>شركة رائدة في التصدير</span>
                        </div>

                        {/* Main Heading */}
                        <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-6"
                            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                            من نحن
                        </h2>

                        {/* Description */}
                        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
                        مجموعة اللوزي وبركات التجارية هي شركة رائدة في تصدير المنتجات الغذائية العربية إلى الأسواق الأوروبية. تأسست الشركة في عام 2010 بهدف تقديم منتجات غذائية عربية أصلية وعالية الجودة للمستهلكين في أوروبا.
                        </p>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="group flex items-start gap-4 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-black mb-1 group-hover:text-[#E53935] transition-colors duration-300">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Stats */}
                        {/* <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                            <div className="text-center group">
                                <div className="text-3xl font-bold text-[#E53935] group-hover:scale-110 transition-transform duration-300">+500</div>
                                <div className="text-sm text-gray-600">منتج متنوع</div>
                            </div>
                            <div className="text-center group">
                                <div className="text-3xl font-bold text-[#E53935] group-hover:scale-110 transition-transform duration-300">+50</div>
                                <div className="text-sm text-gray-600">دولة حول العالم</div>
                            </div>
                            <div className="text-center group">
                                <div className="text-3xl font-bold text-[#E53935] group-hover:scale-110 transition-transform duration-300">+10</div>
                                <div className="text-sm text-gray-600">سنوات خبرة</div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-16 h-16 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </section>
    )
} 